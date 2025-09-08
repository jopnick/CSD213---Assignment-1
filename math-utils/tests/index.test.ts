import { describe, test, expect } from '@jest/globals';
import { sum, max, min, average, median } from '../src';

describe('math-utils', () => {
  test('sum of an empty array is 0', () => {
    expect(sum([])).toBe(0);
  });

  test('sum of numbers', () => {
    expect(sum([1, 2, 3])).toBe(6);
  });

  test('max of array', () => {
    expect(max([5, 1, 9, 3])).toBe(9);
    expect(() => max([])).toThrow('max requires at least one element');
  });

  test('min of array', () => {
    expect(min([5, 1, 9, 3])).toBe(1);
    expect(() => min([])).toThrow('min requires at least one element');
  });

  test('average of array', () => {
    expect(average([2, 4, 6])).toBeCloseTo(4);
    expect(average([])).toBeNaN();
  });

  test('median of odd length', () => {
    expect(median([3, 1, 4])).toBe(3);
  });

  test('median of even length', () => {
    expect(median([4, 2, 9, 1])).toBeCloseTo(3); // (2+4)/2
  });

  test('median of single element', () => {
    expect(median([7])).toBe(7);
  });

  test('median throws on empty array', () => {
    expect(() => median([])).toThrow('median requires at least one element');
  });
});