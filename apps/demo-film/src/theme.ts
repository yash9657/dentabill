import { Easing, interpolate, spring } from 'remotion';

/** DESIGN.md tokens. */
export const C = {
  brand: '#1b1a17',
  brandDeep: '#0f0e0c',
  brandSoft: '#ffe9a3',
  highlight: '#ffc81f',
  cream: '#ffffff',
  canvas: '#f6f6f4',
  white: '#ffffff',
  ink: '#1b1a17',
  grayDark: '#4c4a44',
  grayWarm: '#66635b',
  border: '#dad8d1',
  borderSubtle: '#eae9e4',
  inkInverse: '#fff8e1',
  success: '#1b7a43',
  successSoft: '#e6f4ea',
  warning: '#a04a00',
  warningSoft: '#fdebdc',
  danger: '#b4232f',
  dangerSoft: '#fcebec',
} as const;

export const FONT_BODY = 'Inter, system-ui, sans-serif';
export const FONT_DISPLAY = 'Besley, Georgia, serif';
export const FONT_MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

export const FPS = 30;
export const s = (seconds: number): number => Math.round(seconds * FPS);

/** The standard product-film ease: quick out, soft landing. */
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

export const ramp = (
  frame: number,
  from: number,
  to: number,
  out: [number, number] = [0, 1],
  easing = easeOut,
): number =>
  interpolate(frame, [from, to], out, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

export const pop = (frame: number, at: number, fps = FPS, damping = 14): number =>
  spring({ frame: frame - at, fps, config: { damping, mass: 0.6, stiffness: 160 } });
