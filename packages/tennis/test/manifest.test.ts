import { describe, expect, it } from 'vitest';
import manifest from '../nodes/Tennis/manifest.json';

describe('Kagelogic Tennis manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(36);
    expect(manifest.operations).toHaveLength(36);
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(36);
  });
});
