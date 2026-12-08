'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { profile } from '@/data/profile';
import { contactSchema } from '@/lib/contact-schema';
import type { ContactMessage } from '@/lib/contact-schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import styles from './contact.module.scss';

const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', type: 'text', max: 100 },
  { name: 'email', label: 'Email address', autoComplete: 'email', type: 'email', max: 254 },
  { name: 'subject', label: 'Subject', autoComplete: 'off', type: 'text', max: 120 },
] as const;

type FeedbackState = {
  status: 'sent' | 'error' | 'handoff';
  text: string;
  gmailHref?: string;
  mailtoHref?: string;
  plainCopy?: string;
};

export function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactMessage>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', subject: '', message: '', website: '' },
  });
  const [feedback, setFeedback] = useState<FeedbackState>();
  const [copied, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copyTimerRef = useRef<number>(0);

  useEffect(() => () => {
    window.clearTimeout(copyTimerRef.current);
  }, []);

  async function submit(values: ContactMessage) {
    setFeedback(undefined);
    setCopied('idle');
    const subjectLine = `[Portfolio] ${values.subject}`;
    const bodyText = `Hi Arshil,\n\n${values.message}\n\nBest regards,\n${values.name} (${values.email})`;
    const mailtoHref = profile.email
      ? `mailto:${profile.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`
      : undefined;
    const gmailHref = profile.email
      ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`
      : undefined;
    const plainCopy = profile.email
      ? `To: ${profile.email}\nSubject: ${subjectLine}\n\n${bodyText}`
      : bodyText;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(12000),
      });
      const result = await response.json().catch(() => ({})) as { ok?: boolean; error?: string };
      if (response.ok && result.ok) {
        reset();
        setFeedback({ status: 'sent', text: 'Your message has been sent.' });
      } else if (response.status === 503) {
        setFeedback({
          status: 'handoff',
          text: result.error || 'Your message is ready to send — choose Gmail, your Email App, or Copy below.',
          gmailHref,
          mailtoHref,
          plainCopy,
        });
      } else {
        setFeedback({
          status: 'error',
          text: result.error || 'Could not send your message. Please try again.',
        });
      }
    } catch {
      setFeedback({
        status: 'handoff',
        text: 'Could not reach the message service right now. You can retry, or send directly via Gmail, your Email App, or Copy below.',
        gmailHref,
        mailtoHref,
        plainCopy,
      });
    }
  }

  const copyMessage = async () => {
    if (!feedback?.plainCopy) return;
    if (!navigator.clipboard) {
      setCopied('failed');
      return;
    }
    try {
      await navigator.clipboard.writeText(feedback.plainCopy);
      setCopied('copied');
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied('idle'), 2500);
    } catch {
      setCopied('failed');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(submit)} noValidate>
      <div className={styles.fields}>
        {fields.map(({ name, label, autoComplete, type, max }) => <div key={name}>
          <label htmlFor={`message-${name}`}>{label}</label>
          <Input id={`message-${name}`} type={type} autoComplete={autoComplete} maxLength={max} required
            aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `error-${name}` : undefined} {...register(name)} />
          {errors[name] && <p className={styles.fieldError} id={`error-${name}`}>{errors[name]?.message}</p>}
        </div>)}
        <div>
          <label htmlFor="message-body">Message</label>
          <Textarea id="message-body" rows={5} maxLength={2500} required aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined} {...register('message')} />
          {errors.message && <p className={styles.fieldError} id="error-message">{errors.message.message}</p>}
        </div>
      </div>
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="message-website">Leave this field empty</label>
        <input id="message-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>
      <div className={styles.formActions}>
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Sending…' : 'Send message'} <ArrowUpRight size={16} aria-hidden="true" />
        </Button>
      </div>
      <p className={styles.feedback} data-status={feedback?.status} role="status" aria-live="polite">{feedback?.text}</p>
      {feedback?.status === 'handoff' && (
        <div className={styles.handoffActions}>
          {feedback.gmailHref && (
            <a className="pill primary" href={feedback.gmailHref} target="_blank" rel="noopener noreferrer">
              <Mail size={15} aria-hidden="true" /> Send via Gmail <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {feedback.mailtoHref && (
            <a className="pill outline" href={feedback.mailtoHref}>
              Open Email App <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {feedback.plainCopy && (
            <button type="button" className="pill outline" onClick={copyMessage}>
              {copied === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {copied === 'copied' ? 'Copied!' : copied === 'failed' ? 'Clipboard unavailable' : 'Copy message'}
            </button>
          )}
        </div>
      )}
    </form>
  );
}
