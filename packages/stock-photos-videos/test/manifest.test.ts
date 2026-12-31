import { describe, expect, it } from 'vitest';
import manifest from '../nodes/StockPhotosVideos/manifest.json';

describe('Kagelogic Stock Photos & Videos manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(3);
    expect(manifest.operations).toHaveLength(3);
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(3);
  });
});
