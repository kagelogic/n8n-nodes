import { describe, expect, it } from 'vitest';
import { applyOutputMode } from '../nodes/AppReviews/output';

const items = [
  {
    json: {
      a: 1,
      b: 'x',
      c: { nested: true },
      d: [1, 2],
      e: 2,
      f: 3,
      g: 4,
      h: 5,
      i: 6,
      j: 7,
      k: 8,
      l: 9,
    },
  },
];

describe('App Reviews output modes', () => {
  it('returns raw JSON unchanged', () => {
    expect(applyOutputMode(items, 'raw', '')).toEqual(items);
  });

  it('filters selected top-level fields', () => {
    expect(applyOutputMode(items, 'selected', 'a,c')).toEqual([
      { json: { a: 1, c: { nested: true } } },
    ]);
  });

  it('keeps up to ten scalar fields in simplified mode', () => {
    expect(applyOutputMode(items, 'simplified', '')).toEqual([
      { json: { a: 1, b: 'x', e: 2, f: 3, g: 4, h: 5, i: 6, j: 7, k: 8, l: 9 } },
    ]);
  });
});
