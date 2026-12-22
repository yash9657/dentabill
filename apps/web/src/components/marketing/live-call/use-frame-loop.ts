import * as React from 'react';

/** Calls `draw` every animation frame, only while the element is near the screen. */
export function useFrameLoop(
  ref: React.RefObject<HTMLElement | null>,
  draw: (seconds: number, delta: number) => void,
  onLeave?: () => void,
): void {
  const drawRef = React.useRef(draw);
  const leaveRef = React.useRef(onLeave);
  React.useEffect(() => {
    drawRef.current = draw;
    leaveRef.current = onLeave;
  });

  React.useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    let frame = 0;
    let last = 0;
    const step = (now: number): void => {
      const delta = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      drawRef.current(now / 1000, delta);
      frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.at(-1)?.isIntersecting ?? false;
      cancelAnimationFrame(frame);
      last = 0;
      if (visible) frame = requestAnimationFrame(step);
      else leaveRef.current?.();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
