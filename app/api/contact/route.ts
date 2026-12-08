import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/contact-schema';
import { contactConfiguration, deliverContact } from '@/lib/contact-email';
import { siteUrl } from '@/data/profile';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BYTES = 16_384;
const WINDOW = 60_000;
const buckets = new Map<string, { hits: number; expires: number }>();

function allowed(key: string, limit: number) {
  const now = Date.now();
  for (const [id, bucket] of buckets) if (bucket.expires <= now) buckets.delete(id);
  const entry = buckets.get(key);
  if (entry) {
    if (entry.hits >= limit) return false;
    entry.hits += 1;
    return true;
  }
  if (buckets.size >= 4096) {
    const oldest = buckets.keys().next().value;
    if (oldest !== undefined) buckets.delete(oldest);
  }
  buckets.set(key, { hits: 1, expires: now + WINDOW });
  return true;
}

function json(data: object, status: number) {
  return NextResponse.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store', ...(status === 429 ? { 'Retry-After': '60' } : {}) },
  });
}

export async function POST(request: Request) {
  const format = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (format !== 'application/json') return json({ error: 'Expected a JSON request.' }, 415);

  const origin = request.headers.get('origin');
  const requestUrl = new URL(request.url);
  const host = request.headers.get('host');
  const forwardedProto = request.headers.get('x-forwarded-proto')?.split(',')[0].trim().toLowerCase();
  const proto = forwardedProto === 'http' || forwardedProto === 'https' ? `${forwardedProto}:` : requestUrl.protocol;
  const hostOrigin = host ? `${proto}//${host}` : undefined;
  if (origin && origin !== requestUrl.origin && origin !== hostOrigin && origin !== siteUrl()?.origin) {
    return json({ error: 'This form only accepts requests from the portfolio.' }, 403);
  }

  const forwarded = request.headers.get('x-vercel-forwarded-for')
    || request.headers.get('cf-connecting-ip')
    || request.headers.get('x-real-ip')
    || request.headers.get('x-forwarded-for');
  const remoteIp = forwarded?.split(',')[0].trim();
  const networkKey = remoteIp
    ? createHash('sha256').update(remoteIp).digest('hex')
    : 'local';
  if (!allowed(`network:${networkKey}`, remoteIp ? 12 : 40)) {
    return json({ error: 'Too many messages. Please wait a minute and try again.' }, 429);
  }
  if (Number(request.headers.get('content-length')) > MAX_BYTES) return json({ error: 'Message is too large.' }, 413);

  const reader = request.body?.getReader();
  if (!reader) return json({ error: 'Enter your contact information and message.' }, 400);
  const decoder = new TextDecoder();
  let content = '';
  let size = 0;
  let body: unknown;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return json({ error: 'Message is too large.' }, 413);
      }
      content += decoder.decode(value, { stream: true });
    }
    body = JSON.parse(content + decoder.decode());
  } catch {
    return json({ error: 'Invalid request body.' }, 400);
  }

  const payload = contactSchema.safeParse(body);
  if (!payload.success) return json({ error: 'Check your name, email address, subject and message.' }, 400);
  const config = contactConfiguration();
  if (!config) return json({ error: 'Your message is ready to send — choose Gmail, your Email App, or Copy below.' }, 503);

  const key = createHash('sha256').update(payload.data.email.toLowerCase()).digest('hex');
  if (!allowed(`email:${key}`, 4)) return json({ error: 'Please wait a minute before sending another message.' }, 429);

  try {
    if (await deliverContact(payload.data, config)) return json({ ok: true }, 201);
    return json({ error: 'The message could not be sent. Please try again later.' }, 502);
  } catch {
    return json({ error: 'The message could not be sent. Please try again later.' }, 502);
  }
}
