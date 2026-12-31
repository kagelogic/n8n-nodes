import { describe, expect, it } from 'vitest';
import manifest from '../nodes/Airbnb/manifest.json';

describe('Kagelogic Airbnb Stays manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(6);
    expect(manifest.operations).toHaveLength(6);
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(6);
  });
});
