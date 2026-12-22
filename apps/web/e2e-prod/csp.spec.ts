import { expect, test } from '@playwright/test';

import { API_ORIGIN, CLERK_HOST } from '../playwright.csp.config.js';

const TURNSTILE = 'https://challenges.cloudflare.com';

/** Stands in for clerk-js: loads what the real one loads, then reports back. */
const CLERK_STUB = `(async () => {
  if (window.__clerkStub) return;
  window.__clerkStub = 'started';
  await fetch('https://${CLERK_HOST}/v1/client');
  await fetch('https://abc.protect.clerk.com:8443/check');
  await fetch('${API_ORIGIN}/v1/me');
  const load = (tag, src) => new Promise((resolve, reject) => {
    const node = Object.assign(document.createElement(tag), { src, onload: resolve, onerror: reject });
    document.body.append(node);
  });
  await load('script', '${TURNSTILE}/turnstile/v0/api.js');
  await load('img', 'https://img.clerk.com/avatar.svg');
  await load('iframe', '${TURNSTILE}/widget');
  window.__clerkStub = 'done';
})().catch((error) => { window.__clerkStub = String(error); });`;

const CORS = {
  'access-control-allow-origin': '*',
  'cross-origin-resource-policy': 'cross-origin',
  'cross-origin-embedder-policy': 'require-corp',
};

for (const path of ['/sign-in', '/sign-up']) {
  test(`${path} loads Clerk without a CSP violation`, async ({ page, baseURL }) => {
    const violations: string[] = [];
    page.on('console', (message) => {
      if (/content security policy/i.test(message.text())) violations.push(message.text());
    });
    await page.route(
      (url) => url.origin !== baseURL,
      async (route) => {
        const { pathname, hostname } = new URL(route.request().url());
        if (hostname === CLERK_HOST && pathname.includes('/clerk-js@'))
          return route.fulfill({
            contentType: 'text/javascript',
            headers: CORS,
            body: CLERK_STUB,
          });
        if (pathname.endsWith('.js'))
          return route.fulfill({ contentType: 'text/javascript', headers: CORS, body: '' });
        if (pathname.endsWith('.svg'))
          return route.fulfill({
            contentType: 'image/svg+xml',
            headers: CORS,
            body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
          });
        if (pathname === '/widget')
          return route.fulfill({ contentType: 'text/html', headers: CORS, body: 'ok' });
        return route.fulfill({ json: {}, headers: CORS });
      },
    );

    const response = await page.goto(path);
    expect(response?.headers()['content-security-policy'], 'the policy is enforced').toContain(
      `https://${CLERK_HOST}`,
    );
    await expect
      .poll(() => page.evaluate(() => (window as { __clerkStub?: string }).__clerkStub))
      .toBe('done');
    expect(violations).toEqual([]);
  });
}

test('the policy still refuses scripts and requests from anywhere else', async ({ page }) => {
  await page.route('https://evil.example/**', (route) =>
    route.fulfill({ json: {}, headers: CORS }),
  );
  await page.goto('/privacy');
  const outcome = await page.evaluate(async () => {
    const inline = document.createElement('div');
    inline.innerHTML = '<img src="x" onerror="window.__injected = true">';
    document.body.append(inline);
    const request = await fetch('https://evil.example/x').then(
      () => 'allowed',
      () => 'refused',
    );
    return { request, injected: '__injected' in window };
  });
  expect(outcome).toEqual({ request: 'refused', injected: false });
});
