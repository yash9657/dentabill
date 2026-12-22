import type { Metadata } from 'next';
import * as React from 'react';

import { ClosingBand } from '../../../components/marketing/closing-band.js';
import { PageHero } from '../../../components/marketing/page-hero.js';

export const metadata: Metadata = {
  title: 'Security',
  description:
    'How DentaBill handles PHI, BAAs, sub-processors, and vulnerability disclosure. Written for billing leads and security reviewers, not for marketing.',
  alternates: { canonical: '/security' },
};

/**
 * /security — public security statement.
 *
 * Written to be useful to two audiences:
 *
 *   1. A practice manager doing the BAA conversation. They want
 *      enough plain language to feel comfortable signing.
 *   2. An IT or security reviewer doing diligence on a vendor.
 *      They want sub-processors, regions, and a vulnerability
 *      disclosure address.
 *
 * Both get answers without trust badges, lock icons, or stock
 * photography of fingerprints. The page is text-led on purpose;
 * security pages that lean on iconography always feel templated,
 * and a security reviewer reading marketing copy is not the kind of
 * audience to win over with visuals.
 *
 * The sub-processor table is the only "table" on the marketing
 * site. It earns the affordance — three columns of fact, twelve
 * rows planned — because the list scans faster as a table than as
 * prose.
 *
 * Status page link is a stub today (lands in Phase 5 with the
 * cloud target); we keep the affordance so security reviewers
 * looking for it know it exists in the roadmap.
 */
export default function SecurityPage(): React.ReactElement {
  return (
    <main id="main-content">
      <Header />
      <HipaaStance />
      <Baa />
      <SubProcessors />
      <Disclosure />
      <ComplianceRoadmap />
      <ClosingBand
        title="If you are a security reviewer, ask us anything."
        contactLabel="Talk to security"
      >
        We will set up a call with whichever engineer wrote the part of the system you have
        questions about. Architecture, threat model, audit log, deletion paths.
      </ClosingBand>
    </main>
  );
}

function Header(): React.ReactElement {
  return (
    <PageHero title="Patient data, handled with care.">
      <p>
        This page is written for the billing lead doing the BAA conversation and for the security
        reviewer doing diligence. Both should walk away with enough information to make a decision.
      </p>
    </PageHero>
  );
}

function HipaaStance(): React.ReactElement {
  return (
    <section aria-labelledby="hipaa-heading" className="page-container page-section split">
      <h2 id="hipaa-heading">Patient names never reach our application logs.</h2>
      <div className="reading">
        <p>
          The <code className="font-mono text-[0.95em] text-black">@dentabill/logger</code> package
          redacts patient names, dates of birth, member IDs, and Social Security numbers before any
          log line leaves the runtime. The redaction is applied at the transport layer, so an
          application engineer who forgets cannot leak PHI through a stray{' '}
          <code className="font-mono text-[0.95em] text-black">console.log</code>.
        </p>
        <p>
          Patient dates of birth are hashed with a per-organisation secret before they leave the
          dashboard. The DOB never touches our database in plain text. We use the hash for IVR
          identity verification with the payer; we cannot reverse it.
        </p>
        <p>
          Every database read is org-scoped at a layer below the application. Cross-tenant access is
          a build-time error, not a code review heuristic. A developer cannot accidentally read
          another organisation&apos;s data even if the application code is wrong.
        </p>
        <p>
          Call recordings are encrypted at rest with AES-256 and access-logged. They are retained
          for the period your BAA specifies and are purgeable on request within seven days.
        </p>
      </div>
    </section>
  );
}

function Baa(): React.ReactElement {
  return (
    <section aria-labelledby="baa-heading" className="page-container page-section split">
      <h2 id="baa-heading">We sign a BAA with every customer.</h2>
      <div className="reading">
        <p>
          DentaBill is a HIPAA Business Associate. We sign a BAA before any production data touches
          our system. Our standard BAA is based on the OCR Sample Business Associate Agreement and
          is available for legal review on request.
        </p>
        <p>
          We do not gate features behind tier on the BAA. Starter, Professional, and Enterprise
          customers all have the same BAA available. The Enterprise tier adds the option of mutual
          NDA and a customer-redlined version.
        </p>
        <p>
          To request a draft BAA, write to <a href="/contact">our legal contact form</a>. We respond
          within one business day.
        </p>
      </div>
    </section>
  );
}

interface SubProcessor {
  readonly name: string;
  readonly purpose: string;
  readonly region: string;
}

const SUB_PROCESSORS: readonly SubProcessor[] = [
  { name: 'Clerk', purpose: 'Authentication and organisation management', region: 'United States' },
  { name: 'Neon (Postgres)', purpose: 'Primary application database', region: 'United States' },
  { name: 'Upstash (Redis)', purpose: 'Job queue and rate limiting', region: 'United States' },
  { name: 'Retell AI', purpose: 'Voice synthesis and speech-to-text', region: 'United States' },
  { name: 'Anthropic', purpose: 'Post-call summarisation', region: 'United States' },
  { name: 'AWS S3', purpose: 'Encrypted call recording storage', region: 'us-east-1' },
  { name: 'Stripe', purpose: 'Payment processing (no PHI)', region: 'United States' },
  { name: 'Resend', purpose: 'Transactional email (no PHI)', region: 'United States' },
  { name: 'Sentry', purpose: 'Error monitoring (PHI-redacted)', region: 'United States' },
];

function SubProcessors(): React.ReactElement {
  return (
    <section aria-labelledby="subprocessors-heading" className="page-container page-section">
      <h2 id="subprocessors-heading" className="mb-4 max-w-2xl">
        The vendors we share data with, and what they do with it.
      </h2>
      <p className="reading mb-10">
        We update this list at least 30 days before a new sub-processor begins handling production
        data. Subscribe to <a href="/contact">our contact form</a> to be notified.
      </p>
      <div
        className="overflow-x-auto"
        role="region"
        aria-label="Sub-processors"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboard users must be able to scroll it (WCAG 2.1.1)
        tabIndex={0}
      >
        <table className="w-full text-left">
          <thead>
            <tr className="border-brand border-b-2">
              <th scope="col" className="text-caption text-gray-dark py-3 pr-6 font-medium">
                Vendor
              </th>
              <th scope="col" className="text-caption text-gray-dark py-3 pr-6 font-medium">
                Purpose
              </th>
              <th scope="col" className="text-caption text-gray-dark py-3 font-medium">
                Region
              </th>
            </tr>
          </thead>
          <tbody>
            {SUB_PROCESSORS.map((p) => (
              <tr
                key={p.name}
                className="border-border-subtle border-b align-baseline last:border-0"
              >
                <td className="text-body py-4 pr-6 font-medium text-black">{p.name}</td>
                <td className="text-body text-gray-dark py-4 pr-6">{p.purpose}</td>
                <td className="text-body text-gray-dark whitespace-nowrap py-4">{p.region}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Disclosure(): React.ReactElement {
  return (
    <section aria-labelledby="disclosure-heading" className="page-container page-section split">
      <h2 id="disclosure-heading">Found something? Tell us first, in writing.</h2>
      <div className="reading">
        <p>
          Send security findings to <a href="/contact">our contact form</a>. We acknowledge within
          one business day and aim to resolve high-severity findings within seven days.
        </p>
        <p>
          We do not run a public bug bounty yet. We do credit researchers in our release notes (with
          permission) and respect responsible disclosure. We will not pursue legal action against
          good-faith researchers operating within the scope below.
        </p>
        <p className="text-body-standard">
          <strong className="text-black">In scope:</strong> dentabill.example, the application at
          app.dentabill.example, and the API at api.dentabill.example.{' '}
          <strong className="text-black">Out of scope:</strong> social engineering, denial of
          service, or any test that touches a customer&apos;s real PHI.
        </p>
      </div>
    </section>
  );
}

function ComplianceRoadmap(): React.ReactElement {
  return (
    <section aria-labelledby="compliance-heading" className="page-container page-section split">
      <h2 id="compliance-heading">Where we are on SOC 2 and the public status page.</h2>
      <div className="reading">
        <p>
          SOC 2 Type II is in progress with an external auditor. We expect a Type I letter in the
          next quarter and a Type II report after a 6-month observation window. We are happy to
          share our control narrative under NDA in the interim.
        </p>
        <p>
          A public status page lands with the production deployment in Phase 5. Until then, incident
          communication runs through the email address in your BAA contact block.
        </p>
      </div>
    </section>
  );
}
