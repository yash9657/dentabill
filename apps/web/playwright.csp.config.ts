import { defineConfig, devices } from '@playwright/test';

/**
 * Checks sign-in against a production build, where the CSP is enforced.
 * `next dev` only reports violations, so the main suite cannot catch them.
 *
 * The keys are made up. A live-style key avoids the redirect to Clerk that
 * development instances make, and the test answers for that host itself.
 */
export const CLERK_HOST = 'clerk.csp-check.dev';
export const API_ORIGIN = 'https://api.csp-check.dev';
const PORT = 3090;

export default defineConfig({
  testDir: './e2e-prod',
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: `http://localhost:${String(PORT)}` },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `pnpm exec next build && pnpm exec next start --port ${String(PORT)}`,
    url: `http://localhost:${String(PORT)}/robots.txt`,
    reuseExistingServer: false,
    timeout: 300_000,
    env: {
      NODE_ENV: 'production',
      NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: `pk_live_${btoa(`${CLERK_HOST}$`)}`,
      CLERK_SECRET_KEY: `sk_live_${'0'.repeat(40)}`,
      NEXT_PUBLIC_API_URL: API_ORIGIN,
    },
  },
});
