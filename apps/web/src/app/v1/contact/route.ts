import { NextResponse, type NextRequest } from 'next/server';

import { contactDeliveryConfig, deliverContactMessage } from '../../../lib/contact-delivery.js';
import { ContactFormSchema } from '../../../lib/contact-schema.js';
import { recordHit, type RateLimitConfig } from '../../../lib/rate-limit-memory.js';

/**
 * `POST /v1/contact` — same-origin contact form sink.
 *
 * Validates the body against the shared Zod schema (so the same
 * messages surface client-side and server-side), rate-limits per
 * source IP (5 messages per IP per hour), emails the message to the
 * team through Resend, and acks 204 only once it was accepted.
 *
 * Production answers 503 when RESEND_API_KEY, RESEND_FROM_EMAIL or
 * CONTACT_TO_EMAIL is missing, because the form promises a reply. Dev
 * and tests skip the email and ack.
 *
 * Failure modes return application/json with `{ message }` so the
 * client can surface the message inline. Validation errors collapse
 * the field map into a single message — the client's copy of the
 * Zod schema already renders per-field errors at submit time, so a
 * 400 from the server only fires when the client is bypassed.
 */
const RATE_LIMIT: RateLimitConfig = { windowMs: 60 * 60 * 1000, max: 5 };

function getClientIp(request: NextRequest): string {
  // The CSP middleware doesn't normalise these — pick the first
  // forwarded value if present (deployed behind a proxy), otherwise
  // fall back to the direct connection or a sentinel.
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() ?? 'unknown';
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const ip = getClientIp(request);
  const limit = recordHit(ip, RATE_LIMIT);
  if (!limit.ok) {
    return NextResponse.json(
      {
        message: `Too many submissions from this network. Try again in ${String(Math.ceil(limit.retryAfterSeconds / 60))} minutes.`,
      },
      {
        status: 429,
        headers: { 'retry-after': String(limit.retryAfterSeconds) },
      },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ message: 'Body must be JSON.' }, { status: 400 });
  }

  const parsed = ContactFormSchema.safeParse(raw);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { message: firstIssue?.message ?? 'Invalid form submission.' },
      { status: 400 },
    );
  }

  const delivery = contactDeliveryConfig(process.env);
  const canPretend = !delivery && process.env.NODE_ENV !== 'production';
  const delivered = delivery ? await deliverContactMessage(delivery, parsed.data) : canPretend;
  if (!delivered) {
    // The message itself stays out of the log: it holds a person's contact details.
    console.error(
      JSON.stringify({
        level: 'error',
        event: 'contact-form-undelivered',
        reason: delivery ? 'provider-rejected' : 'not-configured',
        receivedAt: new Date().toISOString(),
      }),
    );
    return NextResponse.json(
      { message: 'We could not send your message just now. Please try again later.' },
      { status: 503 },
    );
  }

  return new NextResponse(null, { status: 204 });
}
