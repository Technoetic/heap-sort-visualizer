import { ARRAY_CONFIG } from "../utils/constants.js";

export class Heap {
	constructor(array = [...ARRAY_CONFIG.DEFAULT_ARRAY]) {
		this.originalArray = [...array];
		this.array = [...array];
		this.trace = [];
		this.comparisons = 0;
		this.swaps = 0;
	}

	parent(i) {
		return Math.floor((i - 1) / 2);
	}
	left(i) {
		return 2 * i + 1;
	}
	right(i) {
		return 2 * i + 2;
	}

	swap(i, j) {
		[this.array[i], this.array[j]] = [this.array[j], this.array[i]];
		this.swaps++;
	}

	recordFrame(
		description,
		comparing = [],
		swapping = [],
		sorted = [],
		heapBoundary = this.array.length,
		codeInfo = null,
	) {
		this.trace.push({
			array: [...this.array],
			comparing,
			swapping,
			sorted: [...sorted],
			heapBoundary,
			description,
			comparisons: this.comparisons,
			swaps: this.swaps,
			codeInfo,
		});
	}

	maxHeapify(i, heapSize, sorted = []) {
		const l = this.left(i);
		const r = this.right(i);
		let largest = i;

		this.comparisons++;
		this.recordFrame(
			`[${i}]번 노드(값: ${this.array[i]})를 자식들과 비교합니다. 부모는 항상 자식보다 커야 합니다.`,
			[i, l < heapSize ? l : -1, r < heapSize ? r : -1].filter((x) => x >= 0),
			[],
			sorted,
			heapSize,
			{ fn: "maxHeapify", line: 3 },
		);

		if (l < heapSize && this.array[l] > this.array[largest]) {
			largest = l;
		}
		if (r < heapSize && this.array[r] > this.array[largest]) {
			largest = r;
		}

		if (largest !== i) {
			this.recordFrame(
				`부모(${this.array[i]})가 자식(${this.array[largest]})보다 작으므로 자리를 바꿉니다.`,
				[],
				[i, largest],
				sorted,
				heapSize,
				{ fn: "maxHeapify", line: 8 },
			);
			this.swap(i, largest);
			this.recordFrame(
				`교환 완료! 바뀐 자식 쪽으로 내려가서 다시 확인합니다.`,
				[],
				[],
				sorted,
				heapSize,
				{ fn: "maxHeapify", line: 9 },
			);
			this.maxHeapify(largest, heapSize, sorted);
		}
	}

	buildMaxHeap() {
		const n = this.array.length;
		this.recordFrame(
			"[1단계] 배열을 트리로 봤을 때, 부모가 항상 자식보다 크도록 정리합니다.",
			[],
			[],
			[],
			n,
			{ fn: "buildMaxHeap", line: 1 },
		);

		const start = Math.floor(n / 2) - 1;
		for (let i = start; i >= 0; i--) {
			this.recordFrame(
				`[${i}]번 노드(값: ${this.array[i]})를 확인합니다. 자식보다 작으면 자리를 바꿔야 합니다.`,
				[i],
				[],
				[],
				n,
				{ fn: "buildMaxHeap", line: 3 },
			);
			this.maxHeapify(i, n, []);
		}

		this.recordFrame(
			"트리 정리 완료! 가장 큰 값이 맨 위에 올라왔습니다. 이제 정렬을 시작합니다.",
			[],
			[],
			[],
			n,
			{ fn: "buildMaxHeap", line: 5 },
		);
	}

	heapSort() {
		this.trace = [];
		this.comparisons = 0;
		this.swaps = 0;
		this.array = [...this.originalArray];

		this.recordFrame(
			`초기 배열: [${this.array.join(", ")}]. 이 배열을 정렬합니다. 먼저 배열을 '부모가 항상 자식보다 큰 트리' 구조로 만들어야 합니다.`,
			[],
			[],
			[],
			this.array.length,
			{ fn: "heapSort", line: 1 },
		);

		this.buildMaxHeap();

		const sorted = [];
		for (let i = this.array.length - 1; i > 0; i--) {
			this.recordFrame(
				`[2단계] 루트의 최대값(${this.array[0]})을 배열 맨 뒤로 보냅니다. 이것이 정렬된 위치입니다.`,
				[],
				[0, i],
				[...sorted],
				i + 1,
				{ fn: "heapSort", line: 5 },
			);
			this.swap(0, i);
			sorted.push(i);

			this.recordFrame(
				`${this.array[i]}이(가) 제자리를 찾았습니다! 나머지 부분에서 다시 가장 큰 값을 맨 위로 올립니다.`,
				[],
				[],
				[...sorted],
				i,
				{ fn: "heapSort", line: 7 },
			);

			this.maxHeapify(0, i, sorted);
		}

		sorted.push(0);
		this.recordFrame(
			`정렬 완료! 모든 값이 올바른 위치에 놓였습니다: [${this.array.join(", ")}]`,
			[],
			[],
			[...sorted],
			0,
			{ fn: "heapSort", line: 10 },
		);

		return this.trace;
	}

	getTrace() {
		return this.trace;
	}

	reset(newArray) {
		if (newArray) {
			this.originalArray = [...newArray];
		}
		this.array = [...this.originalArray];
		this.trace = [];
		this.comparisons = 0;
		this.swaps = 0;
	}
}
