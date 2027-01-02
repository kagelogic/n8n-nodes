#!/usr/bin/env node
/**
 * @purpose Generate declarative n8n wrapper packages from committed compact OpenAPI models.
 * @rationale Keeps every Kagelogic service operation covered exactly once while avoiding
 *   hand-written drift across 300+ endpoints. Generated code stays self-contained and
 *   dependency-free, so it passes n8n community-node rules.
 * @invariants Reads only services.json and models/*.json; writes only packages/; never
 *   touches the private platform, credentials, or secrets.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const services = JSON.parse(readFileSync(join(root, "scripts/services.json"), "utf8"));
const health = JSON.parse(readFileSync(join(root, "fixture/health.json"), "utf8"));
const template = join(root, "packages/ongkir");
const force = process.argv.includes("--force");

function q(value) {
  return JSON.stringify(value);
}

// The credential test makes one real GET with proven health inputs so a saved key is verified
// end to end; it costs the service weight once per Test click.
function testRequestFor(slug) {
  const entry = health.find((item) => item.slug === slug);
  if (!entry) throw new Error(`no health fixture for ${slug}`);
  const gets = entry.operations.filter((operation) => operation.method === "GET");
  const candidates = (gets.length > 0 ? gets : entry.operations)
    .map((item) => ({
      ...item,
      // Path templates need their health params substituted; a literal "{id}" would 404.
      resolvedPath: (item.path ?? "").replace(
        /\{(\w+)\}/g,
        (match, key) => item.health?.params?.[key] ?? match,
      ),
      queryCount: Object.keys(item.health?.query ?? {}).length,
    }))
    .filter((item) => !item.resolvedPath.includes("{"));
  if (candidates.length === 0) throw new Error(`no resolvable health route for ${slug}`);
  const operation = candidates.sort((a, b) => a.queryCount - b.queryCount)[0];
  const request = { method: operation.method, url: operation.resolvedPath };
  if (operation.health?.query) request.qs = operation.health.query;
  if (operation.health?.body) request.body = operation.health.body;
  return request;
}
function camel(value) {
  return value
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((part, index) => (index === 0 ? part[0].toLowerCase() + part.slice(1) : part[0].toUpperCase() + part.slice(1)))
    .join("");
}
function lowerFirst(value) {
  return value[0].toLowerCase() + value.slice(1);
}
function humanize(value) {
  const words = value
    .replace(/[_-]+/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/\s+/)
    .filter(Boolean);
  return words
    .map((word) => {
      const lower = word.toLowerCase();
      if (lower === "id") return "ID";
      if (lower === "url") return "URL";
      if (lower === "api") return "API";
      if (lower === "svg") return "SVG";
      if (lower === "tts") return "TTS";
      if (lower === "sfx") return "SFX";
      if (lower === "mp3") return "MP3";
      return word[0].toUpperCase() + word.slice(1);
    })
    .join(" ");
}
function titleCase(value) {
  return humanize(value.replace(/\s+/g, " ").trim());
}
function sentenceCase(value) {
  const trimmed = value.trim().replace(/[.!?]+$/, "");
  if (!trimmed) return trimmed;
  return trimmed[0].toLowerCase() + trimmed.slice(1);
}
function shortDescription(value, max = 160) {
  const cleaned = value
    .replace(/\bid\b/gi, "ID")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.!?]+$/, "");
  if (cleaned.length <= max) return cleaned;
  const cut = cleaned.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 40 ? lastSpace : max).trim()}...`;
}
function schemaType(schema, required) {
  if (Array.isArray(schema.enum)) return "options";
  if (
    typeof schema.default === "boolean" ||
    typeof schema.example === "boolean" ||
    schema.type === "boolean"
  ) {
    return "boolean";
  }
  if (schema.type === "integer" || schema.type === "number") {
    return required || schema.default !== undefined ? "number" : "string";
  }
  if (schema.type === "object" || schema.type === "array") return "json";
  return "string";
}
function optionLabel(value) {
  if (typeof value === "boolean") return value ? "True" : "False";
  return humanize(String(value));
}
function defaultValue(schema, type) {
  if (type === "boolean") return typeof schema.default === "boolean" ? schema.default : false;
  if (type === "number") {
    if (typeof schema.default === "number") return schema.default;
    if (typeof schema.example === "number") return schema.example;
    if (typeof schema.minimum === "number") return schema.minimum;
    return 0;
  }
  if (type === "json") {
    if (schema.default !== undefined) return schema.default;
    return schema.type === "array" ? [] : {};
  }
  if (typeof schema.default === "string") return schema.default;
  if (typeof schema.default === "number" || typeof schema.default === "boolean") return String(schema.default);
  return "";
}
function parsePathParams(path) {
  return [...path.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]);
}
function resourceFor(path) {
  if (/^\/match/.test(path)) return "match";
  if (/^\/team|^\/h2h/.test(path)) return "team";
  if (/^\/season/.test(path)) return "season";
  if (/^\/live|^\/events/.test(path)) return "live";
  if (/^\/unique-tournament|^\/config-tree|^\/cup-brackets|^\/livescore|^\/referee|^\/leagues/.test(path)) return "tournament";
  return "other";
}
const resourceLabels = {
  live: "Live",
  match: "Match",
  season: "Season",
  team: "Team",
  tournament: "Tournament",
  other: "Other",
};

function parameterProperty(service, operation, parameter, grouped) {
  const name = parameter.name;
  // n8n's limit lint rules force a default of 50 and would rewrite a contract-valid default. The
  // Gateway rejects limits above 12, so the node parameter is named maxResults while the query key
  // stays limit; this keeps the published default from being autofixed into an invalid one.
  const nodeName = name === "limit" && parameter.in === "query" ? "maxResults" : name;
  const schema = parameter.schema ?? {};
  const required = Boolean(parameter.required);
  const type = schemaType(schema, required);
  const displayName = humanize(name);
  let description = shortDescription(parameter.description || displayName);
  if (type === "boolean" && !/^whether/i.test(description)) {
    description = `Whether to ${lowerFirst(description)}`;
  }
  const enumOptions = (schema.enum ?? [])
    .map((value) => ({ name: optionLabel(value), value }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const optionDefault = schema.default !== undefined ? schema.default : enumOptions[0]?.value;
  const lines = [
    "{",
    `  displayName: ${q(displayName)},`,
    `  name: ${q(nodeName)},`,
    `  type: ${q(type)},`,
  ];
  if (parameter.in === "path") lines.push("  required: true,", `  default: ${q(defaultValue(schema, "string"))},`);
  else {
    if (required) lines.push("  required: true,");
    lines.push(`  default: ${q(type === "options" ? optionDefault : defaultValue(schema, type))},`);
  }
  if (type === "number" && (typeof schema.minimum === "number" || typeof schema.maximum === "number")) {
    const opts = [];
    if (typeof schema.minimum === "number") opts.push(`minValue: ${schema.minimum}`);
    if (typeof schema.maximum === "number") opts.push(`maxValue: ${schema.maximum}`);
    lines.push(`  typeOptions: { ${opts.join(", ")} },`);
  }
  if (type === "string" && schema.example !== undefined && typeof schema.example !== "object") {
    lines.push(`  placeholder: ${q(`e.g. ${schema.example}`)},`);
  }
  if (description) lines.push(`  description: ${q(description)},`);
  if (type === "options") {
    lines.push("  options: [");
    for (const option of enumOptions) {
      lines.push(`    { name: ${q(option.name)}, value: ${JSON.stringify(option.value)} },`);
    }
    lines.push("  ],");
  }
  const show = [];
  if (grouped) show.push(`resource: [${q(resourceFor(operation.path))}]`);
  show.push(`operation: [${q(operation.value)}]`);
  lines.push(`  displayOptions: { show: { ${show.join(", ")} } },`);
  if (parameter.in === "path") {
    // Path parameters are interpolated into the routing URL.
  } else {
    const send = [
      `type: ${q(parameter.in === "body" ? "body" : "query")}`,
      `property: ${q(name)}`,
    ];
    if (!required && (type === "string" || type === "json")) {
      send.push(`value: ${q("={{$value || undefined}}")}`);
    }
    lines.push(`  routing: { send: { ${send.join(", ")} } },`);
  }
  lines.push("}");
  return lines.join("\n");
}

function routingConstant(operation) {
  const routingUrl = operation.path.replace(/\{([^}]+)\}/g, (_, name) => `{{$parameter[${q(name)}]}}`);
  const urlValue = routingUrl.includes("{{") ? `=${routingUrl}` : routingUrl;
  const requestLines = [`method: ${q(operation.method)} as const`, `url: ${q(urlValue)}`];
  if (operation.path === "/audio") {
    requestLines.push("preSend: [extractAudioToken]", `encoding: ${q("arraybuffer")} as const`);
  } else if (operation.method === "GET") {
    requestLines.push("preSend: [stripEmptyQuery]");
  }
  const output = operation.path === "/audio"
    ? "{ postReceive: [{ type: 'binaryData' as const, properties: { destinationProperty: 'data' } }] }"
    : "{ postReceive: [shapeResponseAction] }";
  return `const ${operation.value}Routing = {
  request: { ${requestLines.join(", ")} },
  output: ${output},
};`;
}

function operationOption(service, operation, grouped) {
  return [
    "  {",
    `    name: ${q(operation.name)},`,
    `    value: ${q(operation.value)},`,
    `    action: ${q(operation.action)},`,
    `    description: ${q(operation.description)},`,
    grouped ? `    displayOptions: { show: { resource: [${q(operation.resource)}] } },` : "",
    `    routing: ${operation.value}Routing,`,
    "  },",
  ].filter(Boolean).join("\n");
}

function buildPackage(service) {
  const slug = service.slug;
  if (service.generate === false) {
    console.log(`skip ${slug} (hand-written package)`);
    return;
  }
  const modelPath = join(root, "models", `${slug}.json`);
  const model = JSON.parse(readFileSync(modelPath, "utf8"));
  const packageDir = join(root, "packages", slug);
  if (existsSync(join(packageDir, "package.json")) && !force) {
    console.log(`skip ${slug} (already present)`);
    return;
  }
  for (const file of ["eslint.config.mjs", ".prettierrc.js", "tsconfig.json", ".gitignore"]) {
    cpSync(join(template, file), join(packageDir, file));
  }
  cpSync(join(template, "icons"), join(packageDir, "icons"), { recursive: true });
  for (const dir of ["credentials", "nodes", "test", "examples"]) mkdirSync(join(packageDir, dir), { recursive: true });
  const nodeDir = join(packageDir, "nodes", service.directory);
  mkdirSync(nodeDir, { recursive: true });

  const operations = model.operations.map((operation) => ({
    ...operation,
    value: camel(operation.operationId),
    name: titleCase(operation.summary),
    action: sentenceCase(operation.summary),
    description: shortDescription(operation.summary),
    resource: resourceFor(operation.path),
  }));
  const testRequestJson = JSON.stringify(
    { baseURL: service.baseUrl, ...testRequestFor(slug) },
    null,
    2,
  ).replace(/\n/g, "\n    ");
  for (const operation of operations) {
    if (operation.path === "/audio") {
      operation.name = "Download Audio";
      operation.action = "Download generated audio";
      operation.description = "Download the MP3 generated by Generate Speech";
      operation.parameters = [
        {
          name: "audioLink",
          in: "query",
          required: true,
          schema: { type: "string", minLength: 1 },
          description: "Masked audio link returned by Generate Speech; the signed token is extracted from the last path segment.",
        },
      ];
    }
  }
  const grouped = operations.length > 12;
  const resources = grouped
    ? [...new Set(operations.map((operation) => operation.resource))]
        .map((value) => ({ value, name: resourceLabels[value] ?? humanize(value) }))
        .sort((a, b) => a.name.localeCompare(b.name))
    : [];

  const alias = lowerFirst(service.className);
  const credential = service.credentialName;
  const nodeFile = `${service.className}.node.ts`;
  const docsUrl = service.docsUrl;

  const operationProperties = grouped
    ? resources.map((resource) => {
        const options = operations.filter((operation) => operation.resource === resource.value);
        return [
          "{",
          "  displayName: 'Operation',",
          "  name: 'operation',",
          "  type: 'options',",
          "  noDataExpression: true,",
          `  displayOptions: { show: { resource: [${q(resource.value)}] } },`,
          `  default: ${q(options[0].value)},`,
          "  options: [",
          ...options.map((operation) => operationOption(service, operation, true)),
          "  ],",
          "}",
        ].join("\n");
      })
    : [ [
      "{",
      "  displayName: 'Operation',",
      "  name: 'operation',",
      "  type: 'options',",
      "  noDataExpression: true,",
      `  default: ${q(operations[0].value)},`,
      "  options: [",
      ...operations.map((operation) => operationOption(service, operation, false)),
      "  ],",
      "}",
    ].join("\n") ];

  const parameterProperties = operations.flatMap((operation) => {
    // Request-body fields (OpenAPI requestBody) are first-class node parameters: n8n's declarative
    // routing sends them as the JSON body. Without this, POST operations such as text-to-speech
    // generate cannot supply their required body and always fail validation.
    const bodyParameters = Object.entries(operation.body?.properties ?? {}).map(([name, schema]) => ({
      name,
      in: "body",
      required: (operation.body.required ?? []).includes(name),
      schema,
    }));
    return [...bodyParameters, ...(operation.parameters ?? [])].map((parameter) =>
      parameterProperty(service, operation, parameter, grouped),
    );
  });

  const operationsTs = `/**
 * @purpose Declarative operation, parameter, and response-shaping definitions for ${service.displayName}.
 * @rationale Generated from the public OpenAPI model so every product endpoint is represented exactly
 *   once; no execute method, provider call, environment access, or runtime dependency is used.
 * @invariants Requests go only to the fixed Kagelogic Gateway base URL; optional blank query values
 *   are stripped; JSON responses are unwrapped from { data, meta }; the audio route returns binary.
 */
import type {
  IExecuteSingleFunctions,
  IHttpRequestOptions,
  IN8nHttpFullResponse,
  INodeExecutionData,
  INodeProperties,
} from 'n8n-workflow';
import { shapeResponse } from './mapping';

export async function stripEmptyQuery(
  this: IExecuteSingleFunctions,
  requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
  const query = requestOptions.qs as Record<string, unknown> | undefined;
  if (query !== undefined) {
    for (const key of Object.keys(query)) {
      const value = query[key];
      if (value === '' || value === undefined || value === null) {
        delete query[key];
      }
    }
  }
  return requestOptions;
}

export async function extractAudioToken(
  this: IExecuteSingleFunctions,
  requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
  const link = String(this.getNodeParameter('audioLink', 0) ?? '').trim();
  const token = link.split('/').filter(Boolean).pop() ?? '';
  if (!token) throw new Error('Audio link is required. Use the link returned by Generate Speech.');
  requestOptions.qs = { ...(requestOptions.qs as Record<string, unknown> | undefined), token };
  return requestOptions;
}

export async function shapeResponseAction(
  this: IExecuteSingleFunctions,
  _items: INodeExecutionData[],
  response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
  const mode = String(this.getNodeParameter('outputMode', 0) ?? 'raw');
  const selectedFields = String(this.getNodeParameter('selectedFields', 0) ?? '');
  return shapeResponse(response.body, mode, selectedFields).map((json) => ({ json }));
}

${operations.map(routingConstant).join("\n\n")}

${grouped ? `export const resourceProperty: INodeProperties = {
  displayName: 'Resource',
  name: 'resource',
  type: 'options',
  noDataExpression: true,
  options: [
${resources.map((resource) => `    { name: ${q(resource.name)}, value: ${q(resource.value)} },`).join("\n")}
  ],
  default: ${q(resources[0].value)},
};
` : ""}
${grouped ? "export const operationProperties: INodeProperties[] = [" : "export const operationProperty: INodeProperties = "}
${grouped ? operationProperties.join(",\n") : operationProperties[0]}
${grouped ? "];" : ";"}

export const parameterProperties: INodeProperties[] = [
${parameterProperties.join(",\n")}
];

export const outputProperties: INodeProperties[] = [
  {
    displayName: 'Output',
    name: 'outputMode',
    type: 'options',
    options: [
      { name: 'Raw', value: 'raw' },
      { name: 'Selected Fields', value: 'selected' },
      { name: 'Simplified', value: 'simplified' },
    ],
    default: 'raw',
    description: 'Whether to return the raw response, a simplified subset, or selected top-level fields',
  },
  {
    displayName: 'Selected Fields',
    name: 'selectedFields',
    type: 'string',
    default: '',
    displayOptions: { show: { outputMode: ['selected'] } },
    description: 'Comma-separated top-level field names to return, for example id,name,price',
  },
];
`;

  const mappingTs = `/**
 * @purpose Shape Gateway { data, meta } responses into n8n items with optional output filtering.
 * @rationale A single deterministic mapper covers every generated endpoint: top-level arrays split
 *   into items, a single named array inside an object splits with its context copied, and objects
 *   without an array stay as one item. Raw, simplified, and selected-field modes are supported.
 * @invariants Never returns the meta envelope; never throws on malformed payloads; no secrets.
 */
import type { IDataObject } from 'n8n-workflow';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function toItem(value: unknown): IDataObject {
  if (isRecord(value)) return value as IDataObject;
  return { value: value as IDataObject };
}

export function splitEnvelope(body: unknown): IDataObject[] {
  const data = isRecord(body) && 'data' in body ? body.data : body;
  if (Array.isArray(data)) return data.map(toItem);
  if (data === null || data === undefined) return [];
  if (!isRecord(data)) return [{ value: data as IDataObject }];
  const arrays = Object.entries(data).filter(([, value]) => Array.isArray(value));
  if (arrays.length !== 1) return [data as IDataObject];
  const [key, list] = arrays[0] as [string, unknown[]];
  const context: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(data)) {
    if (name !== key && !Array.isArray(value)) context[name] = value;
  }
  return list.map((entry) => {
    if (isRecord(entry)) return { ...context, ...entry } as IDataObject;
    return { ...context, value: entry } as IDataObject;
  });
}

function isScalar(value: unknown): boolean {
  return value === null || value === undefined || typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean';
}

function pickFields(item: IDataObject, fields: string[]): IDataObject {
  const output: Record<string, unknown> = {};
  const source = item as Record<string, unknown>;
  for (const field of fields) {
    if (field in source) output[field] = source[field];
  }
  return output as IDataObject;
}

function simplifyItem(item: IDataObject): IDataObject {
  const output: Record<string, unknown> = {};
  let count = 0;
  for (const [key, value] of Object.entries(item)) {
    if (isScalar(value)) {
      output[key] = value;
      count += 1;
    }
    if (count >= 10) break;
  }
  return output as IDataObject;
}

export function shapeResponse(body: unknown, mode: string, selectedFields: string): IDataObject[] {
  const items = splitEnvelope(body);
  if (mode === 'selected') {
    const fields = selectedFields.split(',').map((field) => field.trim()).filter(Boolean);
    return fields.length > 0 ? items.map((item) => pickFields(item, fields)) : items;
  }
  if (mode === 'simplified') return items.map(simplifyItem);
  return items;
}
`;

  const nodeTs = `/**
 * @purpose Declarative n8n node for ${service.displayName}.
 * @rationale Uses a package-owned Bearer credential and request routing only, so the package
 *   stays a thin public wrapper with no runtime dependencies or private platform code.
 * @invariants Only requests to the fixed Kagelogic Gateway base URL are made; the node never
 *   reads environment variables or files; every operation remains available as an AI tool.
 */
import {
  NodeConnectionTypes,
  type INodeType,
  type INodeTypeDescription,
} from 'n8n-workflow';
import {
${grouped ? "  operationProperties,\n  resourceProperty," : "  operationProperty,"}
  parameterProperties,
  outputProperties,
} from './operations';

export class ${service.className} implements INodeType {
  description: INodeTypeDescription = {
    displayName: ${q(service.displayName)},
    name: ${q(alias)},
    icon: {
      light: 'file:../../icons/kagelogic-light.png',
      dark: 'file:../../icons/kagelogic-dark.png',
    },
    group: ['input'],
    version: 1,
    subtitle: ${q(grouped ? '={{$parameter["resource"] + ": " + $parameter["operation"]}}' : '={{$parameter["operation"]}}')},
    description: ${q(service.description)},
    defaults: { name: ${q(service.displayName)} },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: ${q(credential)}, required: true }],
    requestDefaults: { baseURL: ${q(service.baseUrl)}, headers: { Accept: 'application/json' } },
    properties: [${grouped ? "resourceProperty, ...operationProperties" : "operationProperty"}, ...parameterProperties, ...outputProperties],
  };
}
`;

  const credentialTs = `/**
 * @purpose Package-owned Bearer credential for ${service.displayName}.
 * @rationale Community-node lint forbids reusing credentials owned by another package, so each
 *   Kagelogic package owns a uniquely named credential and injects the user's API key as a Bearer token.
 * @invariants The token is a password field, encrypted by n8n, never logged, and never embedded
 *   in node parameters.
 */
import type {
  IAuthenticateGeneric,
  Icon,
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class ${service.className}Api implements ICredentialType {
  name = ${q(credential)};
  displayName = ${q(`${service.displayName} API`)};
  icon: Icon = {
    light: 'file:../icons/kagelogic-light.png',
    dark: 'file:../icons/kagelogic-dark.png',
  };
  documentationUrl = ${q(docsUrl)};
  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      required: true,
      description: 'Kagelogic API key from the dashboard',
    },
  ];
  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: { headers: { Authorization: '=Bearer {{$credentials.apiKey}}' } },
  };
  test: ICredentialTestRequest = {
    request: ${testRequestJson},
  };
}
`;

  const packageJson = {
    name: `@kagelogic/n8n-nodes-${slug}`,
    version: "0.1.0",
    description: service.description,
    license: "MIT",
    homepage: "https://kagelogic.com",
    keywords: [...new Set(service.keywords)],
    author: { name: "Kagelogic", email: "bod@kagelogic.com" },
    repository: {
      type: "git",
      url: "git+https://github.com/kagelogic/n8n-nodes.git",
      directory: `packages/${slug}`,
    },
    scripts: {
      build: 'n8n-node build && node -e "require(\'node:fs\').rmSync(\'dist/tsconfig.tsbuildinfo\',{force:true})"',
      "build:watch": "tsc --watch",
      dev: "n8n-node dev",
      lint: "n8n-node lint",
      "lint:fix": "n8n-node lint --fix",
      test: "vitest run",
      release: "n8n-node release",
    },
    files: ["dist"],
    n8n: {
      n8nNodesApiVersion: 1,
      strict: true,
      credentials: [`dist/credentials/${service.className}Api.credentials.js`],
      nodes: [`dist/nodes/${service.directory}/${service.className}.node.js`],
    },
    devDependencies: {
      "@n8n/node-cli": "1.7.5",
      eslint: "9.32.0",
      prettier: "3.6.2",
      "release-it": "^21.1.0",
      typescript: "5.9.2",
      vitest: "^5.1.2",
    },
    peerDependencies: { "n8n-workflow": "*" },
  };

  const manifest = {
    service: slug,
    baseUrl: service.baseUrl,
    operationCount: operations.length,
    operations: operations.map((operation) => ({
      operationId: operation.operationId,
      method: operation.method,
      path: operation.path,
      summary: operation.summary,
      resource: grouped ? operation.resource : "default",
    })),
  };

  const codex = {
    node: `@kagelogic/n8n-nodes-${slug}.${alias}`,
    nodeVersion: "1.0",
    codexVersion: "1.0",
    categories: ["Miscellaneous"],
    resources: {
      credentialDocumentation: [{ url: docsUrl }],
      primaryDocumentation: [{ url: docsUrl }],
    },
  };

  const exampleParams = { ...(grouped ? { resource: operations[0].resource } : {}), operation: operations[0].value };
  for (const parameter of operations[0].parameters ?? []) {
    if (!parameter.required) continue;
    const example = parameter.schema?.example ?? parameter.schema?.default;
    exampleParams[parameter.name] = example !== undefined ? example : parameter.schema?.type === "string" ? "" : 0;
  }
  const example = {
    name: `${service.displayName} example`,
    nodes: [
      { parameters: {}, id: "manual-trigger", name: "When clicking Execute workflow", type: "n8n-nodes-base.manualTrigger", typeVersion: 1, position: [0, 0] },
      {
        parameters: exampleParams,
        id: `${slug}-example`,
        name: service.displayName,
        type: `@kagelogic/n8n-nodes-${slug}.${alias}`,
        typeVersion: 1,
        position: [240, 0],
        credentials: { [credential]: { id: "replace-with-your-credential-id", name: `${service.displayName} API` } },
      },
    ],
    connections: {
      "When clicking Execute workflow": { main: [[{ node: service.displayName, type: "main", index: 0 }]] },
    },
    pinData: {},
    settings: { executionOrder: "v1" },
  };

  const operationRows = operations.map((operation) => {
    const resource = grouped ? `${resourceLabels[operation.resource] ?? humanize(operation.resource)} | ` : "";
    return `| ${resource}${operation.name} | ${operation.description.replace(/\|/g, "\\|")} |`;
  });
  const readme = `# ${service.displayName}

${service.description}

Generated from the public Kagelogic OpenAPI model. This package is a thin n8n wrapper: it calls only \`${service.baseUrl}\` with the user's Kagelogic API key.

## Operations

${grouped ? "| Resource | Operation | Description |\n| --- | --- | --- |" : "| Operation | Description |\n| --- | --- |"}
${operationRows.join("\n")}

## Authentication

1. Create a **${service.displayName} API** credential in n8n.
2. Paste the Kagelogic API key into the password field.
3. The credential test makes one live request to verify the key and consumes the service weight once.

Each package owns its own credential type. Reuse the same Kagelogic API key across packages, but create one credential per package.

## Output

The node unwraps the Gateway \`{ data, meta }\` envelope. Choose **Raw** for the full payload, **Simplified** for up to ten scalar fields, or **Selected Fields** and provide a comma-separated top-level field list.

## Errors

- \`401\`: credential missing or invalid.
- \`402\`: insufficient prepaid credits.
- \`403\`: verify the account email or check the service status.
- \`422\`: validation error with safe field details.
- \`429\`: rate limited; the node never retries automatically.
- \`502/504\`: upstream failure or timeout.

## Example

See [\`examples/${slug}-workflow.json\`](examples/${slug}-workflow.json).

## Documentation

${docsUrl}

Use cases: ${service.useCases.join("; ")}.
`;

  const mappingTest = `import { describe, expect, it } from 'vitest';
import { shapeResponse, splitEnvelope } from '../nodes/${service.directory}/mapping';

describe('${service.displayName} response mapping', () => {
  it('unwraps the data envelope and splits a top-level array', () => {
    expect(splitEnvelope({ data: [{ id: '1' }, { id: '2' }], meta: { request_id: 'x' } })).toEqual([
      { id: '1' },
      { id: '2' },
    ]);
  });

  it('splits a single named array and copies scalar context', () => {
    expect(splitEnvelope({ data: { total: 2, items: [{ id: '1' }, { id: '2' }] }, meta: {} })).toEqual([
      { total: 2, id: '1' },
      { total: 2, id: '2' },
    ]);
  });

  it('keeps an object without a single array as one item', () => {
    expect(splitEnvelope({ data: { id: '1', nested: { value: true } } })).toEqual([{ id: '1', nested: { value: true } }]);
  });

  it('returns no items for null or malformed payloads', () => {
    expect(splitEnvelope({ data: null })).toEqual([]);
    expect(splitEnvelope({ data: 'text' })).toEqual([{ value: 'text' }]);
    expect(splitEnvelope(undefined)).toEqual([]);
  });

  it('supports simplified and selected output modes', () => {
    const body = { data: { a: 1, b: 2, c: { nested: true }, d: 'text' } };
    expect(shapeResponse(body, 'simplified', '')).toEqual([{ a: 1, b: 2, d: 'text' }]);
    expect(shapeResponse(body, 'selected', 'a,c')).toEqual([{ a: 1, c: { nested: true } }]);
  });

  it('leaves raw mode untouched', () => {
    expect(shapeResponse({ data: { a: 1 } }, 'raw', '')).toEqual([{ a: 1 }]);
  });
});
`;

  const manifestTest = `import { describe, expect, it } from 'vitest';
import manifest from '../nodes/${service.directory}/manifest.json';

describe('${service.displayName} manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(${operations.length});
    expect(manifest.operations).toHaveLength(${operations.length});
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(${operations.length});
  });
});
`;

  writeFileSync(join(packageDir, "package.json"), JSON.stringify(packageJson, null, 2) + "\n");
  writeFileSync(join(packageDir, "credentials", `${service.className}Api.credentials.ts`), credentialTs);
  writeFileSync(join(nodeDir, nodeFile), nodeTs);
  writeFileSync(join(nodeDir, "operations.ts"), operationsTs);
  writeFileSync(join(nodeDir, "mapping.ts"), mappingTs);
  writeFileSync(join(nodeDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  writeFileSync(join(nodeDir, `${service.className}.node.json`), JSON.stringify(codex, null, 2) + "\n");
  writeFileSync(join(packageDir, "test", "mapping.test.ts"), mappingTest);
  writeFileSync(join(packageDir, "test", "manifest.test.ts"), manifestTest);
  writeFileSync(join(packageDir, "README.md"), readme);
  writeFileSync(join(packageDir, "examples", `${slug}-workflow.json`), JSON.stringify(example, null, 2) + "\n");
  cpSync(join(root, "LICENSE"), join(packageDir, "LICENSE"));
  console.log(`generated ${slug}: ${operations.length} operations${grouped ? `, ${resources.length} resources` : ""}`);
}

for (const service of services) {
  try {
    buildPackage(service);
  } catch (error) {
    console.error(`failed ${service.slug}:`, error);
    process.exitCode = 1;
  }
}
