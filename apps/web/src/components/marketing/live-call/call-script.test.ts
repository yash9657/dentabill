import { describe, expect, it } from 'vitest';

import {
  CALL_LENGTH,
  callClock,
  callState,
  cueIndexAt,
  CUES,
  hasAnswer,
  loudnessAt,
  timeForProgress,
} from './call-script.js';

describe('call script', () => {
  it('has a loudness sample for every moment of the call', () => {
    for (let time = 0; time < CALL_LENGTH + 5; time += 0.1) {
      expect(loudnessAt(time)).toBeGreaterThanOrEqual(0);
      expect(loudnessAt(time)).toBeLessThanOrEqual(1);
    }
    expect(loudnessAt(22)).toBeGreaterThan(0);
  });

  it('finds the line being spoken', () => {
    expect(cueIndexAt(0)).toBe(-1);
    expect(CUES[cueIndexAt(20.5)]?.text).toContain('DEMO1042');
    expect(cueIndexAt(CALL_LENGTH + 1)).toBe(-1);
  });

  it('counts the shortened hold as 18 minutes', () => {
    expect(callClock(4)).toBe('0:04');
    expect(callClock(17.7)).toBe('18:15');
  });

  it('names each stage and shows the answer once the representative gives it', () => {
    expect(callState(-1)).toBe('Calling');
    expect(callState(3)).toBe('Working through the menu');
    expect(callState(7)).toBe('On hold');
    expect(callState(9)).toBe('Talking with Marcus');
    expect(hasAnswer(9)).toBe(false);
    expect(hasAnswer(10)).toBe(true);
  });

  it('moves the call forward as the visitor scrolls, and never backwards', () => {
    expect(timeForProgress(0.1)).toBeNull();
    let previous = 0;
    for (let progress = 0.21; progress <= 1; progress += 0.01) {
      const time = timeForProgress(progress) ?? 0;
      expect(time).toBeGreaterThanOrEqual(previous);
      previous = time;
    }
    expect(previous).toBeCloseTo(35);
  });
});
