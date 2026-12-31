/**
 * @purpose Declarative operation, parameter, and response-shaping definitions for Kagelogic Stock SVG.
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

const searchIconsRouting = {
  request: { method: "GET" as const, url: "/search-icons", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const listCollectionsRouting = {
  request: { method: "GET" as const, url: "/list-collections", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getCollectionRouting = {
  request: { method: "GET" as const, url: "/get-collection", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getIconRouting = {
  request: { method: "GET" as const, url: "/get-icon", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getSvgRouting = {
  request: { method: "GET" as const, url: "/get-svg", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};


export const operationProperty: INodeProperties = 
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  default: "searchIcons",
  options: [
  {
    name: "Search SVG Icons",
    value: "searchIcons",
    action: 'Search svg icons',
    routing: searchIconsRouting,
  },
  {
    name: "List SVG Icon Collections",
    value: "listCollections",
    action: 'List svg icon collections',
    routing: listCollectionsRouting,
  },
  {
    name: "List Icons In A Collection",
    value: "getCollection",
    action: 'List icons in a collection',
    routing: getCollectionRouting,
  },
  {
    name: "Get SVG Icon Metadata",
    value: "getIcon",
    action: 'Get svg icon metadata',
    routing: getIconRouting,
  },
  {
    name: "Get Sanitized SVG Markup",
    value: "getSvg",
    action: 'Get sanitized svg markup',
    routing: getSvgRouting,
  },
  ],
}
;

export const parameterProperties: INodeProperties[] = [
{
  displayName: "Term",
  name: "term",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. hotel",
  description: "Required search keyword or phrase. Must be 1-64 characters, contain at least one non-whitespace character, and contain no control characters; values are...",
  displayOptions: { show: { operation: ["searchIcons"] } },
  routing: { send: { type: "query", property: "term" } },
},
{
  displayName: "Offset",
  name: "offset",
  type: "string",
  default: "",
  placeholder: "e.g. 0",
  description: "Optional number of results to skip before returning this page, integer 0-1,000,000; defaults to 0. Advance with the `next_offset` returned by the previous...",
  displayOptions: { show: { operation: ["searchIcons"] } },
  routing: { send: { type: "query", property: "offset", value: "={{$value || undefined}}" } },
},
{
  displayName: "Limit",
  name: "limit",
  type: "string",
  default: "",
  placeholder: "e.g. 50",
  description: 'Optional page size for icon results, integer 1-50; defaults to 50. The provider hard-caps any larger value at 50.',
  displayOptions: { show: { operation: ["searchIcons"] } },
  routing: { send: { type: "query", property: "limit", value: "={{$value || undefined}}" } },
},
{
  displayName: "Offset",
  name: "offset",
  type: "string",
  default: "",
  placeholder: "e.g. 0",
  description: "Optional number of results to skip before returning this page, integer 0-1,000,000; defaults to 0. Advance with the `next_offset` returned by the previous...",
  displayOptions: { show: { operation: ["listCollections"] } },
  routing: { send: { type: "query", property: "offset", value: "={{$value || undefined}}" } },
},
{
  displayName: "Slug",
  name: "slug",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. travel-services-line-icons",
  description: "Required collection slug, exactly the `collections[].slug` value returned by `list-collections`. Must be 1-64 lowercase letters/digits with optional hyphens...",
  displayOptions: { show: { operation: ["getCollection"] } },
  routing: { send: { type: "query", property: "slug" } },
},
{
  displayName: "Offset",
  name: "offset",
  type: "string",
  default: "",
  placeholder: "e.g. 0",
  description: "Optional number of results to skip before returning this page, integer 0-1,000,000; defaults to 0. Advance with the `next_offset` returned by the previous...",
  displayOptions: { show: { operation: ["getCollection"] } },
  routing: { send: { type: "query", property: "offset", value: "={{$value || undefined}}" } },
},
{
  displayName: "Limit",
  name: "limit",
  type: "string",
  default: "",
  placeholder: "e.g. 50",
  description: "Optional page size for collection icon results, integer 1-100; defaults to 50",
  displayOptions: { show: { operation: ["getCollection"] } },
  routing: { send: { type: "query", property: "limit", value: "={{$value || undefined}}" } },
},
{
  displayName: "ID",
  name: "id",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 544792",
  description: "Required numeric icon ID, exactly the `icons[].ID` value returned by `search-icons` or `get-collection` (1-10 digits)",
  displayOptions: { show: { operation: ["getIcon"] } },
  routing: { send: { type: "query", property: "id" } },
},
{
  displayName: "Slug",
  name: "slug",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. hotel",
  description: 'Required exact icon slug, exactly the `icons[].slug` value returned by `search-icons` or `get-collection` for the same `ID` (1-64 lowercase letters/digits with',
  displayOptions: { show: { operation: ["getIcon"] } },
  routing: { send: { type: "query", property: "slug" } },
},
{
  displayName: "ID",
  name: "id",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 544792",
  description: "Required numeric icon ID, exactly the `icons[].ID` value returned by `search-icons` or `get-collection` (1-10 digits)",
  displayOptions: { show: { operation: ["getSvg"] } },
  routing: { send: { type: "query", property: "id" } },
},
{
  displayName: "Slug",
  name: "slug",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. hotel",
  description: 'Required exact icon slug, exactly the `icons[].slug` value returned by `search-icons` or `get-collection` for the same `ID` (1-64 lowercase letters/digits with',
  displayOptions: { show: { operation: ["getSvg"] } },
  routing: { send: { type: "query", property: "slug" } },
}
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
    description: 'Comma-separated top-level field names to return, for example ID,name,price',
  },
];
