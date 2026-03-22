import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TutorialManager } from '../src/js/TutorialManager.js';

describe('TutorialManager', () => {
  let tutorialManager;
  let container;

  beforeEach(() => {
    document.body.innerHTML = '<div id="tutorial-container"></div>';
    container = document.getElementById('tutorial-container');
    tutorialManager = new TutorialManager('#tutorial-container');
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  describe('initialization', () => {
    it('should have concepts object', () => {
      expect(tutorialManager.concepts).toBeDefined();
    });

    it('should have heap concept', () => {
      expect(tutorialManager.concepts.heap).toBeDefined();
      expect(typeof tutorialManager.concepts.heap).toBe('string');
    });

    it('should have buildMaxHeap concept', () => {
      expect(tutorialManager.concepts.buildMaxHeap).toBeDefined();
    });

    it('should have heapSort concept', () => {
      expect(tutorialManager.concepts.heapSort).toBeDefined();
    });

    it('should have maxHeapify concept', () => {
      expect(tutorialManager.concepts.maxHeapify).toBeDefined();
    });

    it('should have complexity concept', () => {
      expect(tutorialManager.concepts.complexity).toBeDefined();
    });

    it('should reference correct container', () => {
      expect(tutorialManager.container).toBe(container);
    });
  });

  describe('showDescription', () => {
    it('should set container text content', () => {
      const text = 'Test description';

      tutorialManager.showDescription(text);

      expect(container.textContent).toBe(text);
    });

    it('should add updated class to container', () => {
      const text = 'Test description';

      tutorialManager.showDescription(text);

      expect(container.classList.contains('updated')).toBe(true);
    });

    it('should remove updated class after 300ms', () => {
      const text = 'Test description';

      tutorialManager.showDescription(text);
      expect(container.classList.contains('updated')).toBe(true);

      vi.advanceTimersByTime(300);

      expect(container.classList.contains('updated')).toBe(false);
    });

    it('should handle null container gracefully', () => {
      tutorialManager.container = null;

      expect(() => {
        tutorialManager.showDescription('test');
      }).not.toThrow();
    });

    it('should handle empty string', () => {
      tutorialManager.showDescription('');

      expect(container.textContent).toBe('');
    });
  });

  describe('showConcept', () => {
    it('should display heap concept text', () => {
      tutorialManager.showConcept('heap');

      expect(container.textContent).toBe(tutorialManager.concepts.heap);
    });

    it('should display buildMaxHeap concept text', () => {
      tutorialManager.showConcept('buildMaxHeap');

      expect(container.textContent).toBe(tutorialManager.concepts.buildMaxHeap);
    });

    it('should display heapSort concept text', () => {
      tutorialManager.showConcept('heapSort');

      expect(container.textContent).toBe(tutorialManager.concepts.heapSort);
    });

    it('should display maxHeapify concept text', () => {
      tutorialManager.showConcept('maxHeapify');

      expect(container.textContent).toBe(tutorialManager.concepts.maxHeapify);
    });

    it('should display complexity concept text', () => {
      tutorialManager.showConcept('complexity');

      expect(container.textContent).toBe(tutorialManager.concepts.complexity);
    });

    it('should handle unknown topic gracefully', () => {
      tutorialManager.showConcept('unknownTopic');

      expect(container.textContent).toBe('');
    });

    it('should add updated class when showing concept', () => {
      tutorialManager.showConcept('heap');

      expect(container.classList.contains('updated')).toBe(true);
    });
  });

  describe('update', () => {
    it('should display description from frame', () => {
      const frame = { description: 'Building the heap structure...' };

      tutorialManager.update(frame);

      expect(container.textContent).toBe('Building the heap structure...');
    });

    it('should handle null frame gracefully', () => {
      tutorialManager.update(null);

      expect(container.textContent).toBe('');
    });

    it('should handle frame without description', () => {
      const frame = { array: [9, 4, 3] };

      tutorialManager.update(frame);

      expect(container.textContent).toBe('');
    });

    it('should handle undefined description', () => {
      const frame = { description: undefined };

      tutorialManager.update(frame);

      expect(container.textContent).toBe('');
    });

    it('should add updated class when updating', () => {
      const frame = { description: 'Test' };

      tutorialManager.update(frame);

      expect(container.classList.contains('updated')).toBe(true);
    });

    it('should handle empty description string', () => {
      const frame = { description: '' };

      tutorialManager.update(frame);

      expect(container.textContent).toBe('');
    });
  });

  describe('concept content verification', () => {
    it('heap concept should contain binary tree information', () => {
      expect(tutorialManager.concepts.heap).toContain('binary tree');
    });

    it('buildMaxHeap concept should mention maxHeapify', () => {
      expect(tutorialManager.concepts.buildMaxHeap).toContain('maxHeapify');
    });

    it('heapSort concept should mention extraction', () => {
      expect(tutorialManager.concepts.heapSort).toContain('extract');
    });

    it('maxHeapify concept should mention heap property', () => {
      expect(tutorialManager.concepts.maxHeapify).toContain('heap property');
    });

    it('complexity concept should mention time complexity', () => {
      expect(tutorialManager.concepts.complexity).toContain('Time Complexity');
    });

    it('complexity concept should mention space complexity', () => {
      expect(tutorialManager.concepts.complexity).toContain('Space Complexity');
    });
  });
});
