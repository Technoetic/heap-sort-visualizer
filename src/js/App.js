import { Heap } from "./Heap.js";
import { Visualizer } from "./Visualizer.js";
import { CodePanel } from "./CodePanel.js";
import { TutorialManager } from "./TutorialManager.js";
import { AnimationManager } from "./AnimationManager.js";
import { ARRAY_CONFIG, SPEEDS } from "../utils/constants.js";

export class App {
	constructor(containerSelector) {
		this.container = document.querySelector(containerSelector);
		this.heap = null;
		this.visualizer = null;
		this.codePanel = null;
		this.tutorial = null;
		this.animation = null;
		this.speedIndex = 2; // default 1x
	}

	init() {
		this.heap = new Heap();
		this.visualizer = new Visualizer("#treeContainer", "#arrayContainer");
		this.codePanel = new CodePanel("#codeContent", "#functionSelect");
		this.tutorial = new TutorialManager("#description");
		this.animation = new AnimationManager();

		this.bindEvents();
		this.generateTrace();
		this.renderInitialState();
		this.updateStepDisplay();
	}

	bindEvents() {
		const playBtn = document.getElementById("playBtn");
		const pauseBtn = document.getElementById("pauseBtn");
		const stepBtn = document.getElementById("stepBtn");
		const stepBackBtn = document.getElementById("stepBackBtn");
		const resetBtn = document.getElementById("resetBtn");
		const speedSlider = document.getElementById("speedSlider");
		const randomBtn = document.getElementById("randomBtn");

		if (playBtn) playBtn.addEventListener("click", () => this.play());
		if (pauseBtn) pauseBtn.addEventListener("click", () => this.pause());
		if (stepBtn) stepBtn.addEventListener("click", () => this.stepForward());
		if (stepBackBtn)
			stepBackBtn.addEventListener("click", () => this.stepBackward());
		if (resetBtn) resetBtn.addEventListener("click", () => this.reset());
		if (randomBtn)
			randomBtn.addEventListener("click", () => this.randomArray());

		if (speedSlider) {
			speedSlider.max = SPEEDS.length - 1;
			speedSlider.value = this.speedIndex;
			this.updateSpeedDisplay();
			speedSlider.addEventListener("input", (e) => {
				this.speedIndex = parseInt(e.target.value);
				this.animation.setSpeed(SPEEDS[this.speedIndex]);
				this.updateSpeedDisplay();
			});
		}
	}

	generateTrace() {
		this.heap.heapSort();
		this.animation.setFrames(this.heap.getTrace());
	}

	renderInitialState() {
		const trace = this.heap.getTrace();
		if (trace.length > 0) {
			this.visualizer.render(trace[0]);
			this.updateStats(trace[0]);
			this.updateStepDisplay();
			this.updateButtonStates();
		}
	}

	renderFrame(frame, index) {
		this.visualizer.render(frame);
		this.codePanel.update(frame.codeInfo);
		this.tutorial.update(frame);
		this.updateStats(frame);
		this.updateStepDisplay();
		this.updateButtonStates();
	}

	play() {
		const speed = SPEEDS[this.speedIndex];
		this.animation.play(
			(frame, index) => this.renderFrame(frame, index),
			() => this.onComplete(),
			speed,
		);
		this.updateButtonStates();
	}

	pause() {
		this.animation.pause();
		this.updateButtonStates();
	}

	stepForward() {
		this.animation.stepForward((frame, index) =>
			this.renderFrame(frame, index),
		);
		this.updateButtonStates();
	}

	stepBackward() {
		this.animation.stepBackward((frame, index) =>
			this.renderFrame(frame, index),
		);
		this.updateButtonStates();
	}

	reset() {
		this.animation.reset();
		this.renderInitialState();
		this.updateButtonStates();
	}

	randomArray() {
		this.pause();
		const size = ARRAY_CONFIG.DEFAULT_ARRAY.length;
		const arr = Array.from(
			{ length: size },
			() => Math.floor(Math.random() * 99) + 1,
		);
		this.heap.reset(arr);
		this.generateTrace();
		this.animation.reset();
		this.renderInitialState();
		this.updateButtonStates();
	}

	onComplete() {
		this.updateButtonStates();
	}

	updateStats(frame) {
		const comparisons = document.getElementById("comparisons");
		const swapsEl = document.getElementById("swaps");
		if (comparisons) comparisons.textContent = frame.comparisons || 0;
		if (swapsEl) swapsEl.textContent = frame.swaps || 0;
	}

	updateStepDisplay() {
		const stepDisplay = document.getElementById("stepDisplay");
		if (stepDisplay) {
			const current = this.animation.getCurrentFrame();
			const total = this.animation.getTotalFrames();
			stepDisplay.textContent = current + " / " + total;
		}
	}

	updateSpeedDisplay() {
		const speedDisplay = document.getElementById("speedDisplay");
		if (speedDisplay) {
			speedDisplay.textContent = SPEEDS[this.speedIndex] + "x";
		}
	}

	updateButtonStates() {
		const playBtn = document.getElementById("playBtn");
		const pauseBtn = document.getElementById("pauseBtn");
		const isPlaying = this.animation.isPlaying();
		const isAtEnd =
			this.animation.getCurrentFrame() >= this.animation.getTotalFrames();

		if (playBtn) {
			playBtn.disabled = isPlaying || isAtEnd;
			playBtn.textContent = isAtEnd ? "Done" : "Play";
		}
		if (pauseBtn) pauseBtn.disabled = !isPlaying;
	}
}
