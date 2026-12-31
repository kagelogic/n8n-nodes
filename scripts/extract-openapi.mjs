#!/usr/bin/env node
/**
 * @purpose Extract a compact, generator-ready model from a public Kagelogic OpenAPI spec.
 * @rationale Keeps the public n8n repo reproducible without importing private platform code. The
 *   model carries only operation metadata, parameters, and request body fields; response schemas
 *   stay out because the wrapper shapes responses at runtime.
 * @invariants Read-only against the public API; writes only models/<slug>.json; no secrets.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const slug = process.argv[2];
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error("Usage: node scripts/extract-openapi.mjs <service-slug>");
  process.exit(1);
}

function normalizeSchema(value) {
  if (!value || typeof value !== "object") return {};
  let type = value.type;
  if (Array.isArray(type)) type = type.find((item) => item !== "null") ?? "string";
  const schema = { type: type ?? "string" };
  for (const key of ["enum", "minimum", "maximum", "minLength", "maxLength", "pattern", "default", "example", "format"]) {
    if (key in value) schema[key] = value[key];
  }
  if (value.items) schema.items = normalizeSchema(value.items);
  if (value.properties) {
    schema.properties = Object.fromEntries(
      Object.entries(value.properties).map(([name, property]) => [name, normalizeSchema(property)]),
    );
  }
  if (value.required) schema.required = value.required;
  return schema;
}

const response = await fetch(`https://api.kagelogic.com/api-docs/${slug}/openapi.json`, {
  headers: {
    accept: "application/json",
    "user-agent": "kagelogic-n8n-codegen/1.0",
  },
});
if (!response.ok) {
  console.error(`OpenAPI fetch failed: HTTP ${response.status}`);
  process.exit(1);
}
const spec = await response.json();
const operations = [];
for (const [path, item] of Object.entries(spec.paths ?? {})) {
  const relative = path.replace(`/v1/${slug}`, "");
  for (const [method, operation] of Object.entries(item)) {
    if (!operation || typeof operation !== "object" || method === "parameters") continue;
    const parameters = (operation.parameters ?? []).map((parameter) => ({
      name: parameter.name,
      in: parameter.in,
      required: Boolean(parameter.required),
      schema: normalizeSchema(parameter.schema ?? {}),
      description: parameter.description ?? "",
    }));
    let body = null;
    const rawBody = operation.requestBody?.content?.["application/json"]?.schema;
    if (rawBody) {
      let resolved = rawBody;
      if (rawBody.$ref) {
        const name = rawBody.$ref.split("/").pop();
        resolved = spec.components?.schemas?.[name] ?? rawBody;
      }
      body = {
        required: resolved.required ?? [],
        properties: Object.fromEntries(
          Object.entries(resolved.properties ?? {}).map(([name, property]) => [
            name,
            normalizeSchema(property),
          ]),
        ),
      };
    }
    operations.push({
      operationId: operation.operationId,
      method: method.toUpperCase(),
      path: relative,
      summary: operation.summary ?? operation.operationId,
      parameters,
      body,
    });
  }
}

mkdirSync(join(root, "models"), { recursive: true });
const output = { slug, operations };
writeFileSync(join(root, "models", `${slug}.json`), `${JSON.stringify(output, null, 2)}\n`);
console.log(`models/${slug}.json: ${operations.length} operations`);
