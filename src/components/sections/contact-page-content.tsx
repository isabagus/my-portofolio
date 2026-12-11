'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/components/providers/language-provider';
import { Button } from '@/components/ui/button';
import { portfolioContent } from '@/data/content';

export function ContactPageContent({ emailConfigured }: { emailConfigured: boolean }) {
  const { t } = useLanguage();
  const { profile } = portfolioContent;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || t.contact.errorFallback);
        return;
      }

      setStatus('success');
      setFeedback(t.contact.successMessage);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(t.contact.errorFallback);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--tinta)] underline hover:text-[var(--kabel-oranye)]"
      >
        {t.projects.backHome}
      </Link>

      <header className="mt-4 max-w-[70ch] border-b-2 border-[var(--tinta)] pb-6">
        <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--tinta)]">
          {t.contact.heading}
        </h1>
        {profile.email ? (
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 inline-block break-all text-lg font-bold text-[var(--tinta)] underline decoration-[var(--kabel-oranye)] decoration-2"
          >
            {profile.email}
          </a>
        ) : (
          <p className="mt-2 text-sm text-[var(--abu-sekunder)]">{t.contact.todoContactNote}</p>
        )}
      </header>

      <section className="mt-8 border-2 border-[var(--tinta)] bg-[var(--faceplate-raised)] p-5 sm:p-8">
        <h2 className="text-xl font-bold text-[var(--tinta)]">{t.contact.formTitle}</h2>
        <p className="mt-1 text-sm text-[var(--abu-sekunder)]">{t.contact.formSubtitle}</p>

        {!emailConfigured && (
          <p className="mt-4 border-l-2 border-[var(--kabel-oranye)] pl-3 text-sm text-[var(--tinta)]">
            {t.contact.formNotConfiguredNotice}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-semibold text-[var(--tinta)]"
              >
                {t.contact.nameLabel}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contact.namePlaceholder}
                className="mt-1.5 min-h-[44px] w-full rounded-[4px] border-2 border-[var(--tinta)] bg-[var(--faceplate)] px-3 py-2 text-base text-[var(--tinta)]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-semibold text-[var(--tinta)]"
              >
                {t.contact.emailInputLabel}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.contact.emailPlaceholder}
                className="mt-1.5 min-h-[44px] w-full rounded-[4px] border-2 border-[var(--tinta)] bg-[var(--faceplate)] px-3 py-2 text-base text-[var(--tinta)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-sm font-semibold text-[var(--tinta)]"
            >
              {t.contact.subjectLabel}
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              minLength={3}
              maxLength={150}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={t.contact.subjectPlaceholder}
              className="mt-1.5 min-h-[44px] w-full rounded-[4px] border-2 border-[var(--tinta)] bg-[var(--faceplate)] px-3 py-2 text-base text-[var(--tinta)]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-semibold text-[var(--tinta)]"
            >
              {t.contact.messageLabel}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              minLength={10}
              maxLength={2000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contact.messagePlaceholder}
              className="mt-1.5 w-full rounded-[4px] border-2 border-[var(--tinta)] bg-[var(--faceplate)] px-3 py-2 text-base text-[var(--tinta)]"
            />
          </div>

          {status === 'success' && (
            <p
              role="status"
              className="border-2 border-[var(--kabel-oranye)] bg-[var(--faceplate)] p-3 text-sm font-semibold text-[var(--tinta)]"
            >
              {feedback}
            </p>
          )}

          {status === 'error' && (
            <p
              role="alert"
              className="border-2 border-[var(--tinta)] bg-[var(--faceplate)] p-3 text-sm text-[var(--tinta)]"
            >
              {feedback}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            disabled={status === 'submitting' || !emailConfigured}
          >
            {status === 'submitting' ? t.contact.sendingButton : t.contact.sendButton}
          </Button>
        </form>
      </section>
    </div>
  );
}
