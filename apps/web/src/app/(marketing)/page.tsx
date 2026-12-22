import { Pill } from '@dentabill/ui';
import Link from 'next/link';
import * as React from 'react';

import { ClaimDemo } from '../../components/marketing/claim-demo.js';
import { HoldClock } from '../../components/marketing/hold-clock.js';

const CALL_PARTS = [
  { id: 'menu', label: 'Phone menu', minutes: 1 },
  { id: 'hold', label: 'On hold', minutes: 18 },
  { id: 'talk', label: 'Talking to a person', minutes: 4 },
] as const;

const STEPS = [
  {
    title: 'Bring your open claims.',
    body: 'Export a CSV from your practice management system and upload it. Your claims land in one queue.',
  },
  {
    title: 'Let us make the call.',
    body: 'The voice agent presses the menu keys, waits on hold and asks the representative about your claim. You can follow along from your dashboard.',
  },
  {
    title: 'Know what happens next.',
    body: 'Read the claim status, any denial reason and the next step. The full transcript is there when you want it.',
  },
] as const;

const DIRECTORY = [
  {
    heading: 'Payers we call',
    entries: [
      ['Delta Dental PPO', 'Claim status'],
      ['Cigna Dental', 'Claim status'],
      ['MetLife Dental', 'Claim status'],
    ],
  },
  {
    heading: 'Systems we read',
    entries: [
      ['Dentrix', 'CSV export'],
      ['Eaglesoft', 'CSV export'],
      ['Open Dental', 'CSV export'],
    ],
  },
] as const;

export default function HomePage(): React.ReactElement {
  return (
    <main id="main-content" className="landing-page">
      <section className="hold-hero">
        <div className="page-container">
          <h1>We’ll hold.</h1>
          <div className="hold-hero-grid">
            <div className="hold-hero-copy">
              <p>
                DentaBill phones dental insurers about your unpaid claims. It works through the
                menu, waits out the hold music, talks to the representative and writes down the
                answer for your billing team.
              </p>
              <div className="action-row">
                <Pill href="/sign-up" size="lg" withArrow>
                  Get started free
                </Pill>
                <Pill href="/contact" variant="whiteShadow" size="lg">
                  Book a demo
                </Pill>
              </div>
              <p className="hold-hero-note">Free for practices. No credit card required.</p>
            </div>
            <HoldClock />
          </div>
        </div>
      </section>

      <section className="call-section page-container" aria-labelledby="call-heading">
        <h2 id="call-heading">
          Asking about a claim takes four minutes. Getting to ask takes nineteen.
        </h2>
        <ol className="call-bar">
          {CALL_PARTS.map(({ id, label, minutes }) => (
            <li key={id} className={`call-part call-part-${id}`} style={{ flexGrow: minutes }}>
              <strong>{minutes} min</strong>
              <span>{label}</span>
            </li>
          ))}
        </ol>
        <p className="call-note">
          An example call, for illustration. DentaBill stays on the line for all of it.
        </p>
      </section>

      <section className="slip-section" aria-labelledby="slip-heading">
        <div className="page-container">
          <div>
            <h2 id="slip-heading">You come back to a message.</h2>
            <p>
              Every finished call becomes a short written answer: where the claim stands, the
              payer’s reference number and what to do next.
            </p>
            <Link href="/sign-up" className="text-link">
              Start your first follow-up
            </Link>
          </div>
          <figure className="message-slip">
            <p className="slip-title">While you were with patients</p>
            <dl>
              <div>
                <dt>To</dt>
                <dd>Billing</dd>
              </div>
              <div>
                <dt>Called</dt>
                <dd>Delta Dental, provider services</dd>
              </div>
              <div>
                <dt>About</dt>
                <dd>Claim DEMO1042, visit on September 18</dd>
              </div>
              <div>
                <dt>They said</dt>
                <dd>Pending review</dd>
              </div>
              <div>
                <dt>Reference</dt>
                <dd>SIM-2026-1042</dd>
              </div>
              <div className="slip-next">
                <dt>Next step</dt>
                <dd>Follow up in 10 business days</dd>
              </div>
            </dl>
            <figcaption>Sample message with made-up claim details.</figcaption>
          </figure>
        </div>
      </section>

      <section
        id="how-it-works"
        className="steps-section page-container"
        aria-labelledby="steps-heading"
      >
        <h2 id="steps-heading">Your part is short.</h2>
        <ol>
          {STEPS.map(({ title, body }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="demo-band">
        <div className="page-container">
          <ClaimDemo />
        </div>
      </div>

      <section className="directory-section page-container" aria-labelledby="directory-heading">
        <h2 id="directory-heading">Who we call, and what we read.</h2>
        <div className="directory-columns">
          {DIRECTORY.map(({ heading, entries }) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <ul>
                {entries.map(([name, detail]) => (
                  <li key={name}>
                    <strong>{name}</strong>
                    <i aria-hidden />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="directory-note">
          Don’t see yours? <Link href="/contact">Tell us which payer or system you use.</Link>
        </p>
      </section>

      <section className="privacy-section" aria-labelledby="privacy-heading">
        <div className="page-container">
          <h2 id="privacy-heading">Patient data deserves thoughtful care.</h2>
          <div>
            <p>
              Access is limited to your organization, recordings are encrypted, and a business
              associate agreement is available on request.
            </p>
            <Link href="/security" className="text-link">
              Read the security page
            </Link>
          </div>
        </div>
      </section>

      <section className="hangup-section">
        <div className="page-container">
          <h2>Go ahead, hang up.</h2>
          <div className="action-row">
            <Pill href="/sign-up" size="lg" withArrow>
              Get started free
            </Pill>
            <Link href="/pricing" className="text-link">
              Why it’s free
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
