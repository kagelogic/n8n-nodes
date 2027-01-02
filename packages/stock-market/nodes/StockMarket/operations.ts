/**
 * @purpose Declarative operation, parameter, and response-shaping definitions for Kagelogic Stock Market.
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

const searchStocksRouting = {
  request: { method: "GET" as const, url: "/search", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getQuotesRouting = {
  request: { method: "GET" as const, url: "/quotes", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getPriceChartRouting = {
  request: { method: "GET" as const, url: "=/chart/{{$parameter[\"symbol\"]}}", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getCompanySummaryRouting = {
  request: { method: "GET" as const, url: "=/summary/{{$parameter[\"symbol\"]}}", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getAnalystViewRouting = {
  request: { method: "GET" as const, url: "=/analysis/{{$parameter[\"symbol\"]}}", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getFinancialsRouting = {
  request: { method: "GET" as const, url: "=/financials/{{$parameter[\"symbol\"]}}", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getStockNewsRouting = {
  request: { method: "GET" as const, url: "=/news/{{$parameter[\"symbol\"]}}", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};


export const operationProperty: INodeProperties = 
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  default: "searchStocks",
  options: [
  {
    name: "Search Stocks By Name Or Ticker",
    value: "searchStocks",
    action: 'Search stocks by name or ticker',
    routing: searchStocksRouting,
  },
  {
    name: "Read Compact Quotes For Up To Ten Symbols",
    value: "getQuotes",
    action: 'Read compact quotes for up to ten symbols',
    routing: getQuotesRouting,
  },
  {
    name: "Read Historical Price Candles",
    value: "getPriceChart",
    action: 'Read historical price candles',
    routing: getPriceChartRouting,
  },
  {
    name: "Read The Company Profile",
    value: "getCompanySummary",
    action: 'Read the company profile',
    routing: getCompanySummaryRouting,
  },
  {
    name: "Read Analyst Targets, Ratings, And Developments",
    value: "getAnalystView",
    action: 'Read analyst targets ratings and developments',
    routing: getAnalystViewRouting,
  },
  {
    name: "Read Earnings, Insider Holders, And Filings",
    value: "getFinancials",
    action: 'Read earnings insider holders and filings',
    routing: getFinancialsRouting,
  },
  {
    name: "Read Recent Stock News",
    value: "getStockNews",
    action: 'Read recent stock news',
    routing: getStockNewsRouting,
  },
  ],
}
;

export const parameterProperties: INodeProperties[] = [
{
  displayName: "Q",
  name: "q",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. NVDA",
  description: "Company name or ticker text to search; 1-64 characters",
  displayOptions: { show: { operation: ["searchStocks"] } },
  routing: { send: { type: "query", property: "q" } },
},
{
  displayName: "Limit",
  name: "limit",
  type: "number",
  // eslint-disable-next-line n8n-nodes-base/node-param-default-wrong-for-limit -- the Gateway caps limit at 12, so n8n's 50 default is rejected with 422
  default: 8,
  typeOptions: { minValue: 1, maxValue: 12 },
  description: 'Max number of results to return',
  displayOptions: { show: { operation: ["searchStocks"] } },
  routing: { send: { type: "query", property: "limit" } },
},
{
  displayName: "Symbols",
  name: "symbols",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. NVDA,AAPL,MSFT",
  description: 'One to ten comma-separated ticker symbols; each 1-20 characters from letters, digits, `.`, `^`, `=`, `_`, or `-`. No spaces.',
  displayOptions: { show: { operation: ["getQuotes"] } },
  routing: { send: { type: "query", property: "symbols" } },
},
{
  displayName: "Symbol",
  name: "symbol",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. NVDA",
  description: "Ticker symbol, 1-20 characters from letters, digits, `.`, `^`, `=`, `_`, or `-`",
  displayOptions: { show: { operation: ["getPriceChart"] } },
},
{
  displayName: "Range",
  name: "range",
  type: "options",
  default: "1mo",
  description: "History window; default `1mo`",
  options: [
    { name: "1d", value: "1d" },
    { name: "1mo", value: "1mo" },
    { name: "1y", value: "1y" },
    { name: "3mo", value: "3mo" },
    { name: "5d", value: "5d" },
    { name: "5y", value: "5y" },
    { name: "6mo", value: "6mo" },
    { name: "Max", value: "max" },
  ],
  displayOptions: { show: { operation: ["getPriceChart"] } },
  routing: { send: { type: "query", property: "range" } },
},
{
  displayName: "Interval",
  name: "interval",
  type: "options",
  default: "15m",
  description: "Candle interval; defaults to the range-appropriate granularity",
  options: [
    { name: "15m", value: "15m" },
    { name: "1d", value: "1d" },
    { name: "1h", value: "1h" },
    { name: "1m", value: "1m" },
    { name: "1mo", value: "1mo" },
    { name: "1wk", value: "1wk" },
    { name: "2m", value: "2m" },
    { name: "30m", value: "30m" },
    { name: "5m", value: "5m" },
    { name: "60m", value: "60m" },
    { name: "90m", value: "90m" },
  ],
  displayOptions: { show: { operation: ["getPriceChart"] } },
  routing: { send: { type: "query", property: "interval" } },
},
{
  displayName: "Max Points",
  name: "maxPoints",
  type: "number",
  default: 300,
  typeOptions: { minValue: 50, maxValue: 1000 },
  description: "Maximum newest candles to return; integer 50-1000, default 300",
  displayOptions: { show: { operation: ["getPriceChart"] } },
  routing: { send: { type: "query", property: "maxPoints" } },
},
{
  displayName: "Symbol",
  name: "symbol",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. NVDA",
  description: "Ticker symbol, 1-20 characters from letters, digits, `.`, `^`, `=`, `_`, or `-`",
  displayOptions: { show: { operation: ["getCompanySummary"] } },
},
{
  displayName: "Description Limit",
  name: "descriptionLimit",
  type: "number",
  default: 1000,
  typeOptions: { minValue: 200, maxValue: 2000 },
  description: "Maximum business-summary characters; integer 200-2000, default 1000",
  displayOptions: { show: { operation: ["getCompanySummary"] } },
  routing: { send: { type: "query", property: "descriptionLimit" } },
},
{
  displayName: "Symbol",
  name: "symbol",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. NVDA",
  description: "Ticker symbol, 1-20 characters from letters, digits, `.`, `^`, `=`, `_`, or `-`",
  displayOptions: { show: { operation: ["getAnalystView"] } },
},
{
  displayName: "Ratings Limit",
  name: "ratingsLimit",
  type: "number",
  default: 20,
  typeOptions: { minValue: 1, maxValue: 100 },
  description: "Maximum newest rating changes; integer 1-100, default 20",
  displayOptions: { show: { operation: ["getAnalystView"] } },
  routing: { send: { type: "query", property: "ratingsLimit" } },
},
{
  displayName: "Events Limit",
  name: "eventsLimit",
  type: "number",
  default: 10,
  typeOptions: { minValue: 1, maxValue: 50 },
  description: "Maximum newest significant developments; integer 1-50, default 10",
  displayOptions: { show: { operation: ["getAnalystView"] } },
  routing: { send: { type: "query", property: "eventsLimit" } },
},
{
  displayName: "Symbol",
  name: "symbol",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. NVDA",
  description: "Ticker symbol, 1-20 characters from letters, digits, `.`, `^`, `=`, `_`, or `-`",
  displayOptions: { show: { operation: ["getFinancials"] } },
},
{
  displayName: "Methodology",
  name: "methodology",
  type: "options",
  default: "nongaap",
  description: "EPS methodology; `nongaap` (default) or `gaap`",
  options: [
    { name: "Gaap", value: "gaap" },
    { name: "Nongaap", value: "nongaap" },
  ],
  displayOptions: { show: { operation: ["getFinancials"] } },
  routing: { send: { type: "query", property: "methodology" } },
},
{
  displayName: "Holders Limit",
  name: "holdersLimit",
  type: "number",
  default: 10,
  typeOptions: { minValue: 1, maxValue: 10 },
  description: "Maximum insider holders; integer 1-10, default 10",
  displayOptions: { show: { operation: ["getFinancials"] } },
  routing: { send: { type: "query", property: "holdersLimit" } },
},
{
  displayName: "Filings Limit",
  name: "filingsLimit",
  type: "number",
  default: 10,
  typeOptions: { minValue: 1, maxValue: 50 },
  description: "Maximum recent filings; integer 1-50, default 10",
  displayOptions: { show: { operation: ["getFinancials"] } },
  routing: { send: { type: "query", property: "filingsLimit" } },
},
{
  displayName: "Symbol",
  name: "symbol",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. NVDA",
  description: "Ticker symbol, 1-20 characters from letters, digits, `.`, `^`, `=`, `_`, or `-`",
  displayOptions: { show: { operation: ["getStockNews"] } },
},
{
  displayName: "Limit",
  name: "limit",
  type: "number",
  default: 50,
  typeOptions: { minValue: 1, maxValue: 100 },
  description: 'Max number of results to return',
  displayOptions: { show: { operation: ["getStockNews"] } },
  routing: { send: { type: "query", property: "limit" } },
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
