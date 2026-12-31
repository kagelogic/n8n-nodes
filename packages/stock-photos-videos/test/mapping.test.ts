import { describe, expect, it } from 'vitest';
import { shapeResponse, splitEnvelope } from '../nodes/StockPhotosVideos/mapping';

describe('Kagelogic Stock Photos & Videos response mapping', () => {
  it('unwraps the data envelope and splits a top-level array', () => {
    expect(splitEnvelope({ data: [{ id: '1' }, { id: '2' }], meta: { request_id: 'x' } })).toEqual([
      { id: '1' },
      { id: '2' },
    ]);
  });

  it('splits a single named array and copies scalar context', () => {
    expect(splitEnvelope({ data: { total: 2, items: [{ id: '1' }, { id: '2' }] }, meta: {} })).toEqual([
      { total: 2, id: '1' },
      { total: 2, id: '2' },
    ]);
  });

  it('keeps an object without a single array as one item', () => {
    expect(splitEnvelope({ data: { id: '1', nested: { value: true } } })).toEqual([{ id: '1', nested: { value: true } }]);
  });

  it('returns no items for null or malformed payloads', () => {
    expect(splitEnvelope({ data: null })).toEqual([]);
    expect(splitEnvelope({ data: 'text' })).toEqual([{ value: 'text' }]);
    expect(splitEnvelope(undefined)).toEqual([]);
  });

  it('supports simplified and selected output modes', () => {
    const body = { data: { a: 1, b: 2, c: { nested: true }, d: 'text' } };
    expect(shapeResponse(body, 'simplified', '')).toEqual([{ a: 1, b: 2, d: 'text' }]);
    expect(shapeResponse(body, 'selected', 'a,c')).toEqual([{ a: 1, c: { nested: true } }]);
  });

  it('leaves raw mode untouched', () => {
    expect(shapeResponse({ data: { a: 1 } }, 'raw', '')).toEqual([{ a: 1 }]);
  });
});
