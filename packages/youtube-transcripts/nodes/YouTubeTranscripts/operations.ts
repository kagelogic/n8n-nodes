/**
 * @purpose Declarative operation, parameter, and response-shaping definitions for Kagelogic YouTube Transcripts.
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

const getTranscriptLanguagesRouting = {
  request: { method: "GET" as const, url: "/transcript-languages", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getTranscriptRouting = {
  request: { method: "GET" as const, url: "/transcript", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};


export const operationProperty: INodeProperties = 
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  default: "getTranscriptLanguages",
  options: [
  {
    name: "List Available You Tube Transcript Languages",
    value: "getTranscriptLanguages",
    action: 'List available you tube transcript languages',
    description: "List available YouTube transcript languages",
    routing: getTranscriptLanguagesRouting,
  },
  {
    name: "Fetch Or Translate You Tube Transcript Snippets",
    value: "getTranscript",
    action: 'Fetch or translate you tube transcript snippets',
    description: "Fetch or translate YouTube transcript snippets",
    routing: getTranscriptRouting,
  },
  ],
}
;

export const parameterProperties: INodeProperties[] = [
{
  displayName: "Video ID",
  name: "videoId",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. dQw4w9WgXcQ",
  description: "Required YouTube video ID (1-32 letters, digits, underscores, or hyphens). Extract the ID from a YouTube URL such as `youtube.com/watch?v=dQw4w9WgXcQ` and pass...",
  displayOptions: { show: { operation: ["getTranscriptLanguages"] } },
  routing: { send: { type: "query", property: "videoId" } },
},
{
  displayName: "Video ID",
  name: "videoId",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. dQw4w9WgXcQ",
  description: "Required YouTube video ID (1-32 letters, digits, underscores, or hyphens). Extract the ID from a YouTube URL such as `youtube.com/watch?v=dQw4w9WgXcQ` and pass...",
  displayOptions: { show: { operation: ["getTranscript"] } },
  routing: { send: { type: "query", property: "videoId" } },
},
{
  displayName: "Languages",
  name: "languages",
  type: "string",
  default: "en",
  placeholder: 'e.g. en,ID,de',
  description: "Comma-separated language priority list, for example `en,ID,de`; lowercase or provider language codes are accepted. The service tries each code in order and...",
  displayOptions: { show: { operation: ["getTranscript"] } },
  routing: { send: { type: "query", property: "languages", value: "={{$value || undefined}}" } },
},
{
  displayName: "Transcript Type",
  name: "transcriptType",
  type: "options",
  default: "any",
  description: 'Transcript type filter: `any` prefers manually created transcripts then generated ones, `manual` only manual captions, `generated` only auto-generated',
  options: [
    { name: "Any", value: "any" },
    { name: "Generated", value: "generated" },
    { name: "Manual", value: "manual" },
  ],
  displayOptions: { show: { operation: ["getTranscript"] } },
  routing: { send: { type: "query", property: "transcriptType" } },
},
{
  displayName: "Preserve Formatting",
  name: "preserveFormatting",
  type: "boolean",
  default: false,
  description: "Whether to when true, keep supported HTML formatting tags such as bold/italic in snippet text; when false (default), strip all markup. REST query values are `true` or...",
  displayOptions: { show: { operation: ["getTranscript"] } },
  routing: { send: { type: "query", property: "preserveFormatting" } },
},
{
  displayName: "Translate To",
  name: "translateTo",
  type: "string",
  default: "",
  placeholder: 'e.g. ID',
  description: "Optional target language code for automatic translation of a translatable transcript, for example `ID` or `de`. Omit to return the original transcript. The...",
  displayOptions: { show: { operation: ["getTranscript"] } },
  routing: { send: { type: "query", property: "translateTo", value: "={{$value || undefined}}" } },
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
