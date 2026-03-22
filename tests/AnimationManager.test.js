import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { AnimationManager } from '../src/js/AnimationManager.js';

describe('AnimationManager', () => {
  let manager;

  beforeEach(() => {
    manager = new AnimationManager();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
  });

  describe('initialization', () => {
    it('should initialize with empty frames', () => {
      expect(manager.frames).toEqual([]);
    });

    it('should start at frame 0', () => {
      expect(manager.currentFrame).toBe(0);
    });

    it('should not be running initially', () => {
      expect(manager.isRunning).toBe(false);
    });
  });

  describe('setFrames', () => {
    it('should set frames array', () => {
      const frames = [
        { array: [9, 4, 3], comparing: [] },
        { array: [9, 4, 3], comparing: [0] },
      ];

      manager.setFrames(frames);

      expect(manager.frames).toEqual(frames);
    });

    it('should reset currentFrame to 0 when setting frames', () => {
      manager.currentFrame = 5;
      manager.setFrames([{}, {}, {}]);

      expect(manager.currentFrame).toBe(0);
    });
  });

  describe('play', () => {
    it('should set isRunning to true', () => {
      const frames = [
        { array: [9, 4, 3] },
        { array: [4, 9, 3] },
      ];
      manager.setFrames(frames);

      manager.play(() => {}, () => {});

      expect(manager.isRunning).toBe(true);
    });

    it('should call onFrame callback with first frame', () => {
      const frames = [
        { array: [9, 4, 3] },
        { array: [4, 9, 3] },
      ];
      manager.setFrames(frames);

      const onFrameMock = vi.fn();
      manager.play(onFrameMock, () => {});

      expect(onFrameMock).toHaveBeenCalledWith(frames[0], 0);
    });

    it('should set custom speed', () => {
      const frames = [{ array: [9, 4, 3] }];
      manager.setFrames(frames);

      manager.play(() => {}, () => {}, 2);

      expect(manager.speed).toBe(2);
    });

    it('should call onComplete when all frames played', () => {
      const frames = [{ array: [9, 4, 3] }];
      manager.setFrames(frames);

      const onCompleteMock = vi.fn();
      manager.play(() => {}, onCompleteMock);

      vi.runAllTimers();

      expect(onCompleteMock).toHaveBeenCalled();
    });
  });

  describe('pause', () => {
    it('should set isRunning to false', () => {
      const frames = [{ array: [9, 4, 3] }];
      manager.setFrames(frames);

      manager.play(() => {}, () => {});
      manager.pause();

      expect(manager.isRunning).toBe(false);
    });

    it('should clear pending timer', () => {
      const frames = [
        { array: [9, 4, 3] },
        { array: [4, 9, 3] },
      ];
      manager.setFrames(frames);

      manager.play(() => {}, () => {});
      const timerCountBefore = vi.getTimerCount();

      manager.pause();

      expect(vi.getTimerCount()).toBeLessThan(timerCountBefore);
    });
  });

  describe('stepForward', () => {
    it('should move to next frame', () => {
      const frames = [
        { array: [9, 4, 3] },
        { array: [4, 9, 3] },
      ];
      manager.setFrames(frames);

      manager.stepForward(() => {});

      expect(manager.currentFrame).toBe(1);
    });

    it('should call onFrame callback with current frame', () => {
      const frames = [
        { array: [9, 4, 3] },
        { array: [4, 9, 3] },
      ];
      manager.setFrames(frames);

      const onFrameMock = vi.fn();
      manager.stepForward(onFrameMock);

      expect(onFrameMock).toHaveBeenCalledWith(frames[0], 0);
    });

    it('should return true when stepping forward', () => {
      const frames = [{ array: [9, 4, 3] }, { array: [4, 9, 3] }];
      manager.setFrames(frames);

      const result = manager.stepForward(() => {});

      expect(result).toBe(true);
    });

    it('should return false when at end of frames', () => {
      const frames = [{ array: [9, 4, 3] }];
      manager.setFrames(frames);
      manager.currentFrame = 1;

      const result = manager.stepForward(() => {});

      expect(result).toBe(false);
    });
  });

  describe('stepBackward', () => {
    it('should move to previous frame', () => {
      const frames = [
        { array: [9, 4, 3] },
        { array: [4, 9, 3] },
      ];
      manager.setFrames(frames);
      manager.currentFrame = 1;

      manager.stepBackward(() => {});

      expect(manager.currentFrame).toBe(0);
    });

    it('should call onFrame callback with previous frame', () => {
      const frames = [
        { array: [9, 4, 3] },
        { array: [4, 9, 3] },
      ];
      manager.setFrames(frames);
      manager.currentFrame = 1;

      const onFrameMock = vi.fn();
      manager.stepBackward(onFrameMock);

      expect(onFrameMock).toHaveBeenCalledWith(frames[0], 0);
    });

    it('should return true when stepping backward', () => {
      const frames = [{ array: [9, 4, 3] }, { array: [4, 9, 3] }];
      manager.setFrames(frames);
      manager.currentFrame = 1;

      const result = manager.stepBackward(() => {});

      expect(result).toBe(true);
    });

    it('should return false when at beginning', () => {
      const frames = [{ array: [9, 4, 3] }];
      manager.setFrames(frames);

      const result = manager.stepBackward(() => {});

      expect(result).toBe(false);
    });
  });

  describe('reset', () => {
    it('should set currentFrame to 0', () => {
      const frames = [{ array: [9] }, { array: [4] }, { array: [3] }];
      manager.setFrames(frames);
      manager.currentFrame = 2;

      manager.reset();

      expect(manager.currentFrame).toBe(0);
    });

    it('should pause animation', () => {
      const frames = [
        { array: [9] },
        { array: [4] },
      ];
      manager.setFrames(frames);
      manager.play(() => {}, () => {});

      manager.reset();

      expect(manager.isRunning).toBe(false);
    });
  });

  describe('setSpeed', () => {
    it('should update speed', () => {
      manager.setSpeed(2);

      expect(manager.speed).toBe(2);
    });
  });

  describe('getTotalFrames', () => {
    it('should return total number of frames', () => {
      const frames = [{ array: [9] }, { array: [4] }, { array: [3] }];
      manager.setFrames(frames);

      expect(manager.getTotalFrames()).toBe(3);
    });
  });

  describe('getCurrentFrame', () => {
    it('should return current frame index', () => {
      const frames = [{ array: [9] }, { array: [4] }];
      manager.setFrames(frames);
      manager.currentFrame = 1;

      expect(manager.getCurrentFrame()).toBe(1);
    });
  });

  describe('isPlaying', () => {
    it('should return true when animation is running', () => {
      const frames = [{ array: [9] }];
      manager.setFrames(frames);

      manager.play(() => {}, () => {});

      expect(manager.isPlaying()).toBe(true);
    });

    it('should return false when animation is paused', () => {
      const frames = [{ array: [9] }];
      manager.setFrames(frames);
      manager.play(() => {}, () => {});
      manager.pause();

      expect(manager.isPlaying()).toBe(false);
    });
  });
});
