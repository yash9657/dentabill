import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { POST } from './route.js';

const body = {
  name: 'Alex Garcia',
  email: 'alex@example.com',
  practiceName: 'Sunrise\nDental',
  claimsPerWeek: 'Under 25',
  message: 'We follow up on around eighty claims a week.',
};
let ip = 0;
const send = (): ReturnType<typeof POST> =>
  POST(
    new NextRequest('https://dentabill.test/v1/contact', {
      method: 'POST',
      headers: { 'x-forwarded-for': `10.0.0.${String((ip += 1))}` },
      body: JSON.stringify(body),
    }),
  );
const configure = (): void => {
  vi.stubEnv('RESEND_API_KEY', 'synthetic-key');
  vi.stubEnv('RESEND_FROM_EMAIL', 'site@dentabill.test');
  vi.stubEnv('CONTACT_TO_EMAIL', 'team@dentabill.test');
};

describe('POST /v1/contact', () => {
  const provider = vi.fn<typeof fetch>();
  const log = vi.fn();

  beforeEach(() => {
    vi.stubEnv('NODE_ENV', 'production');
    for (const name of ['RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'CONTACT_TO_EMAIL'])
      vi.stubEnv(name, '');
    vi.stubGlobal('fetch', provider.mockReset());
    vi.spyOn(console, 'error').mockImplementation(log.mockReset());
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('emails the team and can be replied to', async () => {
    configure();
    provider.mockResolvedValue(new Response('{}'));
    expect((await send()).status).toBe(204);
    const [url, init] = provider.mock.calls[0] ?? [];
    expect(url).toBe('https://api.resend.com/emails');
    expect(JSON.parse(init?.body as string)).toMatchObject({
      to: ['team@dentabill.test'],
      reply_to: 'alex@example.com',
      subject: 'DentaBill contact: Sunrise Dental',
    });
  });

  it.each([
    ['rejects it', () => Promise.resolve(new Response('no', { status: 422 }))],
    ['is unreachable', () => Promise.reject(new Error('offline'))],
  ])('reports a failure when the provider %s', async (_case, reply) => {
    configure();
    provider.mockImplementation(reply);
    expect((await send()).status).toBe(503);
  });

  it('never claims success in production without a mailbox, and logs no contact details', async () => {
    expect((await send()).status).toBe(503);
    expect(provider).not.toHaveBeenCalled();
    expect(log).toHaveBeenCalledOnce();
    expect(JSON.stringify(log.mock.calls)).not.toContain('alex@example.com');
  });

  it('accepts without sending outside production', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    expect((await send()).status).toBe(204);
    expect(provider).not.toHaveBeenCalled();
  });
});
