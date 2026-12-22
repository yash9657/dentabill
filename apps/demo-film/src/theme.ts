import { Easing, interpolate, spring } from 'remotion';

/** DESIGN.md tokens. */
export const C = {
  brand: '#1a4fd6',
  brandDeep: '#123a9e',
  brandSoft: '#e4edff',
  highlight: '#ffe3d3',
  cream: '#ffffff',
  canvas: '#f5f8fe',
  white: '#ffffff',
  ink: '#0c1a33',
  grayDark: '#42526f',
  grayWarm: '#56668a',
  border: '#d3dcec',
  borderSubtle: '#e4eaf5',
  inkInverse: '#ffffff',
  success: '#0f7045',
  successSoft: '#e4f6ec',
  warning: '#8f4a00',
  warningSoft: '#fdf0dd',
  danger: '#b3261e',
  dangerSoft: '#fdecee',
} as const;

export const FONT_BODY = 'Geist, system-ui, sans-serif';
export const FONT_DISPLAY = 'Geist, sans-serif';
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
