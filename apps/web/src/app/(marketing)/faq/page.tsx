import { ChevronDown } from 'lucide-react';
import type { Metadata } from 'next';
import * as React from 'react';

import { ClosingBand } from '../../../components/marketing/closing-band.js';
import { PageHero } from '../../../components/marketing/page-hero.js';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Common questions about DentaBill: pricing, setup, HIPAA, payer coverage, and what happens when an IVR changes.',
  alternates: { canonical: '/faq' },
};

/**
 * /faq — categorised, native-`<details>` accordion.
 *
 * No MDX runtime here — same reasoning as /about: a single page does
 * not benefit from a content pipeline, and the blog at P2-T26 is the
 * right place to wire MDX. The accordion uses native
 * `<details><summary>` so keyboard activation, screen-reader
 * announcements, and `?#anchor` deep links all work without JS.
 *
 * Categories cluster questions the way prospects ask them: pricing
 * first because that's the most-asked, then setup, then HIPAA &
 * security, then payer coverage, then "what if it goes wrong". The
 * pricing-specific questions on the /pricing page (P2-T20) cover
 * billing semantics; this page is the broader FAQ. Cross-links keep
 * the two from duplicating.
 */
export default function FaqPage(): React.ReactElement {
  return (
    <main id="main-content">
      <Header />
      {FAQ_CATEGORIES.map((cat) => (
        <Category key={cat.id} category={cat} />
      ))}
      <ClosingBand title="Still have a question?" contactLabel="Ask us anything">
        Send the question to us directly. We will write back today, with the engineer who would be
        on the call rather than a sales script.
      </ClosingBand>
    </main>
  );
}

function Header(): React.ReactElement {
  return (
    <PageHero title="Questions we hear most from billing leads.">
      <p>
        If your question is not here, write to <a href="/contact">our team</a> and we will reply
        today. For how DentaBill stays free, see the <a href="/pricing">pricing page</a>.
      </p>
    </PageHero>
  );
}

interface QA {
  readonly q: string;
  readonly a: React.ReactNode;
}

interface FaqCategory {
  readonly id: string;
  readonly heading: string;
  readonly items: readonly QA[];
}

const FAQ_CATEGORIES: readonly FaqCategory[] = [
  {
    id: 'setup',
    heading: 'Getting DentaBill running in your practice.',
    items: [
      {
        q: 'How long does setup take?',
        a: 'Most practices are running on the same day they sign up. Onboarding is: create an account, upload a sample CSV with made-up patients, and tell us which payers you want covered first. We sign a BAA before any real patient data is used.',
      },
      {
        q: 'Do I need to involve IT?',
        a: 'No. DentaBill runs entirely in the browser; there is nothing to install on your front-desk machines. If your practice management system needs a CSV export job set up, that is a one-time configuration in your existing system.',
      },
      {
        q: 'Which practice management systems do you support?',
        a: 'We auto-detect the schema for Dentrix, Eaglesoft, and Open Dental at upload time. If your system exports a CSV with claim number, payer, patient identifier, date of service, and amount, we can usually map it; if it cannot, we add the mapping.',
      },
    ],
  },
  {
    id: 'pricing',
    heading: 'Cost and value.',
    items: [
      {
        q: 'Is DentaBill really free?',
        a: 'Yes. DentaBill is free for all practices, forever. No tiers, no paywalls, no "upgrade to unlock" prompts. Every practice gets full access to all features.',
      },
      {
        q: 'Are there hidden costs or per-seat fees?',
        a: 'No. No setup fees, no per-seat charges, no hold-time surcharges, no surprise invoices. You sign up, you use it. That is it.',
      },
      {
        q: 'How is this free and sustainable?',
        a: (
          <>
            Great question. Read the full story on the <a href="/pricing">pricing page</a>. In
            short: we are exploring partnerships with DSOs, practice management systems, and other
            players in the dental ecosystem who benefit from claim follow-up automation. Until those
            mature, we are funding this ourselves because the problem is real.
          </>
        ),
      },
    ],
  },
  {
    id: 'hipaa',
    heading: 'How patient data is handled.',
    items: [
      {
        q: 'Do you sign a BAA?',
        a: (
          <>
            Yes, before any real patient data is used. <a href="/contact">Ask us for a draft</a>, or
            read how it works on the <a href="/security">security page</a>.
          </>
        ),
      },
      {
        q: 'What patient information do you actually store?',
        a: 'The claim details in your CSV that we need to follow up, such as claim number, member ID, procedure codes, amount and dates. The whole file is sent to our API, including dates of birth. We do not save the full date of birth in the claim record; we save the birth year and a keyed hash of the date.',
      },
      {
        q: 'How long are call recordings kept?',
        a: 'There are none today, because calls are simulated. Once live calling opens, your BAA will set how long recordings are kept.',
      },
    ],
  },
  {
    id: 'payers',
    heading: 'Which insurance companies the agent can call.',
    items: [
      {
        q: 'Is DentaBill calling payers today?',
        a: 'Not yet. Calls in the product are simulated, so you can see the whole workflow with made-up claims. We will say so here when live calling opens.',
      },
      {
        q: 'Which payers will be supported at launch?',
        a: 'Delta Dental PPO, Cigna Dental, and MetLife Dental at launch. The list grows on demand; if you tell us which payer is taking the most of your front desk time, we add it next.',
      },
      {
        q: 'What happens when a payer changes their IVR?',
        a: 'The plan is to hand the call to a person and update the phone menu map. You are never charged for a call, retried or not.',
      },
      {
        q: 'Can DentaBill handle denial calls and appeals?',
        a: 'It is built for initial follow-up and routine status calls. Formal appeals are out of scope today; the agent flags claims that need an appeal so a human in your billing team can take them on.',
      },
    ],
  },
  {
    id: 'integrations',
    heading: 'How DentaBill plays with the rest of your stack.',
    items: [
      {
        q: 'Do you have an API?',
        a: 'Yes. The API is documented (OpenAPI generated from Zod) and available with a typed client (`@dentabill/api-sdk`). API access is free, like everything else.',
      },
      {
        q: 'Can I export call data to my own tools?',
        a: 'Yes. Every claim, call event, and structured summary can be exported as CSV from the dashboard.',
      },
    ],
  },
];

interface CategoryProps {
  readonly category: FaqCategory;
}

function Category({ category }: CategoryProps): React.ReactElement {
  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-heading`}
      className="page-container page-section split"
    >
      <h2 id={`${category.id}-heading`}>{category.heading}</h2>
      <ul className="faq-list">
        {category.items.map((qa) => (
          <li key={qa.q}>
            <details className="group">
              <summary>
                <span>{qa.q}</span>
                <ChevronDown
                  aria-hidden
                  className="h-5 w-5 flex-none transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="reading">
                <p>{qa.a}</p>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
