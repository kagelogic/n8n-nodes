import { describe, expect, it } from 'vitest';
import { splitReviewsResponse } from '../nodes/AppReviews/mapping';

const appStoreReview = {
  id: '123',
  userName: 'Ada',
  userUrl: 'https://example.com/ada',
  version: '1.0',
  score: 5,
  title: 'Great',
  text: 'Works well',
  url: 'https://example.com/review',
  updated: '2026-01-01T00:00:00Z',
};

describe('splitReviewsResponse', () => {
  it('unwraps the Gateway envelope and emits one item per review', () => {
    const items = splitReviewsResponse({
      data: { reviews: [appStoreReview, { ...appStoreReview, id: '456' }] },
      meta: { request_id: 'req-1' },
    });

    expect(items).toHaveLength(2);
    expect(items[0]?.json).toMatchObject({ id: '123', score: 5 });
    expect(items[1]?.json).toMatchObject({ id: '456' });
    expect(items[0]?.json).not.toHaveProperty('meta');
  });

  it('returns no items for an empty or missing review list', () => {
    expect(splitReviewsResponse({ data: { reviews: [] } })).toEqual([]);
    expect(splitReviewsResponse({ data: {} })).toEqual([]);
    expect(splitReviewsResponse({})).toEqual([]);
    expect(splitReviewsResponse(null)).toEqual([]);
  });

  it('copies the Play pagination token onto every emitted review', () => {
    const items = splitReviewsResponse({
      data: {
        reviews: [{ id: 'a' }, { id: 'b' }],
        nextPaginationToken: 'next-page-token',
      },
    });

    expect(items).toHaveLength(2);
    expect(items.map((item) => item.json.nextPaginationToken)).toEqual([
      'next-page-token',
      'next-page-token',
    ]);
  });

  it('accepts a payload without the Gateway envelope', () => {
    expect(splitReviewsResponse({ reviews: [appStoreReview] })).toHaveLength(1);
  });

  it('ignores non-object review entries and empty tokens', () => {
    const items = splitReviewsResponse({
      data: { reviews: [null, 'bad', 3, appStoreReview], nextPaginationToken: '' },
    });

    expect(items).toHaveLength(1);
    expect(items[0]?.json).toMatchObject({ id: '123' });
    expect(items[0]?.json).not.toHaveProperty('nextPaginationToken');
  });
});
