import type { Metadata } from 'next';
import * as React from 'react';

import { ClosingBand } from '../../../components/marketing/closing-band.js';
import { PageHero } from '../../../components/marketing/page-hero.js';

export const metadata: Metadata = {
  title: 'About',
  description:
    'DentaBill is a small team building one tool well: an AI voice agent built to call dental insurance payers so billing staff can stop waiting on hold.',
  alternates: { canonical: '/about' },
};

const PRINCIPLES = [
  {
    title: 'PHI is the boundary',
    body: 'Patient names, DOB, SSN, member IDs never reach our logs. Database access is org-scoped at the layer below the application, so cross-tenant access is a build-time error, not a code review heuristic. We assume any feature that requires us to log PHI is the wrong feature.',
  },
  {
    title: 'Calls are work, not magic',
    body: 'A call costs the payer a real seat-minute, and getting it wrong costs a denial. We retry on idempotent reads, never on mutations. We escalate to a human queue when an IVR map drifts. The agent is conservative on purpose.',
  },
  {
    title: 'One product done well',
    body: 'Your team needs clear answers and an obvious next step. We design around the daily work of a billing desk, with readable information, keyboard access, and responsive layouts.',
  },
] as const;

/** /about: origin, principles and a contact prompt. */
export default function AboutPage(): React.ReactElement {
  return (
    <main id="main-content">
      <PageHero title="Built for the people behind the practice." />

      <section className="page-container page-section split">
        <p className="display text-[clamp(26px,3vw,40px)]">
          Two to three hours a day on the phone with insurance, and most of it is waiting.
        </p>
        <div className="reading">
          <p>
            That is a typical day at a dental practice. When the conversation finally happens, it
            follows the same shape every time: name the claim, hear the status, note the next
            action.
          </p>
          <p>
            DentaBill is built for that one thing: an AI voice agent that dials the payer, works
            through the phone menu, holds, talks to a claims representative and returns a structured
            summary your billing team can act on. Today those calls are simulated. We have not
            opened live calling yet.
          </p>
          <p>
            We are a small team. We chose dental billing because the workflow is concrete, the payer
            set is finite, and the time savings are immediate and measurable. The whole product is
            shaped by what dental billers do all day.
          </p>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className="page-container page-section">
        <h2 id="principles-heading" className="mb-10">
          What matters to us.
        </h2>
        <ul className="ruled-list">
          {PRINCIPLES.map(({ title, body }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <ClosingBand
        title="If your practice is on hold right now, we would like to talk."
        contactLabel="Book a 20-minute demo"
      >
        Tell us how many claims a week you follow up on and which payers you work with most. We will
        set up a 20-minute call and walk through whether DentaBill is a fit.
      </ClosingBand>
    </main>
  );
}
