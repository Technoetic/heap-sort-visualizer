import { describe, it, expect, beforeEach } from 'vitest';
import { Visualizer } from '../src/js/Visualizer.js';
import { COLORS } from '../src/utils/constants.js';

describe('Visualizer', () => {
  let visualizer;
  let treeContainer;
  let arrayContainer;

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="tree-container" style="width: 500px; height: 350px;"></div>
      <div id="array-container" style="display: flex; gap: 10px; height: 200px;"></div>
    `;
    treeContainer = document.getElementById('tree-container');
    arrayContainer = document.getElementById('array-container');
    visualizer = new Visualizer('#tree-container', '#array-container');
  });

  describe('getNodeColor', () => {
    it('should return SORTED color when index is in sorted array', () => {
      const color = visualizer.getNodeColor(0, [], [], [0, 1]);
      expect(color).toBe(COLORS.SORTED);
    });

    it('should return SWAPPING color when index is in swapping array', () => {
      const color = visualizer.getNodeColor(2, [], [2, 3], []);
      expect(color).toBe(COLORS.SWAPPING);
    });

    it('should return COMPARING color when index is in comparing array', () => {
      const color = visualizer.getNodeColor(1, [1, 2], [], []);
      expect(color).toBe(COLORS.COMPARING);
    });

    it('should return DEFAULT color when index is not in any state', () => {
      const color = visualizer.getNodeColor(0, [], [], []);
      expect(color).toBe(COLORS.DEFAULT);
    });
  });

  describe('renderTree', () => {
    it('should render SVG tree structure', () => {
      const frame = {
        array: [9, 4, 3, 8, 10],
        comparing: [],
        swapping: [],
        sorted: [],
      };

      visualizer.renderTree(frame);

      const svg = treeContainer.querySelector('svg');
      expect(svg).toBeTruthy();
    });

    it('should render correct number of nodes', () => {
      const frame = {
        array: [9, 4, 3, 8, 10],
        comparing: [],
        swapping: [],
        sorted: [],
      };

      visualizer.renderTree(frame);

      const circles = treeContainer.querySelectorAll('circle');
      expect(circles.length).toBe(5);
    });

    it('should apply color to comparing nodes', () => {
      const frame = {
        array: [9, 4, 3],
        comparing: [0, 1],
        swapping: [],
        sorted: [],
      };

      visualizer.renderTree(frame);

      const circles = treeContainer.querySelectorAll('circle');
      expect(circles[0].getAttribute('fill')).toBe(COLORS.COMPARING);
    });

    it('should apply color to swapping nodes', () => {
      const frame = {
        array: [9, 4, 3],
        comparing: [],
        swapping: [0, 2],
        sorted: [],
      };

      visualizer.renderTree(frame);

      const circles = treeContainer.querySelectorAll('circle');
      expect(circles[0].getAttribute('fill')).toBe(COLORS.SWAPPING);
    });

    it('should apply color to sorted nodes', () => {
      const frame = {
        array: [9, 4, 3],
        comparing: [],
        swapping: [],
        sorted: [2],
      };

      visualizer.renderTree(frame);

      const circles = treeContainer.querySelectorAll('circle');
      expect(circles[2].getAttribute('fill')).toBe(COLORS.SORTED);
    });

    it('should render node values as text', () => {
      const frame = {
        array: [9, 4, 3],
        comparing: [],
        swapping: [],
        sorted: [],
      };

      visualizer.renderTree(frame);

      const texts = treeContainer.querySelectorAll('text');
      const values = Array.from(texts).filter(t => !t.textContent.startsWith('[')).slice(0, 3).map(t => t.textContent);
      expect(values).toEqual(['9', '4', '3']);
    });
  });

  describe('renderArray', () => {
    it('should render array bars', () => {
      const frame = {
        array: [9, 4, 3],
        comparing: [],
        swapping: [],
        sorted: [],
      };

      visualizer.renderArray(frame);

      const bars = arrayContainer.querySelectorAll('.array-bar');
      expect(bars.length).toBe(3);
    });

    it('should set bar height based on value ratio', () => {
      const frame = {
        array: [10, 5],
        comparing: [],
        swapping: [],
        sorted: [],
      };

      visualizer.renderArray(frame);

      const bars = arrayContainer.querySelectorAll('.array-bar');
      expect(bars[0].style.height).toBe('100%');
      expect(bars[1].style.height).toBe('50%');
    });

    it('should apply colors to array bars', () => {
      const frame = {
        array: [9, 4, 3],
        comparing: [0],
        swapping: [1],
        sorted: [2],
      };

      visualizer.renderArray(frame);

      const bars = arrayContainer.querySelectorAll('.array-bar');
      expect(bars[0].style.backgroundColor).toBe('rgb(59, 130, 246)');
      expect(bars[1].style.backgroundColor).toBe('rgb(245, 158, 11)');
      expect(bars[2].style.backgroundColor).toBe('rgb(16, 185, 129)');
    });

    it('should display value labels on bars', () => {
      const frame = {
        array: [9, 4, 3],
        comparing: [],
        swapping: [],
        sorted: [],
      };

      visualizer.renderArray(frame);

      const labels = arrayContainer.querySelectorAll('.bar-label');
      expect(labels[0].textContent).toBe('9');
      expect(labels[1].textContent).toBe('4');
      expect(labels[2].textContent).toBe('3');
    });
  });

  describe('render', () => {
    it('should call both renderTree and renderArray', () => {
      const frame = {
        array: [9, 4, 3],
        comparing: [],
        swapping: [],
        sorted: [],
      };

      visualizer.render(frame);

      const svg = treeContainer.querySelector('svg');
      const bars = arrayContainer.querySelectorAll('.array-bar');

      expect(svg).toBeTruthy();
      expect(bars.length).toBe(3);
    });
  });
});
