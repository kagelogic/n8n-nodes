import { describe, expect, it } from 'vitest';
import manifest from '../nodes/Football/manifest.json';

describe('Kagelogic Football manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(48);
    expect(manifest.operations).toHaveLength(48);
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(48);
  });
});
