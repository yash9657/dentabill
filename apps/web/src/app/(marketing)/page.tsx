import { Pill } from '@dentabill/ui';
import Link from 'next/link';
import * as React from 'react';

import { ClaimDemo } from '../../components/marketing/claim-demo.js';
import { ClaimsBoard } from '../../components/marketing/live-call/claims-board.js';
import { LiveCall } from '../../components/marketing/live-call/live-call.js';

const COVERAGE = [
  {
    heading: 'Built to call about claim status',
    names: ['Delta Dental PPO', 'Cigna Dental', 'MetLife Dental'],
  },
  { heading: 'Reads CSV exports from', names: ['Dentrix', 'Eaglesoft', 'Open Dental'] },
] as const;

export default function HomePage(): React.ReactElement {
  return (
    <main id="main-content">
      <LiveCall
        title="AI built to call dental insurance for you"
        lede="Made to work the phone menu, wait on hold and talk to the representative. Calls are simulated today, while we get live calling ready."
        actions={
          <Pill href="/sign-up" size="lg" className="bg-black hover:bg-black/85">
            Get started free
          </Pill>
        }
      />

      <section className="board-section page-container" aria-labelledby="board-heading">
        <h2 id="board-heading">Work the whole list at once.</h2>
        <p className="section-lede">
          Upload your open claims and run simulated calls on them. When live calling opens, answers
          will come back while your team is with patients.
        </p>
        <ClaimsBoard />
        <p className="fine-print">Illustration with made-up claims.</p>
      </section>

      <div className="demo-band">
        <div className="page-container">
          <ClaimDemo />
        </div>
      </div>

      <section className="coverage-section" aria-labelledby="coverage-heading">
        <div className="page-container">
          <div>
            <h2 id="coverage-heading">Built for the payers and tools you have.</h2>
            <p>
              Don’t see yours? <Link href="/contact">Tell us what you use.</Link>
            </p>
          </div>
          {COVERAGE.map(({ heading, names }) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <ul>
                {names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="privacy-section page-container" aria-labelledby="privacy-heading">
        <h2 id="privacy-heading">Patient data deserves thoughtful care.</h2>
        <div>
          <p>
            Access is limited to your organization. Please use made-up data until live calling opens
            and we have signed a business associate agreement with you.
          </p>
          <Link href="/security" className="text-link">
            Read the security page
          </Link>
        </div>
      </section>

      <section className="sky-band">
        <div className="page-container">
          <h2>See what your next call could be</h2>
          <div className="action-row">
            <Pill href="/sign-up" size="lg" className="bg-black hover:bg-black/85">
              Get started free
            </Pill>
            <Pill href="/contact" variant="whiteShadow" size="lg" className="border-white">
              Book a demo
            </Pill>
          </div>
          <p>Free for practices. No credit card required.</p>
        </div>
      </section>
    </main>
  );
}
