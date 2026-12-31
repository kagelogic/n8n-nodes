/**
 * @purpose Declarative operation and parameter definitions for the Kagelogic App Reviews node.
 * @rationale Every HTTP call is expressed as n8n routing data; no execute method or provider
 *   logic is needed. Optional query parameters are stripped when empty so the Gateway never
 *   receives blank filters.
 * @invariants The node calls only the configured Kagelogic base URL with GET requests;
 *   authentication is injected by the package-owned kagelogicAppReviewsApi credential; no parameter
 *   contains a secret or an arbitrary target host.
 */
import type {
  IExecuteSingleFunctions,
  IHttpRequestOptions,
  IN8nHttpFullResponse,
  INodeExecutionData,
  INodeProperties,
} from 'n8n-workflow';
import { splitReviewsResponse } from './mapping';
import { applyOutputMode, outputProperties } from './output';

export { outputProperties };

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

export async function splitReviewsAction(
  this: IExecuteSingleFunctions,
  _items: INodeExecutionData[],
  response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
  const mode = String(this.getNodeParameter('outputMode', 0) ?? 'raw');
  const selectedFields = String(this.getNodeParameter('selectedFields', 0) ?? '');
  return applyOutputMode(splitReviewsResponse(response.body), mode, selectedFields);
}

const appStoreOnly = { show: { operation: ['getAppStoreReviews'] } };
const playStoreOnly = { show: { operation: ['getPlayStoreReviews'] } };

const appStoreRouting = {
  request: {
    method: 'GET' as const,
    url: '/get_app_store_reviews',
    preSend: [stripEmptyQuery],
  },
  output: {
    postReceive: [splitReviewsAction],
  },
};

const playStoreRouting = {
  request: {
    method: 'GET' as const,
    url: '/get_play_store_reviews',
    preSend: [stripEmptyQuery],
  },
  output: {
    postReceive: [splitReviewsAction],
  },
};

export const operationProperty: INodeProperties = {
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  options: [
    {
      name: 'Get App Store Reviews',
      value: 'getAppStoreReviews',
      action: 'Get apple app store reviews',
      description: 'Read one page of reviews from the Apple App Store',
      routing: appStoreRouting,
    },
    {
      name: 'Get Play Store Reviews',
      value: 'getPlayStoreReviews',
      action: 'Get google play reviews',
      description: 'Read one page of reviews from Google Play',
      routing: playStoreRouting,
    },
  ],
  default: 'getAppStoreReviews',
};

export const appStoreProperties: INodeProperties[] = [
  {
    displayName: 'App ID',
    name: 'appStoreId',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. 1462715669',
    description:
      'Numeric Apple App Store app ID (1-20 digits). Extract it from an App Store URL such as apps.apple.com/.../id1462715669; do not pass the URL or app name.',
    displayOptions: appStoreOnly,
    routing: { send: { type: 'query', property: 'id' } },
  },
  {
    displayName: 'Country',
    name: 'appStoreCountry',
    type: 'string',
    required: true,
    default: 'us',
    placeholder: 'e.g. us',
    description: 'Two-letter storefront code that controls which country reviews are read. Use `ID` for Indonesia or `us` for the United States.',
    displayOptions: appStoreOnly,
    routing: { send: { type: 'query', property: 'country' } },
  },
  {
    displayName: 'Sort',
    name: 'appStoreSort',
    type: 'options',
    default: 'RECENT',
    options: [
      { name: 'Recent', value: 'RECENT' },
      { name: 'Helpful', value: 'HELPFUL' },
      { name: 'Favorable', value: 'FAVORABLE' },
      { name: 'Critical', value: 'CRITICAL' },
    ],
    description: 'Order of the reviews returned by the App Store',
    displayOptions: appStoreOnly,
    routing: { send: { type: 'query', property: 'sort' } },
  },
  {
    displayName: 'Page',
    name: 'appStorePage',
    type: 'number',
    default: 1,
    typeOptions: { minValue: 1, maxValue: 10 },
    description: 'One-based page number. Each page returns up to 20 reviews; maximum 10 pages.',
    displayOptions: appStoreOnly,
    routing: { send: { type: 'query', property: 'page' } },
  },
];

export const playStoreProperties: INodeProperties[] = [
  {
    displayName: 'App ID',
    name: 'playStoreAppId',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. com.example.app',
    description:
      'Google Play package ID in reverse-DNS form with at least two dot-separated segments, for example com.example.app. Extract it from the Play Store URL.',
    displayOptions: playStoreOnly,
    routing: { send: { type: 'query', property: 'appId' } },
  },
  {
    displayName: 'Sort',
    name: 'playStoreSort',
    type: 'options',
    default: 'NEWEST',
    options: [
      { name: 'Newest', value: 'NEWEST' },
      { name: 'Rating', value: 'RATING' },
      { name: 'Helpfulness', value: 'HELPFULNESS' },
    ],
    description: 'Order of the reviews returned by Google Play',
    displayOptions: playStoreOnly,
    routing: { send: { type: 'query', property: 'sort' } },
  },
  {
    displayName: 'Language',
    name: 'playStoreLang',
    type: 'string',
    default: '',
    placeholder: 'e.g. en',
    description:
      'Optional language code such as `en` or `en_US`. Leave empty to use the Play Store default.',
    displayOptions: playStoreOnly,
    routing: { send: { type: 'query', property: 'lang', value: '={{$value || undefined}}' } },
  },
  {
    displayName: 'Country',
    name: 'playStoreCountry',
    type: 'string',
    default: '',
    placeholder: 'e.g. us',
    description:
      'Optional two-letter storefront code. Leave empty to use the Play Store default (US).',
    displayOptions: playStoreOnly,
    routing: { send: { type: 'query', property: 'country', value: '={{$value || undefined}}' } },
  },
  {
    displayName: 'Number of Reviews',
    name: 'playStoreNum',
    type: 'number',
    default: 20,
    typeOptions: { minValue: 1, maxValue: 150 },
    description: 'Maximum number of reviews to return, from 1 to 150',
    displayOptions: playStoreOnly,
    routing: { send: { type: 'query', property: 'num' } },
  },
  {
    displayName: 'Rating',
    name: 'playStoreRating',
    type: 'options',
    default: '',
    options: [
      { name: '1 Star', value: 1 },
      { name: '2 Stars', value: 2 },
      { name: '3 Stars', value: 3 },
      { name: '4 Stars', value: 4 },
      { name: '5 Stars', value: 5 },
      { name: 'Any', value: '' },
    ],
    description: 'Only return reviews with this star rating; leave Any to return all ratings',
    displayOptions: playStoreOnly,
    routing: { send: { type: 'query', property: 'rating', value: '={{$value || undefined}}' } },
  },
  {
    displayName: 'Next Page Token',
    name: 'playStoreNextPaginationToken',
    type: 'string',
				typeOptions: { password: true },
    default: '',
    placeholder: 'e.g. from the previous response',
    description:
      'Opaque next-page token copied from the previous response field `nextPaginationToken`. Leave empty for the first page.',
    displayOptions: playStoreOnly,
    routing: {
      send: {
        type: 'query',
        property: 'nextPaginationToken',
        value: '={{$value || undefined}}',
      },
    },
  },
];
