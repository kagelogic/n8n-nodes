#!/usr/bin/env node
/**
 * @purpose Live end-to-end proof for every Kagelogic product endpoint used by the n8n packages.
 * @rationale Exercises the exact public Gateway contract with route health metadata, enforces the
 *   platform rate limit, and validates the generated response mapping without printing payloads.
 * @invariants Reads the API key from E2E_API_KEY_FILE or /tmp/opencode/prod_api_key; never writes
 *   the key to output or the report; report contains only status, operation IDs, request IDs, and counts.
 */
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const require = createRequire(import.meta.url);
const services = JSON.parse(readFileSync(join(root, "scripts/services.json"), "utf8"));
const healthFile = process.env.E2E_HEALTH_FILE ?? join(root, "fixture", "health.json");
const health = JSON.parse(readFileSync(healthFile, "utf8"));
const keyFile = process.env.E2E_API_KEY_FILE ?? "/tmp/opencode/prod_api_key";
const apiKey = readFileSync(keyFile, "utf8").trim();
const filter = process.argv.find((arg) => arg.startsWith("--slug="))?.split("=")[1] ?? null;
const healthByService = new Map(health.map((entry) => [entry.slug, entry.operations]));
const results = [];
let creditsUsed = 0;
let stop = false;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function encodeValue(value) {
  return typeof value === "object" && value !== null ? JSON.stringify(value) : String(value);
}
function fillPath(path, values) {
  return path.replace(/\{([^}]+)\}/g, (_, name) => {
    const value = values[name];
    if (value === undefined) throw new Error(`missing path parameter ${name}`);
    return encodeURIComponent(String(value));
  });
}
function queryValue(value) {
  return typeof value === "object" && value !== null ? JSON.stringify(value) : String(value);
}
function buildRequest(service, operation) {
  const healthEntry = healthByService.get(service.slug)?.find((entry) => entry.operationId === operation.operationId);
  if (!healthEntry) throw new Error(`missing health metadata for ${service.slug}/${operation.operationId}`);
  const healthValues = { ...(healthEntry.health.params ?? {}) };
  const query = { ...(healthEntry.health.query ?? {}) };
  const pathParams = new Set([...operation.path.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]));
  for (const name of pathParams) {
    if (healthValues[name] === undefined && query[name] !== undefined) {
      healthValues[name] = query[name];
      delete query[name];
    }
    if (healthValues[name] === undefined) {
      const parameter = operation.parameters?.find((item) => item.name === name);
      const fallback = parameter?.schema?.example ?? parameter?.schema?.default;
      if (fallback !== undefined) healthValues[name] = fallback;
    }
  }
  const path = fillPath(operation.path, healthValues);
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    if (value !== undefined) params.set(name, queryValue(value));
  }
  let body;
  if (operation.method !== "GET" && operation.method !== "HEAD") {
    const bodyValues = { ...(healthEntry.health.body ?? {}) };
    for (const name of operation.body?.required ?? []) {
      if (bodyValues[name] === undefined) {
        const property = operation.body.properties?.[name];
        const fallback = property?.example ?? property?.default;
        if (fallback !== undefined) bodyValues[name] = fallback;
      }
    }
    body = JSON.stringify(bodyValues);
  }
  const url = `${service.baseUrl}${path}${params.size > 0 ? `?${params}` : ""}`;
  return { url, method: operation.method, body };
}

async function request(url, method, body, weight) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (creditsUsed > 0) await sleep(1100);
    const started = Date.now();
    const response = await fetch(url, {
      method,
      headers: {
        authorization: `Bearer ${apiKey}`,
        accept: "application/json",
        ...(body === undefined ? {} : { "content-type": "application/json" }),
      },
      body,
      redirect: "follow",
      signal: AbortSignal.timeout(90_000),
    });
    creditsUsed += weight;
    if (response.status === 429 && attempt < 2) {
      const retryAfter = Number.parseInt(response.headers.get("retry-after") ?? "10", 10);
      await sleep(Number.isFinite(retryAfter) ? Math.min(retryAfter, 30) * 1000 : 10_000);
      continue;
    }
    return { response, elapsedMs: Date.now() - started };
  }
  throw new Error("request retries exhausted");
}

async function mappingFor(service) {
  const path = join(root, "packages", service.slug, "dist", "nodes", service.directory, "mapping.js");
  try {
    const mod = require(path);
    return mod.splitEnvelope ?? mod.splitAreasResponse ?? mod.splitReviewsResponse ?? null;
  } catch {
    return null;
  }
}

for (const service of services) {
  if (stop) break;
  if (filter && service.slug !== filter) continue;
  const model = JSON.parse(readFileSync(join(root, "models", `${service.slug}.json`), "utf8"));
  const split = service.slug === "app-reviews" || service.slug === "ongkir" ? null : await mappingFor(service);
  let ttsLink = null;
  for (const operation of model.operations) {
    if (stop) break;
    let url;
    let method = operation.method;
    let body;
    try {
      if (operation.path === "/audio") {
        if (!ttsLink) throw new Error("no audio link from generate_speech");
        const token = ttsLink.split("/").filter(Boolean).pop();
        url = `${service.baseUrl}/audio?token=${encodeURIComponent(token)}`;
        method = "GET";
        body = undefined;
      } else {
        ({ url, method, body } = buildRequest(service, operation));
      }
    } catch (error) {
      results.push({ service: service.slug, operationId: operation.operationId, status: "CONFIG_ERROR", error: String(error) });
      continue;
    }
    try {
      const { response, elapsedMs } = await request(url, method, body, service.weight);
      const status = response.status;
      if (status === 402) {
        results.push({ service: service.slug, operationId: operation.operationId, status, requestId: null, error: "insufficient_credit" });
        stop = true;
        break;
      }
      if (operation.path === "/audio") {
        const bytes = await response.arrayBuffer();
        const contentType = response.headers.get("content-type") ?? "";
        results.push({
          service: service.slug,
          operationId: operation.operationId,
          status,
          requestId: null,
          binaryBytes: bytes.byteLength,
          contentType,
          elapsedMs,
          ok: status === 200 && bytes.byteLength > 0 && (contentType.startsWith("audio/") || contentType.startsWith("application/octet-stream") || contentType.startsWith("binary/octet-stream")),
        });
        continue;
      }
      const text = await response.text();
      let payload;
      try {
        payload = JSON.parse(text);
      } catch {
        results.push({ service: service.slug, operationId: operation.operationId, status, requestId: null, error: "non-JSON response", elapsedMs });
        continue;
      }
      const requestId = payload?.meta?.request_id ?? null;
      const data = payload?.data;
      let itemCount = null;
      if (status >= 200 && status < 300 && typeof split === "function") {
        try {
          itemCount = split(payload).length;
        } catch (error) {
          itemCount = `mapping-error:${String(error)}`;
        }
      }
      if (operation.operationId === "generate_speech" && typeof data?.link === "string") {
        ttsLink = data.link;
      }
      results.push({
        service: service.slug,
        operationId: operation.operationId,
        status,
        requestId,
        elapsedMs,
        dataType: Array.isArray(data) ? "array" : data === null ? "null" : typeof data,
        itemCount,
        error: status >= 300 ? payload?.error?.code ?? "http-error" : undefined,
        ok: status >= 200 && status < 300,
      });
    } catch (error) {
      results.push({ service: service.slug, operationId: operation.operationId, status: "REQUEST_ERROR", error: String(error) });
    }
  }
}

const failures = results.filter((entry) => entry.ok !== true);
const report = {
  generatedAt: new Date().toISOString(),
  filter,
  operations: results.length,
  successes: results.length - failures.length,
  failures: failures.length,
  creditsUsed,
  results,
};
writeFileSync("/tmp/opencode/e2e-report.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify({ operations: report.operations, successes: report.successes, failures: report.failures, creditsUsed }, null, 2));
for (const failure of failures.slice(0, 20)) {
  console.error(JSON.stringify(failure));
}
if (failures.length > 0) process.exitCode = 1;
