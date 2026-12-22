'use client';

import * as React from 'react';

import { CALL_LENGTH, loudnessAt } from './call-script.js';
import { drawBars } from './draw-bars.js';
import { prefersReducedMotion, useFrameLoop } from './use-frame-loop.js';

const CLAIMS = [
  { payer: 'Delta Dental', visit: 'Crown', result: 'Paid', doneAt: 2.2 },
  { payer: 'Cigna Dental', visit: 'Root planing', result: 'Pending review', doneAt: 7.7 },
  { payer: 'MetLife Dental', visit: 'Root canal', result: 'Needs an X-ray', doneAt: 4.4 },
  { payer: 'Delta Dental', visit: 'Cleaning', result: 'Paid', doneAt: 9.9 },
  { payer: 'Cigna Dental', visit: 'Filling', result: 'Paid', doneAt: 6.6 },
  { payer: 'MetLife Dental', visit: 'Extraction', result: 'Pending review', doneAt: 3.3 },
  { payer: 'Delta Dental', visit: 'Implant', result: 'Needs a narrative', doneAt: 8.8 },
  { payer: 'Cigna Dental', visit: 'Bridge', result: 'Paid', doneAt: 5.5 },
] as const;

const ROUND_SECONDS = 18;
const ALL_DONE: number = CLAIMS.length;

/** Eight example calls running side by side and finishing one at a time. */
export function ClaimsBoard(): React.ReactElement {
  const listRef = React.useRef<HTMLUListElement>(null);
  const started = React.useRef<number | null>(null);
  const shown = React.useRef(ALL_DONE);
  const [done, setDone] = React.useState(ALL_DONE);

  const draw = (seconds: number): void => {
    const list = listRef.current;
    if (!list) return;
    const still = prefersReducedMotion();
    started.current ??= seconds;
    const elapsed = still ? ROUND_SECONDS : (seconds - started.current) % ROUND_SECONDS;
    const finishedCount = CLAIMS.filter(({ doneAt }) => elapsed > doneAt).length;
    if (finishedCount !== shown.current) {
      shown.current = finishedCount;
      setDone(finishedCount);
    }
    list.querySelectorAll('canvas').forEach((canvas, index) => {
      const finished = elapsed > (CLAIMS[index]?.doneAt ?? 0);
      drawBars(canvas, 34, finished ? 'rgba(255,255,255,0.6)' : '#1f5eff', (bar) =>
        finished
          ? 0.05
          : loudnessAt((seconds + index * 4.3 + bar * 0.03) % CALL_LENGTH) *
            (0.3 + 0.7 * Math.abs(Math.sin(bar * 2.3 + index + seconds * 3))),
      );
    });
  };

  useFrameLoop(listRef, draw);

  const order = CLAIMS.map(({ doneAt }) => doneAt).sort((a, b) => a - b);
  const latest = order[done - 1] ?? 0;

  return (
    <ul ref={listRef} className="claims-board">
      {CLAIMS.map(({ payer, visit, result, doneAt }) => {
        const finished = doneAt <= latest;
        return (
          <li key={payer + visit} data-done={finished}>
            <strong>{payer}</strong>
            <span>{visit}</span>
            <canvas aria-hidden />
            <em>{finished ? result : 'On the phone'}</em>
          </li>
        );
      })}
    </ul>
  );
}
