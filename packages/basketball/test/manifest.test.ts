import { describe, expect, it } from 'vitest';
import manifest from '../nodes/Basketball/manifest.json';

describe('Kagelogic Basketball manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(39);
    expect(manifest.operations).toHaveLength(39);
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(39);
  });
});
