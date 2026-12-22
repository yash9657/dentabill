import { C } from '../theme';

/** Cream stage with a faint grid and a brand glow. */
export function Backdrop({ dark = false }: { readonly dark?: boolean }): React.ReactElement {
  const line = dark ? 'rgba(255,248,225,0.05)' : 'rgba(27,26,23,0.05)';
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: dark
          ? `radial-gradient(1200px 700px at 50% 110%, #2b2924 0%, ${C.brand} 45%, ${C.brandDeep} 100%)`
          : `radial-gradient(1100px 600px at 50% 105%, #fff3c9 0%, ${C.cream} 60%)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        }}
      />
    </div>
  );
}
