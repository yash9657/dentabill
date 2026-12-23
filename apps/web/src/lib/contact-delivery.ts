import type { ContactFormValues } from './contact-schema.js';

export interface ContactDeliveryConfig {
  readonly apiKey: string;
  readonly from: string;
  readonly to: string;
}

/** Null until every setting is present, so the form never claims a delivery that cannot happen. */
export function contactDeliveryConfig(
  env: Readonly<Record<string, string | undefined>>,
): ContactDeliveryConfig | null {
  const apiKey = env.RESEND_API_KEY;
  const from = env.RESEND_FROM_EMAIL;
  const to = env.CONTACT_TO_EMAIL;
  return apiKey && from && to ? { apiKey, from, to } : null;
}

/** Emails one contact message to the team. Returns whether the provider accepted it. */
export async function deliverContactMessage(
  config: ContactDeliveryConfig,
  message: ContactFormValues,
): Promise<boolean> {
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${config.apiKey}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: message.email,
        subject: `DentaBill contact: ${message.practiceName.replace(/\s+/g, ' ')}`,
        text: [
          `Name: ${message.name}`,
          `Email: ${message.email}`,
          `Practice: ${message.practiceName}`,
          `Claims per week: ${message.claimsPerWeek}`,
          '',
          message.message,
        ].join('\n'),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
