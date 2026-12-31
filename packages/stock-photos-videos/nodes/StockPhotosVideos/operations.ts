/**
 * @purpose Declarative operation, parameter, and response-shaping definitions for Kagelogic Stock Photos & Videos.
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

const getPhotosRouting = {
  request: { method: "GET" as const, url: "/get_photos", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getVideosRouting = {
  request: { method: "GET" as const, url: "/get_videos", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMediaDetailRouting = {
  request: { method: "GET" as const, url: "/get_media_detail", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};


export const operationProperty: INodeProperties = 
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  default: "getPhotos",
  options: [
  {
    name: "Search Stock Photos",
    value: "getPhotos",
    action: 'Search stock photos',
    routing: getPhotosRouting,
  },
  {
    name: "Search Stock Videos",
    value: "getVideos",
    action: 'Search stock videos',
    routing: getVideosRouting,
  },
  {
    name: "Get Stock Media Detail And Download Link",
    value: "getMediaDetail",
    action: 'Get stock media detail and download link',
    routing: getMediaDetailRouting,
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
  placeholder: "e.g. nature",
  description: "Required search keyword or phrase for stock media. Must be 1-200 characters and contain at least one non-whitespace character; leading/trailing whitespace is...",
  displayOptions: { show: { operation: ["getPhotos"] } },
  routing: { send: { type: "query", property: "query" } },
},
{
  displayName: "Size",
  name: "size",
  type: "options",
  default: "large",
  description: 'Optional provider minimum-size filter: `large`, `medium`, or `small`. Omit to use the provider default; values outside this enum are rejected with 422.',
  options: [
    { name: "Large", value: "large" },
    { name: "Medium", value: "medium" },
    { name: "Small", value: "small" },
  ],
  displayOptions: { show: { operation: ["getPhotos"] } },
  routing: { send: { type: "query", property: "size" } },
},
{
  displayName: "Orientation",
  name: "orientation",
  type: "options",
  default: "landscape",
  description: 'Optional orientation filter: `landscape`, `portrait`, or `square`. Omit to accept any orientation; values outside this enum are rejected with 422.',
  options: [
    { name: "Landscape", value: "landscape" },
    { name: "Portrait", value: "portrait" },
    { name: "Square", value: "square" },
  ],
  displayOptions: { show: { operation: ["getPhotos"] } },
  routing: { send: { type: "query", property: "orientation" } },
},
{
  displayName: "Page",
  name: "page",
  type: "string",
  default: "",
  placeholder: "e.g. 1",
  description: "Optional 1-based result page, integer 1-1000; defaults to 1. The service requests 15 items per page and returns at most 15 summaries; increment page to browse...",
  displayOptions: { show: { operation: ["getPhotos"] } },
  routing: { send: { type: "query", property: "page", value: "={{$value || undefined}}" } },
},
{
  displayName: "Query",
  name: "query",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. nature",
  description: "Required search keyword or phrase for stock media. Must be 1-200 characters and contain at least one non-whitespace character; leading/trailing whitespace is...",
  displayOptions: { show: { operation: ["getVideos"] } },
  routing: { send: { type: "query", property: "query" } },
},
{
  displayName: "Size",
  name: "size",
  type: "options",
  default: "large",
  description: 'Optional provider minimum-size filter: `large`, `medium`, or `small`. Omit to use the provider default; values outside this enum are rejected with 422.',
  options: [
    { name: "Large", value: "large" },
    { name: "Medium", value: "medium" },
    { name: "Small", value: "small" },
  ],
  displayOptions: { show: { operation: ["getVideos"] } },
  routing: { send: { type: "query", property: "size" } },
},
{
  displayName: "Orientation",
  name: "orientation",
  type: "options",
  default: "landscape",
  description: 'Optional orientation filter: `landscape`, `portrait`, or `square`. Omit to accept any orientation; values outside this enum are rejected with 422.',
  options: [
    { name: "Landscape", value: "landscape" },
    { name: "Portrait", value: "portrait" },
    { name: "Square", value: "square" },
  ],
  displayOptions: { show: { operation: ["getVideos"] } },
  routing: { send: { type: "query", property: "orientation" } },
},
{
  displayName: "Page",
  name: "page",
  type: "string",
  default: "",
  placeholder: "e.g. 1",
  description: "Optional 1-based result page, integer 1-1000; defaults to 1. The service requests 15 items per page and returns at most 15 summaries; increment page to browse...",
  displayOptions: { show: { operation: ["getVideos"] } },
  routing: { send: { type: "query", property: "page", value: "={{$value || undefined}}" } },
},
{
  displayName: "ID",
  name: "id",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 2014422",
  description: "Required media ID returned by `get_photos` or `get_videos` (`photos[].ID` or `videos[].ID`). Must be 1-128 characters containing only letters, digits,...",
  displayOptions: { show: { operation: ["getMediaDetail"] } },
  routing: { send: { type: "query", property: "id" } },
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
