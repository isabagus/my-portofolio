'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/providers/language-provider';
import { ImagePreview } from '@/components/ui/image-preview';
import { portfolioContent } from '@/data/content';

export function ProjectsDirectory() {
  const { t, pick } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-[70ch] border-b-2 border-[var(--tinta)] pb-6">
        <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold text-[var(--tinta)]">
          {t.projects.allTitle}
        </h1>
        <p className="mt-2 text-base text-[var(--abu-sekunder)]">{t.projects.subheading}</p>
      </header>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {portfolioContent.projects.map((project) => (
          <article
            key={project.slug}
            className="overflow-hidden rounded-[24px] border border-[var(--garis-halus)] bg-[var(--faceplate-raised)]"
          >
            <ImagePreview
              src={project.image?.src ?? null}
              alt={project.image ? pick(project.image.alt) : project.title}
              triggerLabel={t.projects.viewImage}
              placeholderLabel={t.projects.previewUnavailable}
              closeLabel={t.certificates.closeImage}
              compact
            />

            <div className="space-y-4 p-4 sm:p-5">
              <p className="text-sm font-semibold text-[var(--abu-sekunder)]">
                {project.year} — {project.stackSummary}
              </p>
              <div>
                <h2 className="text-2xl font-bold text-[var(--tinta)]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-[var(--kabel-oranye)] hover:underline"
                  >
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[var(--tinta)]">
                  {pick(project.overview)}
                </p>
              </div>
              <dl className="grid gap-4 border-t border-[var(--garis-halus)] pt-4">
                <div>
                  <dt className="text-xs font-semibold text-[var(--abu-sekunder)]">
                    {t.projects.problemLabel}
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--tinta)]">{pick(project.problem)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[var(--abu-sekunder)]">
                    {t.projects.roleLabel}
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--tinta)]">{pick(project.role)}</dd>
                </div>
              </dl>
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex min-h-[44px] items-center font-semibold text-[var(--tinta)] underline hover:text-[var(--kabel-oranye)]"
              >
                {t.projects.detailButton}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
