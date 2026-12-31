import { describe, expect, it } from 'vitest';
import manifest from '../nodes/StockSvg/manifest.json';

describe('Kagelogic Stock SVG manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(5);
    expect(manifest.operations).toHaveLength(5);
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(5);
  });
});
