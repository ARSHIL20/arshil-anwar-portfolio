import { expect, test } from '@playwright/test';
import { contactConfiguration, deliverContact } from '../lib/contact-email';

test('provider acceptance, rejection and configuration are reported accurately', async () => {
  const config = {
    key: 'mock-key',
    from: 'Portfolio <sender@example.com>',
    to: 'owner@example.com',
  };
  const message = { name: 'Test Visitor', email: 'test@example.com', subject: 'Project', message: 'A sample testing message.' };
  const original = globalThis.fetch;
  try {
    let requestBody: string | undefined;
    globalThis.fetch = async (_, input) => {
      requestBody = typeof input?.body === 'string' ? input.body : undefined;
      return Response.json({ id: 'accepted-by-mock-provider' }, { status: 201 });
    };
    expect(await deliverContact(message, config)).toBe(true);
    expect(JSON.parse(requestBody || '{}')).toMatchObject({ to: ['owner@example.com'], reply_to: 'test@example.com' });

    globalThis.fetch = async () => Response.json({ message: 'provider rejected message' }, { status: 400 });
    expect(await deliverContact(message, config)).toBe(false);
    globalThis.fetch = async () => Response.json({});
    expect(await deliverContact(message, config)).toBe(false);
    expect(contactConfiguration({ NODE_ENV: 'test' })).toBeUndefined();
  } finally {
    globalThis.fetch = original;
  }
});
