import { describe, it, expect, beforeEach } from 'vitest';
import { CodePanel } from '../src/js/CodePanel.js';

describe('CodePanel', () => {
  let codePanel;
  let container;
  let functionSelect;

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="code-container"></div>
      <select id="function-select">
        <option value="heapSort">heapSort</option>
        <option value="buildMaxHeap">buildMaxHeap</option>
        <option value="maxHeapify">maxHeapify</option>
      </select>
    `;
    container = document.getElementById('code-container');
    functionSelect = document.getElementById('function-select');
    codePanel = new CodePanel('#code-container', '#function-select');
  });

  describe('initialization', () => {
    it('should set default function to heapSort', () => {
      expect(codePanel.currentFunction).toBe('heapSort');
    });

    it('should initialize currentLine to -1', () => {
      expect(codePanel.currentLine).toBe(-1);
    });

    it('should have codes object with heapSort', () => {
      expect(codePanel.codes.heapSort).toBeDefined();
      expect(Array.isArray(codePanel.codes.heapSort)).toBe(true);
    });

    it('should have codes object with buildMaxHeap', () => {
      expect(codePanel.codes.buildMaxHeap).toBeDefined();
    });

    it('should have codes object with maxHeapify', () => {
      expect(codePanel.codes.maxHeapify).toBeDefined();
    });

    it('should display heapSort code on initialization', () => {
      const codeLines = container.querySelectorAll('.code-line');
      expect(codeLines.length).toBeGreaterThan(0);
    });
  });

  describe('displayFunction', () => {
    it('should display specified function code', () => {
      codePanel.displayFunction('buildMaxHeap');

      const codeLines = container.querySelectorAll('.code-line');
      expect(codeLines.length).toBe(7);
    });

    it('should set currentFunction', () => {
      codePanel.displayFunction('maxHeapify');

      expect(codePanel.currentFunction).toBe('maxHeapify');
    });

    it('should render line numbers', () => {
      const lineNumbers = container.querySelectorAll('.line-number');
      expect(lineNumbers.length).toBeGreaterThan(0);
      expect(lineNumbers[0].textContent.trim()).toBe('1');
    });

    it('should render line content', () => {
      const lineContent = container.querySelectorAll('.line-content');
      expect(lineContent.length).toBeGreaterThan(0);
      expect(lineContent[0].textContent).toBe('function heapSort(array) {');
    });

    it('should set data-line attribute on code lines', () => {
      const firstLine = container.querySelector('.code-line');
      expect(firstLine.getAttribute('data-line')).toBe('0');
    });

    it('should clear previous content', () => {
      codePanel.displayFunction('heapSort');
      const heapSortLineCount = container.querySelectorAll('.code-line').length;

      codePanel.displayFunction('buildMaxHeap');
      const buildMaxHeapLineCount = container.querySelectorAll('.code-line').length;

      expect(heapSortLineCount).not.toBe(buildMaxHeapLineCount);
    });

    it('should handle unknown function gracefully', () => {
      codePanel.displayFunction('unknownFunction');

      const codeLines = container.querySelectorAll('.code-line');
      expect(codeLines.length).toBe(0);
    });
  });

  describe('highlightLine', () => {
    it('should add active class to highlighted line', () => {
      codePanel.highlightLine(0);

      const activeLine = container.querySelector('[data-line="0"]');
      expect(activeLine.classList.contains('active')).toBe(true);
    });

    it('should remove active class from other lines', () => {
      codePanel.highlightLine(0);
      codePanel.highlightLine(1);

      const line0 = container.querySelector('[data-line="0"]');
      const line1 = container.querySelector('[data-line="1"]');

      expect(line0.classList.contains('active')).toBe(false);
      expect(line1.classList.contains('active')).toBe(true);
    });

    it('should set currentLine', () => {
      codePanel.highlightLine(3);

      expect(codePanel.currentLine).toBe(3);
    });

    it('should handle negative line numbers', () => {
      codePanel.highlightLine(-1);

      const activeLines = container.querySelectorAll('.active');
      expect(activeLines.length).toBe(0);
      expect(codePanel.currentLine).toBe(-1);
    });

    it('should handle out of range line numbers', () => {
      codePanel.highlightLine(999);

      const activeLines = container.querySelectorAll('.active');
      expect(activeLines.length).toBe(0);
    });
  });

  describe('update', () => {
    it('should switch function if codeInfo.fn provided', () => {
      const codeInfo = { fn: 'buildMaxHeap', line: 0 };

      codePanel.update(codeInfo);

      expect(codePanel.currentFunction).toBe('buildMaxHeap');
    });

    it('should update select element when function changes', () => {
      const codeInfo = { fn: 'maxHeapify', line: 0 };

      codePanel.update(codeInfo);

      expect(functionSelect.value).toBe('maxHeapify');
    });

    it('should highlight line if codeInfo.line provided', () => {
      const codeInfo = { fn: 'heapSort', line: 2 };

      codePanel.update(codeInfo);

      const activeLine = container.querySelector('[data-line="2"]');
      expect(activeLine.classList.contains('active')).toBe(true);
    });

    it('should handle function change with line highlight', () => {
      const codeInfo = { fn: 'buildMaxHeap', line: 3 };

      codePanel.update(codeInfo);

      expect(codePanel.currentFunction).toBe('buildMaxHeap');
      const activeLine = container.querySelector('[data-line="3"]');
      expect(activeLine.classList.contains('active')).toBe(true);
    });

    it('should handle null codeInfo gracefully', () => {
      codePanel.update(null);

      expect(codePanel.currentFunction).toBe('heapSort');
    });

    it('should handle codeInfo without fn property', () => {
      const codeInfo = { line: 1 };

      codePanel.update(codeInfo);

      expect(codePanel.currentFunction).toBe('heapSort');
      const activeLine = container.querySelector('[data-line="1"]');
      expect(activeLine.classList.contains('active')).toBe(true);
    });
  });

  describe('function select event', () => {
    it('should display function when select changes', () => {
      functionSelect.value = 'buildMaxHeap';
      functionSelect.dispatchEvent(new Event('change'));

      expect(codePanel.currentFunction).toBe('buildMaxHeap');
      const codeLines = container.querySelectorAll('.code-line');
      expect(codeLines[0].textContent).toContain('buildMaxHeap');
    });
  });
});
