export class TutorialManager {
	constructor(containerSelector) {
		this.container = document.querySelector(containerSelector);
		this.concepts = {
			heap: "A heap is a complete binary tree where each parent node is greater than or equal to its children (max-heap). Array index i has children at 2i+1 and 2i+2.",
			buildMaxHeap:
				"Build max heap by calling maxHeapify from the last non-leaf node up to the root. This ensures the heap property holds for every subtree.",
			heapSort:
				"Heap sort works by: 1) Building a max heap, 2) Repeatedly extracting the max element (root) and placing it at the end of the sorted portion.",
			maxHeapify:
				"MaxHeapify ensures the subtree rooted at index i satisfies the max-heap property by comparing the node with its children and swapping if necessary.",
			complexity:
				"Time Complexity: O(n log n) for all cases. Space Complexity: O(1) - sorts in-place. Heap sort is not stable but guarantees O(n log n) worst case.",
		};
	}

	showDescription(text) {
		if (!this.container) return;
		this.container.textContent = text;
		this.container.classList.add("updated");
		setTimeout(() => this.container.classList.remove("updated"), 300);
	}

	showConcept(topic) {
		const text = this.concepts[topic] || "";
		this.showDescription(text);
	}

	update(frame) {
		if (!frame || !frame.description) return;
		this.showDescription(frame.description);
	}
}
