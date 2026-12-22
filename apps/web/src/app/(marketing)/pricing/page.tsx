import { Pill } from '@dentabill/ui';
import type { Metadata } from 'next';
import * as React from 'react';

import { PageHero } from '../../../components/marketing/page-hero.js';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Free for dental practices. No tiers, per-seat fees, or credit card required.',
  alternates: { canonical: '/pricing' },
};
const features = [
  [
    'Unlimited claim follow-up calls',
    'No call ceilings or overage charges. Calls are simulated until live calling opens.',
  ],
  ['All supported payers from day one', 'Delta Dental PPO, Cigna Dental, and MetLife Dental.'],
  [
    'Structured claim status, not transcripts',
    'Get the status, denial reason, and a clear next-action plan.',
  ],
  [
    'Privacy built into your workflow',
    'Access limited to your organization, and a BAA before any real patient data.',
  ],
  ['Direct support', 'Send the team questions, feedback, and feature requests.'],
  ['Multi-user access', 'Bring your billing staff, providers, and office managers together.'],
] as const;

export default function PricingPage(): React.ReactElement {
  return (
    <main id="main-content">
      <PageHero
        title={
          <>
            Free for practices.
            <br />
            Forever.
          </>
        }
        aside={
          <div className="plan-price">
            <strong>$0</strong>
            <p>per month, with no trial period and no credit card.</p>
            <Pill href="/sign-up" size="lg" withArrow>
              Get started free
            </Pill>
          </div>
        }
      >
        <p>
          Your front desk has enough to worry about. Every practice gets full access, with no tiers,
          per-seat fees or upgrade prompts.
        </p>
      </PageHero>

      <section className="page-container page-section">
        <h2 className="mb-10">What you get</h2>
        <ul className="ruled-list">
          {features.map(([title, description]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-container page-section split">
        <h2>How this is sustainable</h2>
        <div className="reading">
          <p>
            We built DentaBill because dental billing teams spend too much time on hold with
            insurance. We want every practice to have access to a better way.
          </p>
          <p>
            We are exploring partnerships with dental DSOs, practice management systems, and group
            purchasing organizations. Until those partnerships mature, we are funding DentaBill
            through our own resources.
          </p>
          <p>Our commitment is to keep it free for practices.</p>
        </div>
      </section>

      <section className="closing-band">
        <div className="page-container">
          <h2>No card required. No trial period. Just log in and use it.</h2>
          <div>
            <Pill href="/sign-up" size="lg" className="bg-black hover:bg-black/85">
              Get started free
            </Pill>
          </div>
        </div>
      </section>
    </main>
  );
}
