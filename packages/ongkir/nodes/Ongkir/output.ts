/**
 * @purpose Shared output-mode shaping for the package's n8n items.
 * @rationale Keeps Raw, Simplified, and Selected Fields behavior consistent without changing the
 *   service-specific review mapping. It is package-local because n8n community packages cannot
 *   share runtime code across packages.
 * @invariants Only top-level JSON fields are shaped; binary data and paired-item metadata are
 *   preserved; no secret or arbitrary host is read.
 */
import type { IDataObject, INodeExecutionData, INodeProperties } from 'n8n-workflow';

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
    description:
      'Whether to return the raw response, a simplified subset, or selected top-level fields',
  },
  {
    displayName: 'Selected Fields',
    name: 'selectedFields',
    type: 'string',
    default: '',
    displayOptions: { show: { outputMode: ['selected'] } },
    description: 'Comma-separated top-level field names to return, for example name,score,rank',
  },
];

function isScalar(value: unknown): boolean {
  return (
    value === null ||
    value === undefined ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  );
}

function shapeJson(json: IDataObject, mode: string, selectedFields: string): IDataObject {
  if (mode === 'selected') {
    const fields = selectedFields
      .split(',')
      .map((field) => field.trim())
      .filter(Boolean);
    if (fields.length === 0) return json;
    const source = json as Record<string, unknown>;
    const output: Record<string, unknown> = {};
    for (const field of fields) {
      if (field in source) output[field] = source[field];
    }
    return output as IDataObject;
  }

  if (mode === 'simplified') {
    const output: Record<string, unknown> = {};
    let count = 0;
    for (const [key, value] of Object.entries(json)) {
      if (isScalar(value)) {
        output[key] = value;
        count += 1;
      }
      if (count >= 10) break;
    }
    return output as IDataObject;
  }

  return json;
}

export function applyOutputMode(
  items: INodeExecutionData[],
  mode: string,
  selectedFields: string,
): INodeExecutionData[] {
  return items.map((item) => ({ ...item, json: shapeJson(item.json, mode, selectedFields) }));
}
