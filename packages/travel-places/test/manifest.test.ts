import { describe, expect, it } from 'vitest';
import manifest from '../nodes/TravelPlaces/manifest.json';

describe('Kagelogic Travel Places manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(7);
    expect(manifest.operations).toHaveLength(7);
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(7);
  });
});
