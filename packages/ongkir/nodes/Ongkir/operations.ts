/**
 * @purpose Declarative operation and parameter definitions for the Kagelogic Ongkir node.
 * @rationale Every HTTP call is expressed as n8n routing data; no execute method or provider
 *   logic is needed. Optional query parameters are stripped when empty so the Gateway never
 *   receives blank filters.
 * @invariants The node calls only the configured Kagelogic base URL with GET requests;
 *   authentication is injected by the package-owned kagelogicOngkirApi credential; no parameter
 *   contains a secret or an arbitrary target host.
 */
import type {
  IExecuteSingleFunctions,
  IHttpRequestOptions,
  IN8nHttpFullResponse,
  INodeExecutionData,
  INodeProperties,
} from 'n8n-workflow';
import { splitAreasResponse, splitRatesResponse } from './mapping';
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

export async function splitAreasAction(
  this: IExecuteSingleFunctions,
  _items: INodeExecutionData[],
  response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
  const mode = String(this.getNodeParameter('outputMode', 0) ?? 'raw');
  const selectedFields = String(this.getNodeParameter('selectedFields', 0) ?? '');
  return applyOutputMode(splitAreasResponse(response.body), mode, selectedFields);
}

export async function splitRatesAction(
  this: IExecuteSingleFunctions,
  _items: INodeExecutionData[],
  response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
  const mode = String(this.getNodeParameter('outputMode', 0) ?? 'raw');
  const selectedFields = String(this.getNodeParameter('selectedFields', 0) ?? '');
  return applyOutputMode(splitRatesResponse(response.body), mode, selectedFields);
}

const areasOnly = { show: { operation: ['getAreas'] } };
const ratesOnly = { show: { operation: ['getRates'] } };

const areasRouting = {
  request: {
    method: 'GET' as const,
    url: '/areas',
    preSend: [stripEmptyQuery],
  },
  output: {
    postReceive: [splitAreasAction],
  },
};

const ratesRouting = {
  request: {
    method: 'GET' as const,
    url: '/rates',
    preSend: [stripEmptyQuery],
  },
  output: {
    postReceive: [splitRatesAction],
  },
};

export const operationProperty: INodeProperties = {
  displayName: 'Operation',
  name: 'operation',
  type: 'options',
  noDataExpression: true,
  options: [
    {
      name: 'Get Areas',
      value: 'getAreas',
      action: 'Get indonesian shipping areas',
      description: 'Search Indonesian cities, districts, subdistricts, or postal codes',
      routing: areasRouting,
    },
    {
      name: 'Get Rates',
      value: 'getRates',
      action: 'Get indonesian courier rates',
      description: 'Calculate courier shipping rates between two Indonesian area IDs',
      routing: ratesRouting,
    },
  ],
  default: 'getAreas',
};

export const areasProperties: INodeProperties[] = [
  {
    displayName: 'Search Input',
    name: 'input',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. antapani',
    description:
      'Area keyword such as a city, district, subdistrict, or postal code. Use the returned area ID as the origin or destination for Get Rates.',
    displayOptions: areasOnly,
    routing: { send: { type: 'query', property: 'input' } },
  },
];

export const ratesProperties: INodeProperties[] = [
  {
    displayName: 'Origin Area ID',
    name: 'originAreaId',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. IDNP9IDNC22IDND2064IDZ40394',
    description: 'Origin area ID from a Get Areas response',
    displayOptions: ratesOnly,
    routing: { send: { type: 'query', property: 'origin_area_id' } },
  },
  {
    displayName: 'Destination Area ID',
    name: 'destinationAreaId',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. IDNP9IDNC22IDND2013IDZ40291',
    description: 'Destination area ID from a Get Areas response',
    displayOptions: ratesOnly,
    routing: { send: { type: 'query', property: 'destination_area_id' } },
  },
  {
    displayName: 'Items',
    name: 'items',
    type: 'string',
    typeOptions: { rows: 4 },
    default: '',
    placeholder: 'e.g. [{"weight":"1000","height":"1","length":"1","width":"1"}]',
    description:
      'Optional JSON array of package items. Each item accepts weight in grams and height, length, and width in centimeters. Leave empty to quote one 1000 g item of 1 x 1 x 1 cm.',
    displayOptions: ratesOnly,
    routing: { send: { type: 'query', property: 'items', value: '={{$value || undefined}}' } },
  },
];
