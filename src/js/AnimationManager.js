import { TIMING } from "../utils/constants.js";

export class AnimationManager {
	constructor() {
		this.frames = [];
		this.currentFrame = 0;
		this.isRunning = false;
		this.timerId = null;
		this.speed = 1;
		this.onFrame = null;
		this.onComplete = null;
	}

	setFrames(frames) {
		this.frames = frames;
		this.currentFrame = 0;
	}

	play(onFrame, onComplete, speed = 1) {
		this.onFrame = onFrame;
		this.onComplete = onComplete;
		this.speed = speed;
		this.isRunning = true;
		this.tick();
	}

	tick() {
		if (!this.isRunning || this.currentFrame >= this.frames.length) {
			this.isRunning = false;
			if (this.onComplete) this.onComplete();
			return;
		}

		const frame = this.frames[this.currentFrame];
		if (this.onFrame) this.onFrame(frame, this.currentFrame);
		this.currentFrame++;

		const delay = TIMING.FRAME_DURATION / this.speed;
		this.timerId = setTimeout(() => this.tick(), delay);
	}

	pause() {
		this.isRunning = false;
		if (this.timerId) {
			clearTimeout(this.timerId);
			this.timerId = null;
		}
	}

	stepForward(onFrame) {
		if (this.currentFrame >= this.frames.length) return false;
		const frame = this.frames[this.currentFrame];
		if (onFrame) onFrame(frame, this.currentFrame);
		this.currentFrame++;
		return true;
	}

	stepBackward(onFrame) {
		if (this.currentFrame <= 0) return false;
		this.currentFrame--;
		const frame = this.frames[this.currentFrame];
		if (onFrame) onFrame(frame, this.currentFrame);
		return true;
	}

	reset() {
		this.pause();
		this.currentFrame = 0;
	}

	setSpeed(speed) {
		this.speed = speed;
	}

	getTotalFrames() {
		return this.frames.length;
	}

	getCurrentFrame() {
		return this.currentFrame;
	}

	isPlaying() {
		return this.isRunning;
	}
}
