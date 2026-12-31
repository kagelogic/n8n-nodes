import { describe, expect, it } from 'vitest';
import manifest from '../nodes/IceHockey/manifest.json';

describe('Kagelogic Ice Hockey manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(38);
    expect(manifest.operations).toHaveLength(38);
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(38);
  });
});
