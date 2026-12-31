import { describe, expect, it } from 'vitest';
import manifest from '../nodes/TextToSpeech/manifest.json';

describe('Kagelogic Text to Speech manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(4);
    expect(manifest.operations).toHaveLength(4);
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(4);
  });
});
