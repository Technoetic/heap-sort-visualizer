import { describe, it, expect, beforeEach } from 'vitest';
import { Heap } from '../src/js/Heap.js';

describe('Heap', () => {
  let heap;

  beforeEach(() => {
    heap = new Heap([9, 4, 3, 8, 10, 2, 5, 6]);
  });

  describe('constructor', () => {
    it('should initialize with given array', () => {
      expect(heap.originalArray).toEqual([9, 4, 3, 8, 10, 2, 5, 6]);
      expect(heap.array).toEqual([9, 4, 3, 8, 10, 2, 5, 6]);
    });

    it('should use default array when none provided', () => {
      const defaultHeap = new Heap();
      expect(defaultHeap.array.length).toBeGreaterThan(0);
    });
  });

  describe('helper methods', () => {
    it('parent should return correct parent index', () => {
      expect(heap.parent(1)).toBe(0);
      expect(heap.parent(2)).toBe(0);
      expect(heap.parent(3)).toBe(1);
      expect(heap.parent(4)).toBe(1);
    });

    it('left should return correct left child index', () => {
      expect(heap.left(0)).toBe(1);
      expect(heap.left(1)).toBe(3);
      expect(heap.left(2)).toBe(5);
    });

    it('right should return correct right child index', () => {
      expect(heap.right(0)).toBe(2);
      expect(heap.right(1)).toBe(4);
      expect(heap.right(2)).toBe(6);
    });
  });

  describe('heapSort', () => {
    it('should sort array in ascending order', () => {
      const trace = heap.heapSort();
      const lastFrame = trace[trace.length - 1];
      expect(lastFrame.array).toEqual([2, 3, 4, 5, 6, 8, 9, 10]);
    });

    it('should generate trace frames', () => {
      const trace = heap.heapSort();
      expect(trace.length).toBeGreaterThan(0);
    });

    it('should handle already sorted array', () => {
      const sorted = new Heap([1, 2, 3, 4, 5]);
      const trace = sorted.heapSort();
      const lastFrame = trace[trace.length - 1];
      expect(lastFrame.array).toEqual([1, 2, 3, 4, 5]);
    });

    it('should handle reverse sorted array', () => {
      const reversed = new Heap([5, 4, 3, 2, 1]);
      const trace = reversed.heapSort();
      const lastFrame = trace[trace.length - 1];
      expect(lastFrame.array).toEqual([1, 2, 3, 4, 5]);
    });

    it('should handle array with duplicates', () => {
      const dupes = new Heap([3, 1, 3, 2, 1]);
      const trace = dupes.heapSort();
      const lastFrame = trace[trace.length - 1];
      expect(lastFrame.array).toEqual([1, 1, 2, 3, 3]);
    });

    it('should handle single element array', () => {
      const single = new Heap([42]);
      const trace = single.heapSort();
      const lastFrame = trace[trace.length - 1];
      expect(lastFrame.array).toEqual([42]);
    });
  });

  describe('trace frame structure', () => {
    it('should have required fields in each frame', () => {
      const trace = heap.heapSort();
      trace.forEach(frame => {
        expect(frame).toHaveProperty('array');
        expect(frame).toHaveProperty('comparing');
        expect(frame).toHaveProperty('swapping');
        expect(frame).toHaveProperty('sorted');
        expect(frame).toHaveProperty('description');
        expect(frame).toHaveProperty('heapBoundary');
      });
    });

    it('should track comparisons and swaps', () => {
      const trace = heap.heapSort();
      const lastFrame = trace[trace.length - 1];
      expect(lastFrame.comparisons).toBeGreaterThan(0);
      expect(lastFrame.swaps).toBeGreaterThan(0);
    });
  });

  describe('reset', () => {
    it('should reset to original array', () => {
      heap.heapSort();
      heap.reset();
      expect(heap.array).toEqual([9, 4, 3, 8, 10, 2, 5, 6]);
      expect(heap.trace).toEqual([]);
    });

    it('should accept new array on reset', () => {
      heap.reset([1, 2, 3]);
      expect(heap.array).toEqual([1, 2, 3]);
    });
  });
});
