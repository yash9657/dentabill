'use client';

import * as React from 'react';

function format(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes)}:${String(seconds % 60).padStart(2, '0')}`;
}

/** Counts the time since the page opened, as if the visitor had dialed a payer instead. */
export function HoldClock(): React.ReactElement {
  const [seconds, setSeconds] = React.useState(0);

  React.useEffect(() => {
    const openedAt = Date.now();
    const timer = window.setInterval(() => {
      setSeconds(Math.floor((Date.now() - openedAt) / 1000));
    }, 1000);
    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div className="hold-clock">
      <p>If you had dialed a payer when this page opened, you could have been on hold for</p>
      <span className="hold-clock-time" aria-hidden>
        {format(seconds)}
      </span>
      <p className="hold-clock-foot">DentaBill does this part for you.</p>
    </div>
  );
}
