/**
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
