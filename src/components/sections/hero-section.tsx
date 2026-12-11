'use client';

import { useLanguage } from '@/components/providers/language-provider';
import { ButtonLink } from '@/components/ui/button';
import { portfolioContent } from '@/data/content';

export function HeroSection() {
  const { t, pick } = useLanguage();
  const { profile } = portfolioContent;

  return (
    <section id="top" className="bg-[var(--faceplate)]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid min-h-[620px] overflow-hidden rounded-[32px] bg-[var(--faceplate-raised)] lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-7 lg:px-16 lg:py-20">
            <div className="max-w-[720px] space-y-7">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--abu-sekunder)]">
                {pick(profile.studentStatus)}
              </p>
              <h1 className="text-[clamp(3rem,7vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.06em] text-[var(--tinta)]">
                {profile.name}
              </h1>
              <p className="max-w-[650px] text-xl leading-[1.55] text-[var(--tinta)] sm:text-2xl">
                {pick(profile.specificSentence)}
              </p>
              <div className="space-y-1.5 text-sm sm:text-base">
                <p className="font-semibold text-[var(--tinta)]">
                  {pick(profile.seekingPositions)}
                </p>
                <p className="text-[var(--abu-sekunder)]">{pick(profile.availability)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink href="/#projek" variant="primary" className="w-full sm:w-auto">
                  {t.hero.viewProjects}
                </ButtonLink>
                {profile.cvUrl ? (
                  <ButtonLink
                    href={profile.cvUrl}
                    variant="outline"
                    external
                    className="w-full sm:w-auto"
                  >
                    {t.hero.downloadCv}
                  </ButtonLink>
                ) : (
                  <ButtonLink href="/#kontak" variant="outline" className="w-full sm:w-auto">
                    {t.hero.downloadCv}
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>

          <aside className="flex min-h-[360px] items-end p-5 lg:col-span-5 lg:min-h-full lg:p-8">
            <div className="w-full rounded-[24px] bg-[var(--tinta)] p-6 text-[var(--faceplate)] sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--abu-gelap-sekunder)]">
                Portfolio focus
              </p>
              <div className="mt-12 grid grid-cols-2 gap-3">
                {['Web development', 'Network', 'Backend', 'Infrastructure'].map((item) => (
                  <div key={item} className="min-h-24 rounded-[18px] border border-white/15 p-4">
                    <span className="text-sm font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
