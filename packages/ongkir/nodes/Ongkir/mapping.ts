/**
 * @purpose Map Kagelogic Ongkir API envelopes into n8n items.
 * @rationale Keeps response-shape handling in one tested function instead of duplicating
 *   postReceive logic in each operation or adding a programmatic execute method.
 * @invariants Area results emit one item per area; rate results emit one item per pricing
 *   option with origin, destination, stops, and success context copied onto each item;
 *   malformed data yields an empty result rather than a crash.
 */
import type { INodeExecutionData } from 'n8n-workflow';

type JsonObject = INodeExecutionData['json'];

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return undefined;
  }
  return value as Record<string, unknown>;
}

function asItems(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is Record<string, unknown> => asRecord(entry) !== undefined)
    : [];
}

function unwrapPayload(body: unknown): Record<string, unknown> {
  const envelope = asRecord(body);
  return asRecord(envelope?.data) ?? envelope ?? {};
}

export function splitAreasResponse(body: unknown): INodeExecutionData[] {
  const payload = unwrapPayload(body);
  return asItems(payload.areas).map((area) => ({ json: { ...area } as JsonObject }));
}

export function splitRatesResponse(body: unknown): INodeExecutionData[] {
  const payload = unwrapPayload(body);
  const pricing = asItems(payload.pricing);
  if (pricing.length === 0) {
    return [];
  }

  const context: Record<string, unknown> = {};
  for (const key of ['success', 'object', 'message', 'code', 'origin', 'stops', 'destination']) {
    if (payload[key] !== undefined) {
      context[key] = payload[key];
    }
  }

  return pricing.map((option) => ({ json: { ...context, ...option } as JsonObject }));
}
