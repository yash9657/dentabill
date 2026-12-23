import Link from 'next/link';
import * as React from 'react';

import { Wordmark } from './wordmark.js';

/**
 * Marketing footer. Multi-column links and a copyright row on the navy
 * surface; `.marketing-footer` in globals.css sets the light text.
 *
 * The link map below is the canonical source for the footer columns;
 * adding a marketing page in P2-T19 → T26 means adding a row here at
 * the same time so the page is reachable from every other page.
 *
 * `<footer role="contentinfo">` is the implicit role for `<footer>`
 * when it's a top-level landmark, but we name the columns with
 * `<h2 className="sr-only">` headings so the screen-reader landmark
 * navigation announces meaningful section titles instead of "footer
 * navigation 1, 2, 3".
 */
const FOOTER_COLUMNS: readonly {
  readonly heading: string;
  readonly links: readonly { readonly href: string; readonly label: string }[];
}[] = [
  {
    heading: 'Product',
    links: [
      { href: '/pricing', label: 'Pricing' },
      { href: '/security', label: 'Security' },
      { href: '/faq', label: 'FAQ' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy' },
      { href: '/terms', label: 'Terms' },
      { href: '/security', label: 'BAA & sub-processors' },
    ],
  },
];

export function MarketingFooter(): React.ReactElement {
  const year = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="marketing-footer">
      <div className="page-container grid gap-12 py-16 lg:grid-cols-[1.5fr_2fr_1fr] lg:gap-16">
        <div className="space-y-4">
          <Link href="/" aria-label="DentaBill home" className="rounded-sm">
            <Wordmark size="lg" className="text-white" />
          </Link>
          <p className="text-caption max-w-sm text-balance">
            An AI voice agent built to call dental insurance payers and bring claim status back to
            your billing team. Calls are simulated today.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
          {FOOTER_COLUMNS.map(({ heading, links }) => (
            <div key={heading}>
              <h2 className="text-caption mb-4 font-semibold">{heading}</h2>
              <ul className="space-y-2">
                {links.map(({ href, label }) => (
                  <li key={`${heading}-${href}-${label}`}>
                    <Link href={href} className="text-caption">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div>
          <h2 className="text-caption mb-4 font-semibold">Questions?</h2>
          <Link href="/contact" className="text-caption font-medium underline">
            Talk to our team
          </Link>
        </div>
      </div>

      <div className="border-t border-white/25">
        <div className="text-caption page-container flex flex-col items-start gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} DentaBill. All rights reserved.</p>
          <p>Please use made-up patient data until live calling opens.</p>
        </div>
      </div>
    </footer>
  );
}
