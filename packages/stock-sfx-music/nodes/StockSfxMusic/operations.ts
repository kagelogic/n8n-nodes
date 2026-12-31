/**
 * @purpose Declarative operation, parameter, and response-shaping definitions for Kagelogic Stock SFX & Music.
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

const searchMusicRouting = {
  request: { method: "GET" as const, url: "/search-music", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const searchSfxRouting = {
  request: { method: "GET" as const, url: "/search-sfx", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getAudioDetailRouting = {
  request: { method: "GET" as const, url: "/get-audio-detail", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};


export const operationProperty: INodeProperties = 
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  default: "searchMusic",
  options: [
  {
    name: "Search Stock Music",
    value: "searchMusic",
    action: 'Search stock music',
    routing: searchMusicRouting,
  },
  {
    name: "Search Stock Sound Effects",
    value: "searchSfx",
    action: 'Search stock sound effects',
    routing: searchSfxRouting,
  },
  {
    name: "Get Stock Audio Detail And Media",
    value: "getAudioDetail",
    action: 'Get stock audio detail and media',
    routing: getAudioDetailRouting,
  },
  ],
}
;

export const parameterProperties: INodeProperties[] = [
{
  displayName: "Query",
  name: "query",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. cinematic",
  description: "Required search keyword or phrase. 1-64 characters, at least one non-whitespace character, no control characters; values are URL-encoded automatically. Use a...",
  displayOptions: { show: { operation: ["searchMusic"] } },
  routing: { send: { type: "query", property: "query" } },
},
{
  displayName: "Offset",
  name: "offset",
  type: "string",
  default: "",
  placeholder: "e.g. 0",
  description: 'Optional number of results to skip, integer 0-1,000,000; defaults to 0. Advance with the `next_offset` returned by the previous call.',
  displayOptions: { show: { operation: ["searchMusic"] } },
  routing: { send: { type: "query", property: "offset", value: "={{$value || undefined}}" } },
},
{
  displayName: "Limit",
  name: "limit",
  type: "string",
  default: "",
  placeholder: "e.g. 20",
  description: "Optional page size, integer 1-50; defaults to 20",
  displayOptions: { show: { operation: ["searchMusic"] } },
  routing: { send: { type: "query", property: "limit", value: "={{$value || undefined}}" } },
},
{
  displayName: "Query",
  name: "query",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. cinematic",
  description: "Required search keyword or phrase. 1-64 characters, at least one non-whitespace character, no control characters; values are URL-encoded automatically. Use a...",
  displayOptions: { show: { operation: ["searchSfx"] } },
  routing: { send: { type: "query", property: "query" } },
},
{
  displayName: "Offset",
  name: "offset",
  type: "string",
  default: "",
  placeholder: "e.g. 0",
  description: 'Optional number of results to skip, integer 0-1,000,000; defaults to 0. Advance with the `next_offset` returned by the previous call.',
  displayOptions: { show: { operation: ["searchSfx"] } },
  routing: { send: { type: "query", property: "offset", value: "={{$value || undefined}}" } },
},
{
  displayName: "Limit",
  name: "limit",
  type: "string",
  default: "",
  placeholder: "e.g. 20",
  description: "Optional page size, integer 1-50; defaults to 20",
  displayOptions: { show: { operation: ["searchSfx"] } },
  routing: { send: { type: "query", property: "limit", value: "={{$value || undefined}}" } },
},
{
  displayName: "ID",
  name: "id",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 171871",
  description: "Required numeric item ID, exactly the `items[].ID` value returned by `search-music` or `search-sfx` (1-10 digits)",
  displayOptions: { show: { operation: ["getAudioDetail"] } },
  routing: { send: { type: "query", property: "id" } },
},
{
  displayName: "Name",
  name: "name",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. Deep Low Whoosh",
  description: "Required exact item name, exactly the `items[].name` value returned by the same search result as the ID (1-200 characters). The detail lookup re-searches this...",
  displayOptions: { show: { operation: ["getAudioDetail"] } },
  routing: { send: { type: "query", property: "name" } },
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
