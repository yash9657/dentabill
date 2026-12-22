import { Pill } from '@dentabill/ui';
import * as React from 'react';

export interface ClosingBandProps {
  readonly title: React.ReactNode;
  readonly children: React.ReactNode;
  readonly contactLabel: string;
}

/** Final call to action shared by the public pages. */
export function ClosingBand({
  title,
  children,
  contactLabel,
}: ClosingBandProps): React.ReactElement {
  return (
    <section aria-label="Get in touch" className="closing-band">
      <div className="page-container">
        <h2>{title}</h2>
        <div>
          <p>{children}</p>
          <div className="action-row">
            <Pill href="/contact" size="lg" className="bg-black hover:bg-black/85">
              {contactLabel}
            </Pill>
            <Pill href="/sign-up" variant="whiteShadow" size="lg" className="border-white">
              Get started free
            </Pill>
          </div>
        </div>
      </div>
    </section>
  );
}
