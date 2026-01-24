import { describe, it, expect } from 'vitest';
import { merge3, mergeAccending } from '../../src/main.js';

describe('merge3', () => {
  it('should merge three collections when collection1 (descending) exhausts first', () => {
    const collection1 = [10, 5, 2]; // descending: max to min
    const collection2 = [0, 1, 3]; // ascending: min to max
    const collection3 = [3, 4, 5]; // ascending: min to max

    const result = merge3(collection1, collection2, collection3);

    expect(result).toEqual([0, 1, 2, 3, 3, 4, 5, 5, 10]);
  });

  it('should merge three collections when collection2 and collection3 (ascending) exhaust first', () => {
    const collection1 = [10, 5, 2]; // descending: max to min
    const collection2 = [0, 3]; // ascending: min to max
    const collection3 = [8]; // ascending: min to max

    const result = merge3(collection1, collection2, collection3);

    expect(result).toEqual([0, 2, 3, 5, 8, 10]);
  });

  it('should handle larger collections with multiple duplicates', () => {
    const collection1 = [10, 7, 5, 4, 2, 1]; // descending: max to min
    const collection2 = [0, 3]; // ascending: min to max
    const collection3 = [3, 8]; // ascending: min to max

    const result = merge3(collection1, collection2, collection3);

    expect(result).toEqual([0, 1, 2, 3, 3, 4, 5, 7, 8, 10]);
  });

  it('should handle empty collections', () => {
    expect(merge3([], [1, 2], [3, 4])).toEqual([1, 2, 3, 4]);
    expect(merge3([5, 3, 1], [], [])).toEqual([1, 3, 5]);
    expect(merge3([], [], [])).toEqual([]);
  });

  it('should handle single element collections', () => {
    const collection1 = [5]; // descending (single element)
    const collection2 = [1]; // ascending (single element)
    const collection3 = [3]; // ascending (single element)

    const result = merge3(collection1, collection2, collection3);

    expect(result).toEqual([1, 3, 5]);
  });

  it('should handle collections with all duplicate values', () => {
    const collection1 = [5, 5, 5]; // descending with duplicates
    const collection2 = [5, 5]; // ascending with duplicates
    const collection3 = [5]; // ascending with duplicates

    const result = merge3(collection1, collection2, collection3);

    expect(result).toEqual([5, 5, 5, 5, 5, 5]);
  });
});

describe('mergeAccending', () => {
  it('should merge two ascending arrays with duplicates across arrays', () => {
    const collection1 = [0, 1, 3]; // ascending
    const collection2 = [3, 4, 5]; // ascending

    const result = mergeAccending(collection1, collection2);

    expect(result).toEqual([0, 1, 3, 3, 4, 5]);
  });

  it('should merge two ascending arrays when first array is shorter', () => {
    const collection1 = [0, 1, 3]; // ascending (shorter)
    const collection2 = [1, 2, 3, 4, 5]; // ascending (longer)

    const result = mergeAccending(collection1, collection2);

    expect(result).toEqual([0, 1, 1, 2, 3, 3, 4, 5]);
  });

  it('should merge two ascending arrays when second array is shorter', () => {
    const collection1 = [0, 1, 3, 4, 5]; // ascending (longer)
    const collection2 = [1, 2, 3]; // ascending (shorter)

    const result = mergeAccending(collection1, collection2);

    expect(result).toEqual([0, 1, 1, 2, 3, 3, 4, 5]);
  });

  it('should handle single element array with multi-element array', () => {
    const collection1 = [0]; // single element
    const collection2 = [1, 2, 3]; // multiple elements

    const result = mergeAccending(collection1, collection2);

    expect(result).toEqual([0, 1, 2, 3]);
  });

  it('should handle empty first array', () => {
    const collection1 = []; // empty
    const collection2 = [1, 2, 3]; // non-empty

    const result = mergeAccending(collection1, collection2);

    expect(result).toEqual([1, 2, 3]);
  });

  it('should handle empty second array', () => {
    const collection1 = [1, 2, 3]; // non-empty
    const collection2 = []; // empty

    const result = mergeAccending(collection1, collection2);

    expect(result).toEqual([1, 2, 3]);
  });

  it('should handle both arrays empty', () => {
    const collection1 = []; // empty
    const collection2 = []; // empty

    const result = mergeAccending(collection1, collection2);

    expect(result).toEqual([]);
  });

  it('should handle arrays with all identical values', () => {
    const collection1 = [5, 5, 5]; // all same
    const collection2 = [5, 5]; // all same

    const result = mergeAccending(collection1, collection2);

    expect(result).toEqual([5, 5, 5, 5, 5]);
  });
});
