import './globals.css';

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { headers } from 'next/headers';
import * as React from 'react';

import { Providers } from '../components/providers.js';
import { WebVitalsReporter } from '../components/web-vitals-reporter.js';
import { getServerRequestId, REQUEST_ID_META_NAME } from '../lib/observability/request-id.js';

/**
 * Root layout for every route in `apps/web` — both the unauthenticated
 * marketing site and the authenticated `/dashboard` shell.
 *
 * **Fonts.** Geist and Geist Mono are vendored in `src/fonts` (OFL) and
 * served through next/font/local, so a build never depends on reaching
 * Google Fonts. `display: 'swap'` shows fallback text immediately.
 */
const geist = localFont({
  src: '../fonts/geist-latin.woff2',
  variable: '--font-geist',
  display: 'swap',
  weight: '100 900',
});

const geistMono = localFont({
  src: '../fonts/geist-mono-latin.woff2',
  variable: '--font-geist-mono',
  display: 'swap',
  weight: '100 900',
  preload: false,
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'DentaBill — AI voice agent for dental insurance billing',
    template: '%s · DentaBill',
  },
  description:
    'An AI voice agent built to call dental insurance payers, work the phone menu and bring claim status back to your billing team. Try it today with simulated calls.',
  applicationName: 'DentaBill',
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
  authors: [{ name: 'DentaBill' }],
  keywords: [
    'dental billing',
    'insurance claim follow-up',
    'AI voice agent',
    'dental practice management',
    'claim denial recovery',
  ],
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    type: 'website',
    siteName: 'DentaBill',
    title: 'DentaBill — AI voice agent for dental insurance billing',
    description:
      'Built to call payers, work the phone menu and bring back claim status. Try it today with simulated calls.',
    url: siteUrl,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DentaBill — AI voice agent for dental insurance billing',
    description:
      'Built to call payers, work the phone menu and bring back claim status. Try it today with simulated calls.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
};

/**
 * The mobile browser chrome continues the sky behind the home page.
 */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1f5eff',
  colorScheme: 'light',
};

export default async function RootLayout({
  children,
}: {
  readonly children: React.ReactNode;
}): Promise<React.ReactElement> {
  const requestId = await getServerRequestId();
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/*
         * Embed the per-request id so client-side code can read it via
         * `getClientRequestId()` (lib/observability/request-id.ts) and
         * propagate it on every fetch as `x-request-id`. This makes
         * browser logs, server logs, and downstream traces correlate
         * to the same id.
         */}
        <meta name={REQUEST_ID_META_NAME} content={requestId} />
      </head>
      {/*
       * `suppressHydrationWarning` on <body>: browser extensions
       * (ColorZilla's `cz-shortcut-listen`, Grammarly's `data-gr-*`,
       * Dark Reader's CSS attrs, etc.) inject attributes between SSR
       * and hydration. They don't affect React's tree — only the
       * top-level html/body elements — and React's warning would
       * otherwise surface in dev for any user with these extensions
       * installed. The flag does not hide warnings for our own code
       * because it doesn't propagate to children.
       */}
      <body className="bg-white text-black antialiased" suppressHydrationWarning>
        <WebVitalsReporter />
        <Providers nonce={nonce}>{children}</Providers>
      </body>
    </html>
  );
}
