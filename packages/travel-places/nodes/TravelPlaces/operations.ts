/**
 * @purpose Declarative operation, parameter, and response-shaping definitions for Kagelogic Travel Places.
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

const typeaheadRouting = {
  request: { method: "GET" as const, url: "/typeahead", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const searchListingsRouting = {
  request: { method: "GET" as const, url: "/search_listings", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getDetailsRouting = {
  request: { method: "GET" as const, url: "/get_details", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getMediaGalleryRouting = {
  request: { method: "GET" as const, url: "/get_media_gallery", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getPoiReviewsRouting = {
  request: { method: "GET" as const, url: "/get_poi_reviews", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getPoiAmenitiesRouting = {
  request: { method: "GET" as const, url: "/get_poi_amenities", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};

const getPoiFullAboutRouting = {
  request: { method: "GET" as const, url: "/get_poi_full_about", preSend: [stripEmptyQuery] },
  output: { postReceive: [shapeResponseAction] },
};


export const operationProperty: INodeProperties = 
{
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  default: "typeahead",
  options: [
  {
    name: "Autocomplete Places And Locations",
    value: "typeahead",
    action: 'Autocomplete places and locations',
    routing: typeaheadRouting,
  },
  {
    name: "Search Places In A Location",
    value: "searchListings",
    action: 'Search places in a location',
    routing: searchListingsRouting,
  },
  {
    name: "Get Place Details",
    value: "getDetails",
    action: 'Get place details',
    routing: getDetailsRouting,
  },
  {
    name: "Get Place Media Gallery",
    value: "getMediaGallery",
    action: 'Get place media gallery',
    routing: getMediaGalleryRouting,
  },
  {
    name: "Get Place Reviews",
    value: "getPoiReviews",
    action: 'Get place reviews',
    routing: getPoiReviewsRouting,
  },
  {
    name: "Get Place Amenities",
    value: "getPoiAmenities",
    action: 'Get place amenities',
    routing: getPoiAmenitiesRouting,
  },
  {
    name: "Get Place Full About",
    value: "getPoiFullAbout",
    action: 'Get place full about',
    routing: getPoiFullAboutRouting,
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
  placeholder: "e.g. bandung",
  description: 'Required search text 2-120 characters containing at least one non-whitespace character; matches locations, hotels, restaurants, and attractions (for example',
  displayOptions: { show: { operation: ["typeahead"] } },
  routing: { send: { type: "query", property: "query" } },
},
{
  displayName: "Currency",
  name: "currency",
  type: "string",
  default: "USD",
  placeholder: "e.g. USD",
  description: "Optional 3-uppercase-letter ISO 4217 currency code; defaults to `USD`. Affects currency-dependent `price` values in responses; invalid codes are rejected with...",
  displayOptions: { show: { operation: ["typeahead"] } },
  routing: { send: { type: "query", property: "currency", value: "={{$value || undefined}}" } },
},
{
  displayName: "Lang",
  name: "lang",
  type: "string",
  default: "en_US",
  placeholder: "e.g. en_US",
  description: "Optional locale in `xx_YY` format (lowercase language, underscore, uppercase region); defaults to `en_US`. Controls localized names, descriptions, about text,...",
  displayOptions: { show: { operation: ["typeahead"] } },
  routing: { send: { type: "query", property: "lang", value: "={{$value || undefined}}" } },
},
{
  displayName: "Geo ID",
  name: "geoId",
  type: "number",
  required: true,
  default: 297704,
  typeOptions: { maxValue: 2147483647 },
  description: "Required positive geographic ID (1-2147483647) from a `typeahead` suggestion where content_type is `geo` (`suggestions[].geo_id`). Use this geo ID (not...",
  displayOptions: { show: { operation: ["searchListings"] } },
  routing: { send: { type: "query", property: "geoId" } },
},
{
  displayName: "Content Type",
  name: "contentType",
  type: "options",
  required: true,
  default: "attraction",
  description: 'Required place type: `hotel`, `restaurant`, or `attraction`. Must match the place whose ID is passed; determines which detail/amenities/gallery behavior applies.',
  options: [
    { name: "Attraction", value: "attraction" },
    { name: "Hotel", value: "hotel" },
    { name: "Restaurant", value: "restaurant" },
  ],
  displayOptions: { show: { operation: ["searchListings"] } },
  routing: { send: { type: "query", property: "contentType" } },
},
{
  displayName: "Page Token",
  name: "pageToken",
  type: "string",
		typeOptions: { password: true },
  default: "",
  description: "Optional opaque next-page token from the previous response's `next_token` (search_listings or get_poi_reviews). Omit for the first page; pass the exact token...",
  displayOptions: { show: { operation: ["searchListings"] } },
  routing: { send: { type: "query", property: "pageToken", value: "={{$value || undefined}}" } },
},
{
  displayName: "Currency",
  name: "currency",
  type: "string",
  default: "USD",
  placeholder: "e.g. USD",
  description: "Optional 3-uppercase-letter ISO 4217 currency code; defaults to `USD`. Affects currency-dependent `price` values in responses; invalid codes are rejected with...",
  displayOptions: { show: { operation: ["searchListings"] } },
  routing: { send: { type: "query", property: "currency", value: "={{$value || undefined}}" } },
},
{
  displayName: "Lang",
  name: "lang",
  type: "string",
  default: "en_US",
  placeholder: "e.g. en_US",
  description: "Optional locale in `xx_YY` format (lowercase language, underscore, uppercase region); defaults to `en_US`. Controls localized names, descriptions, about text,...",
  displayOptions: { show: { operation: ["searchListings"] } },
  routing: { send: { type: "query", property: "lang", value: "={{$value || undefined}}" } },
},
{
  displayName: "Content ID",
  name: "contentId",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 21261955",
  description: "Required place content ID (1-64 letters/digits/underscore/hyphen). Obtain from `typeahead` suggestions[].content_id or `search_listings` listings[].ID; pass...",
  displayOptions: { show: { operation: ["getDetails"] } },
  routing: { send: { type: "query", property: "contentId" } },
},
{
  displayName: "Content Type",
  name: "contentType",
  type: "options",
  required: true,
  default: "attraction",
  description: 'Required place type: `hotel`, `restaurant`, or `attraction`. Must match the place whose ID is passed; determines which detail/amenities/gallery behavior applies.',
  options: [
    { name: "Attraction", value: "attraction" },
    { name: "Hotel", value: "hotel" },
    { name: "Restaurant", value: "restaurant" },
  ],
  displayOptions: { show: { operation: ["getDetails"] } },
  routing: { send: { type: "query", property: "contentType" } },
},
{
  displayName: "Currency",
  name: "currency",
  type: "string",
  default: "USD",
  placeholder: "e.g. USD",
  description: "Optional 3-uppercase-letter ISO 4217 currency code; defaults to `USD`. Affects currency-dependent `price` values in responses; invalid codes are rejected with...",
  displayOptions: { show: { operation: ["getDetails"] } },
  routing: { send: { type: "query", property: "currency", value: "={{$value || undefined}}" } },
},
{
  displayName: "Lang",
  name: "lang",
  type: "string",
  default: "en_US",
  placeholder: "e.g. en_US",
  description: "Optional locale in `xx_YY` format (lowercase language, underscore, uppercase region); defaults to `en_US`. Controls localized names, descriptions, about text,...",
  displayOptions: { show: { operation: ["getDetails"] } },
  routing: { send: { type: "query", property: "lang", value: "={{$value || undefined}}" } },
},
{
  displayName: "Location ID Str",
  name: "locationIdStr",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 21261955",
  description: "Required place/location ID string (1-64 letters/digits/hyphen) from `typeahead` content_id, `search_listings` listings[].ID, or `get_details` ID. Use the same...",
  displayOptions: { show: { operation: ["getMediaGallery"] } },
  routing: { send: { type: "query", property: "locationIdStr" } },
},
{
  displayName: "Gallery Config",
  name: "galleryConfig",
  type: "options",
  required: true,
  default: "ar",
  description: "Required gallery configuration matching the place type: `mvqa` for hotel, `rr` for restaurant, `ar` for attraction. Using the wrong value can return empty or...",
  options: [
    { name: "Ar", value: "ar" },
    { name: "Mvqa", value: "mvqa" },
    { name: "Rr", value: "rr" },
  ],
  displayOptions: { show: { operation: ["getMediaGallery"] } },
  routing: { send: { type: "query", property: "galleryConfig" } },
},
{
  displayName: "Offset",
  name: "offset",
  type: "number",
  default: 0,
  typeOptions: { minValue: 0, maxValue: 10000 },
  description: 'Optional pagination offset integer 0-10000; defaults to 0 for the first page. Pass the previous response\'s `next_offset` (when not null) to fetch the next page.',
  displayOptions: { show: { operation: ["getMediaGallery"] } },
  routing: { send: { type: "query", property: "offset" } },
},
{
  displayName: "Currency",
  name: "currency",
  type: "string",
  default: "USD",
  placeholder: "e.g. USD",
  description: "Optional 3-uppercase-letter ISO 4217 currency code; defaults to `USD`. Affects currency-dependent `price` values in responses; invalid codes are rejected with...",
  displayOptions: { show: { operation: ["getMediaGallery"] } },
  routing: { send: { type: "query", property: "currency", value: "={{$value || undefined}}" } },
},
{
  displayName: "Lang",
  name: "lang",
  type: "string",
  default: "en_US",
  placeholder: "e.g. en_US",
  description: "Optional locale in `xx_YY` format (lowercase language, underscore, uppercase region); defaults to `en_US`. Controls localized names, descriptions, about text,...",
  displayOptions: { show: { operation: ["getMediaGallery"] } },
  routing: { send: { type: "query", property: "lang", value: "={{$value || undefined}}" } },
},
{
  displayName: "Detail ID",
  name: "detailId",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 21261955",
  description: "Required place content ID (1-64 letters/digits/underscore/hyphen). Obtain from `typeahead` suggestions[].content_id or `search_listings` listings[].ID; pass...",
  displayOptions: { show: { operation: ["getPoiReviews"] } },
  routing: { send: { type: "query", property: "detailId" } },
},
{
  displayName: "Content Type",
  name: "contentType",
  type: "options",
  required: true,
  default: "attraction",
  description: 'Required place type: `hotel`, `restaurant`, or `attraction`. Must match the place whose ID is passed; determines which detail/amenities/gallery behavior applies.',
  options: [
    { name: "Attraction", value: "attraction" },
    { name: "Hotel", value: "hotel" },
    { name: "Restaurant", value: "restaurant" },
  ],
  displayOptions: { show: { operation: ["getPoiReviews"] } },
  routing: { send: { type: "query", property: "contentType" } },
},
{
  displayName: "Page Token",
  name: "pageToken",
  type: "string",
		typeOptions: { password: true },
  default: "",
  description: "Optional opaque next-page token from the previous response's `next_token` (search_listings or get_poi_reviews). Omit for the first page; pass the exact token...",
  displayOptions: { show: { operation: ["getPoiReviews"] } },
  routing: { send: { type: "query", property: "pageToken", value: "={{$value || undefined}}" } },
},
{
  displayName: "Currency",
  name: "currency",
  type: "string",
  default: "USD",
  placeholder: "e.g. USD",
  description: "Optional 3-uppercase-letter ISO 4217 currency code; defaults to `USD`. Affects currency-dependent `price` values in responses; invalid codes are rejected with...",
  displayOptions: { show: { operation: ["getPoiReviews"] } },
  routing: { send: { type: "query", property: "currency", value: "={{$value || undefined}}" } },
},
{
  displayName: "Lang",
  name: "lang",
  type: "string",
  default: "en_US",
  placeholder: "e.g. en_US",
  description: "Optional locale in `xx_YY` format (lowercase language, underscore, uppercase region); defaults to `en_US`. Controls localized names, descriptions, about text,...",
  displayOptions: { show: { operation: ["getPoiReviews"] } },
  routing: { send: { type: "query", property: "lang", value: "={{$value || undefined}}" } },
},
{
  displayName: "Content ID",
  name: "contentId",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 21261955",
  description: "Required place content ID (1-64 letters/digits/underscore/hyphen). Obtain from `typeahead` suggestions[].content_id or `search_listings` listings[].ID; pass...",
  displayOptions: { show: { operation: ["getPoiAmenities"] } },
  routing: { send: { type: "query", property: "contentId" } },
},
{
  displayName: "Content Type",
  name: "contentType",
  type: "options",
  required: true,
  default: "attraction",
  description: 'Required place type: `hotel`, `restaurant`, or `attraction`. Must match the place whose ID is passed; determines which detail/amenities/gallery behavior applies.',
  options: [
    { name: "Attraction", value: "attraction" },
    { name: "Hotel", value: "hotel" },
    { name: "Restaurant", value: "restaurant" },
  ],
  displayOptions: { show: { operation: ["getPoiAmenities"] } },
  routing: { send: { type: "query", property: "contentType" } },
},
{
  displayName: "Currency",
  name: "currency",
  type: "string",
  default: "USD",
  placeholder: "e.g. USD",
  description: "Optional 3-uppercase-letter ISO 4217 currency code; defaults to `USD`. Affects currency-dependent `price` values in responses; invalid codes are rejected with...",
  displayOptions: { show: { operation: ["getPoiAmenities"] } },
  routing: { send: { type: "query", property: "currency", value: "={{$value || undefined}}" } },
},
{
  displayName: "Lang",
  name: "lang",
  type: "string",
  default: "en_US",
  placeholder: "e.g. en_US",
  description: "Optional locale in `xx_YY` format (lowercase language, underscore, uppercase region); defaults to `en_US`. Controls localized names, descriptions, about text,...",
  displayOptions: { show: { operation: ["getPoiAmenities"] } },
  routing: { send: { type: "query", property: "lang", value: "={{$value || undefined}}" } },
},
{
  displayName: "Content ID",
  name: "contentId",
  type: "string",
  required: true,
  default: "",
  placeholder: "e.g. 21261955",
  description: "Required place content ID (1-64 letters/digits/underscore/hyphen). Obtain from `typeahead` suggestions[].content_id or `search_listings` listings[].ID; pass...",
  displayOptions: { show: { operation: ["getPoiFullAbout"] } },
  routing: { send: { type: "query", property: "contentId" } },
},
{
  displayName: "Content Type",
  name: "contentType",
  type: "options",
  required: true,
  default: "attraction",
  description: 'Required place type: `hotel`, `restaurant`, or `attraction`. Must match the place whose ID is passed; determines which detail/amenities/gallery behavior applies.',
  options: [
    { name: "Attraction", value: "attraction" },
    { name: "Hotel", value: "hotel" },
    { name: "Restaurant", value: "restaurant" },
  ],
  displayOptions: { show: { operation: ["getPoiFullAbout"] } },
  routing: { send: { type: "query", property: "contentType" } },
},
{
  displayName: "Currency",
  name: "currency",
  type: "string",
  default: "USD",
  placeholder: "e.g. USD",
  description: "Optional 3-uppercase-letter ISO 4217 currency code; defaults to `USD`. Affects currency-dependent `price` values in responses; invalid codes are rejected with...",
  displayOptions: { show: { operation: ["getPoiFullAbout"] } },
  routing: { send: { type: "query", property: "currency", value: "={{$value || undefined}}" } },
},
{
  displayName: "Lang",
  name: "lang",
  type: "string",
  default: "en_US",
  placeholder: "e.g. en_US",
  description: "Optional locale in `xx_YY` format (lowercase language, underscore, uppercase region); defaults to `en_US`. Controls localized names, descriptions, about text,...",
  displayOptions: { show: { operation: ["getPoiFullAbout"] } },
  routing: { send: { type: "query", property: "lang", value: "={{$value || undefined}}" } },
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
