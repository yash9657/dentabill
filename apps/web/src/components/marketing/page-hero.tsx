import * as React from 'react';

export interface PageHeroProps {
  readonly title: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly aside?: React.ReactNode;
}

/** Pale sky title band shared by every public page below the home page. */
export function PageHero({ title, children, aside }: PageHeroProps): React.ReactElement {
  return (
    <section className="page-hero">
      <div className={aside ? 'page-container page-hero-split' : 'page-container'}>
        <div>
          <h1>{title}</h1>
          {children ? <div className="page-hero-lede">{children}</div> : null}
        </div>
        {aside}
      </div>
    </section>
  );
}
