import type { ContactMessage } from './contact-schema';

export type ContactConfig =
  | { provider?: 'resend'; key: string; from: string; to: string }
  | { provider: 'web3forms'; accessKey: string };

export function contactConfiguration(environment: NodeJS.ProcessEnv = process.env): ContactConfig | undefined {
  const { RESEND_API_KEY: key, CONTACT_FROM_EMAIL: from, CONTACT_TO_EMAIL: to, WEB3FORMS_ACCESS_KEY: accessKey } = environment;
  if (key && from && to) return { provider: 'resend', key, from, to };
  if (accessKey) return { provider: 'web3forms', accessKey };
  return undefined;
}

export async function deliverContact(
  message: ContactMessage,
  config: ContactConfig,
) {
  if ('accessKey' in config) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        access_key: config.accessKey,
        name: message.name,
        email: message.email,
        subject: `[Portfolio] ${message.subject}`,
        message: message.message,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return false;
    const payload = await response.json() as { success?: boolean };
    return payload.success === true;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${config.key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: message.email,
      subject: `[Portfolio] ${message.subject}`,
      text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) return false;
  const payload = await response.json() as { id?: string };
  return typeof payload.id === 'string' && payload.id.length > 0;
}
