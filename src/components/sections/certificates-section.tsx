'use client';

import { useLanguage } from '@/components/providers/language-provider';
import { ImagePreview } from '@/components/ui/image-preview';
import { portfolioContent } from '@/data/content';

export function CertificatesSection() {
  const { t, pick } = useLanguage();

  return (
    <section id="sertifikat" className="scroll-mt-16 bg-[var(--faceplate)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative py-12 pl-5 sm:py-16 sm:pl-10">
          <span
            aria-hidden="true"
            className="utp-cable-line absolute bottom-0 left-0 top-0 w-[3px] bg-[var(--kabel-oranye)] sm:w-[4px]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[3px] top-14 h-[9px] w-[9px] bg-[var(--kabel-oranye)] sm:top-18 sm:h-[10px] sm:w-[10px]"
          />

          <div className="max-w-[70ch] space-y-2 pb-6">
            <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight text-[var(--tinta)]">
              {t.certificates.heading}
            </h2>
            <p className="text-base text-[var(--abu-sekunder)]">{t.certificates.subheading}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioContent.certificates.map((cert) => (
              <article
                key={cert.id}
                className="overflow-hidden rounded-[24px] border border-[var(--garis-halus)] bg-[var(--faceplate-raised)]"
              >
                <ImagePreview
                  src={cert.image?.src ?? null}
                  alt={cert.image ? pick(cert.image.alt) : cert.title}
                  triggerLabel={t.certificates.viewImage}
                  placeholderLabel={t.certificates.previewUnavailable}
                  closeLabel={t.certificates.closeImage}
                  compact
                  imageFit="contain"
                />

                <div className="space-y-3 p-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold leading-snug text-[var(--tinta)]">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-[var(--abu-sekunder)]">
                      {cert.issuer} ({cert.year})
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--tinta)]">{pick(cert.note)}</p>
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--tinta)] underline hover:text-[var(--kabel-oranye)]"
                    >
                      {t.certificates.verifyLink}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
