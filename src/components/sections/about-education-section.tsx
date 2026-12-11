'use client';

import { useLanguage } from '@/components/providers/language-provider';
import { portfolioContent } from '@/data/content';

export function AboutEducationSection() {
  const { t, pick } = useLanguage();
  const { profile, education } = portfolioContent;

  return (
    <section id="tentang" className="scroll-mt-16 bg-[var(--faceplate)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative border-b-2 border-[var(--tinta)] py-14 pl-5 sm:py-20 sm:pl-10">
          <span
            aria-hidden="true"
            className="utp-cable-line absolute bottom-0 left-0 top-0 w-[3px] bg-[var(--kabel-oranye)] sm:w-[4px]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[3px] top-16 h-[9px] w-[9px] bg-[var(--kabel-oranye)] sm:top-22 sm:h-[10px] sm:w-[10px]"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Kolom kiri: Tentang saya (maks 4 kalimat) */}
            <div className="max-w-[70ch] space-y-4 lg:col-span-7">
              <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight text-[var(--tinta)]">
                {t.about.heading}
              </h2>
              <div className="space-y-4">
                {pick(profile.aboutParagraphs).map((paragraph, idx) => (
                  <p key={idx} className="text-base leading-[1.65] text-[var(--tinta)]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Kolom kanan: Pendidikan (fakta tanpa ikon wisuda dan tanpa IPK) */}
            <div className="space-y-4 lg:col-span-5">
              <h3 className="border-b-2 border-[var(--tinta)] pb-2 text-lg font-bold text-[var(--tinta)]">
                {t.about.educationHeading}
              </h3>

              <div className="divide-y divide-[var(--garis-halus)]">
                {education.map((edu) => (
                  <article key={edu.id} className="py-4 first:pt-1 last:pb-0">
                    <h4 className="text-base font-bold text-[var(--tinta)]">{edu.institution}</h4>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--tinta)]">
                      {pick(edu.program)}
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--abu-sekunder)]">{pick(edu.period)}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--abu-sekunder)]">
                      {pick(edu.note)}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
