export class CodePanel {
	constructor(containerSelector, functionSelectSelector) {
		this.container = document.querySelector(containerSelector);
		this.functionSelect = document.querySelector(functionSelectSelector);
		this.currentFunction = "heapSort";
		this.currentLine = -1;

		this.codes = {
			heapSort: [
				"function heapSort(array) {",
				"  buildMaxHeap(array);",
				"  let heapSize = array.length;",
				"  for (let i = n-1; i > 0; i--) {",
				"    // Move max to sorted position",
				"    swap(array, 0, i);",
				"    heapSize--;",
				"    maxHeapify(array, 0, heapSize);",
				"  }",
				"}",
			],
			buildMaxHeap: [
				"function buildMaxHeap(array) {",
				"  let n = array.length;",
				"  let start = Math.floor(n/2) - 1;",
				"  for (let i = start; i >= 0; i--) {",
				"    maxHeapify(array, i, n);",
				"  }",
				"}",
			],
			maxHeapify: [
				"function maxHeapify(arr, i, size) {",
				"  let largest = i;",
				"  let left = 2*i + 1;",
				"  let right = 2*i + 2;",
				"  if (left < size && arr[left] > arr[largest])",
				"    largest = left;",
				"  if (right < size && arr[right] > arr[largest])",
				"    largest = right;",
				"  if (largest !== i) {",
				"    swap(arr, i, largest);",
				"    maxHeapify(arr, largest, size);",
				"  }",
				"}",
			],
		};

		if (this.functionSelect) {
			this.functionSelect.addEventListener("change", (e) => {
				this.displayFunction(e.target.value);
			});
		}

		this.displayFunction(this.currentFunction);
	}

	displayFunction(functionName) {
		this.currentFunction = functionName;
		const lines = this.codes[functionName] || [];
		if (!this.container) return;

		this.container.innerHTML = "";
		lines.forEach((line, i) => {
			const div = document.createElement("div");
			div.className = "code-line";
			div.dataset.line = i;

			const lineNum = document.createElement("span");
			lineNum.className = "code-line-number";
			lineNum.textContent = (i + 1).toString().padStart(2, " ");

			const code = document.createElement("span");
			code.className = "code-line-content";
			code.textContent = line;

			div.appendChild(lineNum);
			div.appendChild(code);
			this.container.appendChild(div);
		});
	}

	highlightLine(lineNumber) {
		if (!this.container) return;
		const lines = this.container.querySelectorAll(".code-line");
		lines.forEach((el) => el.classList.remove("active"));

		if (lineNumber >= 0) {
			const target = this.container.querySelector(
				'[data-line="' + lineNumber + '"]',
			);
			if (target) {
				target.classList.add("active");
				if (target.scrollIntoView)
					target.scrollIntoView({ behavior: "smooth", block: "nearest" });
			}
		}
		this.currentLine = lineNumber;
	}

	update(codeInfo) {
		if (!codeInfo) return;
		if (codeInfo.fn && codeInfo.fn !== this.currentFunction) {
			this.displayFunction(codeInfo.fn);
			if (this.functionSelect) {
				this.functionSelect.value = codeInfo.fn;
			}
		}
		if (typeof codeInfo.line === "number") {
			this.highlightLine(codeInfo.line);
		}
	}
}
