import * as React from 'react';

import { PageHero } from './page-hero.js';

/**
 * `<LegalDoc>` — shared chrome for the privacy and terms pages.
 *
 * Both documents share a yellow title band, an "Effective" date and a
 * single column of prose, so moving between them feels like one document.
 */
export interface LegalDocProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly lede: string;
  readonly effective: string;
  readonly children: React.ReactNode;
}

export function LegalDoc({
  eyebrow,
  title,
  lede,
  effective,
  children,
}: LegalDocProps): React.ReactElement {
  return (
    <main id="main-content" aria-label={eyebrow}>
      <PageHero title={title}>
        <p>{lede}</p>
        <p className="text-caption">Effective {effective}.</p>
      </PageHero>
      <section className="page-container page-section">
        <div className="reading [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:text-[26px] [&_h2]:leading-[1.2] [&_li]:my-2 [&_p+ul]:!mt-2 [&_strong]:text-black [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </section>
    </main>
  );
}
