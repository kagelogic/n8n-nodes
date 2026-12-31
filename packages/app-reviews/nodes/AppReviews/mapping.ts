/**
 * @purpose Map Kagelogic App Reviews API envelopes into n8n items.
 * @rationale Keeps response-shape handling in one tested function instead of duplicating
 *   postReceive logic in each operation or adding a programmatic execute method.
 * @invariants Only review objects are emitted; the optional Play pagination token is copied
 *   onto every emitted review so the user can request the next page; malformed data yields
 *   an empty result rather than a crash.
 */
import type { INodeExecutionData } from 'n8n-workflow';

type JsonObject = INodeExecutionData['json'];

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return undefined;
  }
  return value as Record<string, unknown>;
}

export function splitReviewsResponse(body: unknown): INodeExecutionData[] {
  const envelope = asRecord(body);
  const payload = asRecord(envelope?.data) ?? envelope;
  const reviews = Array.isArray(payload?.reviews) ? payload.reviews : [];
  const nextPaginationToken =
    typeof payload?.nextPaginationToken === 'string' && payload.nextPaginationToken.length > 0
      ? payload.nextPaginationToken
      : undefined;

  return reviews
    .filter((review): review is Record<string, unknown> => asRecord(review) !== undefined)
    .map((review) => {
      const json = { ...review } as JsonObject;
      if (nextPaginationToken !== undefined) {
        json.nextPaginationToken = nextPaginationToken;
      }
      return { json };
    });
}
