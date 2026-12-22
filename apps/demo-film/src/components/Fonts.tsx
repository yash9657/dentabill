import { useEffect, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

const css = `
@font-face { font-family: Geist; src: url(${staticFile('fonts/geist-latin.woff2')}) format('woff2'); font-weight: 100 900; }
`;

/** Self-hosted fonts; the render waits until they are ready. */
export function Fonts(): React.ReactElement {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load('400 40px Geist'),
      document.fonts.load('500 40px Geist'),
      document.fonts.load('600 40px Geist'),
    ]).then(
      () => {
        continueRender(handle);
      },
      () => {
        continueRender(handle);
      },
    );
  }, [handle]);
  return <style>{css}</style>;
}
