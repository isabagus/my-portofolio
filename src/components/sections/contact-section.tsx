'use client';

import { useState } from 'react';
import { useLanguage } from '@/components/providers/language-provider';
import { ButtonLink } from '@/components/ui/button';
import { portfolioContent } from '@/data/content';

export function ContactSection() {
  const { t, pick } = useLanguage();
  const { profile } = portfolioContent;
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section id="kontak" className="scroll-mt-16 bg-[var(--faceplate)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative py-14 pl-5 sm:py-20 sm:pl-10">
          <span
            aria-hidden="true"
            className="utp-cable-line absolute left-0 top-0 h-16 w-[3px] bg-[var(--kabel-oranye)] sm:h-22 sm:w-[4px]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[3px] top-16 h-[9px] w-[9px] bg-[var(--kabel-oranye)] sm:top-22 sm:h-[10px] sm:w-[10px]"
          />

          <div className="max-w-[70ch] space-y-6">
            <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight text-[var(--tinta)]">
              {t.contact.heading}
            </h2>

            {profile.email ? (
              <div className="space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="block break-all text-[clamp(1.25rem,3vw,2.25rem)] font-bold text-[var(--tinta)] underline decoration-[var(--kabel-oranye)] decoration-2 underline-offset-4 hover:text-[var(--kabel-oranye)]"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[44px] rounded-[4px] border-2 border-[var(--tinta)] px-4 py-2 text-sm font-semibold text-[var(--tinta)] hover:border-[var(--kabel-oranye)]"
                >
                  {copied ? t.contact.copiedEmail : t.contact.copyEmail}
                </button>
              </div>
            ) : (
              <p className="border-l-2 border-[var(--tinta)] pl-4 text-sm text-[var(--abu-sekunder)]">
                {t.contact.todoContactNote}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-1">
              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-base font-semibold text-[var(--tinta)] underline hover:text-[var(--kabel-oranye)]"
                >
                  {t.contact.githubLabel}
                </a>
              )}
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-base font-semibold text-[var(--tinta)] underline hover:text-[var(--kabel-oranye)]"
                >
                  {t.contact.linkedinLabel}
                </a>
              )}
              {profile.cvUrl && (
                <ButtonLink href={profile.cvUrl} variant="primary" external>
                  {t.contact.downloadCv}
                </ButtonLink>
              )}
              <ButtonLink href="/contact" variant={profile.cvUrl ? 'outline' : 'primary'}>
                {t.contact.sendForm}
              </ButtonLink>
            </div>

            <p className="text-base leading-relaxed text-[var(--abu-sekunder)]">
              {pick(profile.closingNote)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
