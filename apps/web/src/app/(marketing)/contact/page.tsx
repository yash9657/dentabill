import type { Metadata } from 'next';
import * as React from 'react';

import { ContactForm } from '../../../components/marketing/contact-form.js';
import { PageHero } from '../../../components/marketing/page-hero.js';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Talk to the DentaBill team. Tell us how many claims your practice follows up on a week and which payers you work with most. We will set up a 20-minute call within one business day.',
  alternates: { canonical: '/contact' },
};

/** /contact: the form sits straight below the title band. */
export default function ContactPage(): React.ReactElement {
  return (
    <main id="main-content">
      <PageHero title="Let’s talk about your practice." />
      <section className="page-container page-section split">
        <div className="reading">
          <p>
            Tell us about the claims you follow up on and the payers you work with. We’ll help you
            see where DentaBill fits into your day.
          </p>
          <p>
            Have a question about security, your BAA, or getting started? Include it in your message
            and our team will follow up.
          </p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
