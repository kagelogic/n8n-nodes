import { describe, expect, it } from 'vitest';
import manifest from '../nodes/YouTubeTranscripts/manifest.json';

describe('Kagelogic YouTube Transcripts manifest coverage', () => {
  it('lists every operation exactly once', () => {
    expect(manifest.operationCount).toBe(2);
    expect(manifest.operations).toHaveLength(2);
    expect(new Set(manifest.operations.map((operation) => operation.operationId)).size).toBe(2);
  });
});
