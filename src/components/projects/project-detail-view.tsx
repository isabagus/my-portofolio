'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/providers/language-provider';
import { ImagePreview } from '@/components/ui/image-preview';
import type { ProjectEntry } from '@/types/portfolio';

export function ProjectDetailView({ project }: { project: ProjectEntry }) {
  const { t, pick } = useLanguage();

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <Link
        href="/#projek"
        className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--tinta)] underline hover:text-[var(--kabel-oranye)]"
      >
        {t.projects.backHome}
      </Link>

      <header className="mt-4 border-b-2 border-[var(--tinta)] pb-8">
        <p className="text-sm font-semibold text-[var(--abu-sekunder)]">{project.year}</p>
        <h1 className="mt-2 text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-[var(--tinta)]">
          {project.title}
        </h1>
        <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-[var(--tinta)]">
          {pick(project.overview)}
        </p>

        {(project.links.demo || project.links.repo || project.links.docs) && (
          <div className="mt-5 flex flex-wrap gap-4">
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-[4px] bg-[var(--kabel-oranye)] px-4 py-2 text-sm font-semibold text-white"
              >
                {t.projects.demoLink}
              </a>
            )}
            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-[4px] border-2 border-[var(--tinta)] px-4 py-2 text-sm font-semibold text-[var(--tinta)] hover:border-[var(--kabel-oranye)]"
              >
                {t.projects.repoLink}
              </a>
            )}
            {project.links.docs && (
              <a
                href={project.links.docs}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-[4px] border-2 border-[var(--tinta)] px-4 py-2 text-sm font-semibold text-[var(--tinta)] hover:border-[var(--kabel-oranye)]"
              >
                {t.projects.docsLink}
              </a>
            )}
          </div>
        )}
      </header>

      {project.image && (
        <div className="mt-8 max-w-2xl">
          <ImagePreview
            src={project.image.src}
            alt={pick(project.image.alt)}
            triggerLabel={t.projects.viewImage}
            closeLabel={t.certificates.closeImage}
          />
        </div>
      )}

      <div className="mt-8 space-y-10">
        <dl className="grid gap-6 border-b-2 border-[var(--tinta)] pb-8 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold text-[var(--abu-sekunder)]">
              {t.projects.problemLabel}
            </dt>
            <dd className="mt-1.5 text-base leading-relaxed text-[var(--tinta)]">
              {pick(project.problem)}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-[var(--abu-sekunder)]">
              {t.projects.roleLabel}
            </dt>
            <dd className="mt-1.5 text-base leading-relaxed text-[var(--tinta)]">
              {pick(project.role)}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-[var(--abu-sekunder)]">
              {t.projects.stackLabel}
            </dt>
            <dd className="mt-1.5 text-base text-[var(--tinta)]">{project.stack.join(', ')}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-[var(--abu-sekunder)]">
              {t.projects.resultLabel}
            </dt>
            <dd className="mt-1.5 text-base leading-relaxed text-[var(--tinta)]">
              {pick(project.result)}
            </dd>
          </div>
        </dl>

        {project.commandSnippet && (
          <section className="space-y-2">
            <h2 className="text-base font-bold text-[var(--tinta)]">
              {pick(project.commandSnippet.label)}
            </h2>
            <pre className="overflow-x-auto border-2 border-[var(--tinta)] bg-[var(--tinta)] p-4 text-sm text-[var(--faceplate)]">
              <code>{project.commandSnippet.code}</code>
            </pre>
          </section>
        )}

        <section className="max-w-[70ch] space-y-3">
          <h2 className="text-xl font-bold text-[var(--tinta)]">
            {t.projects.implementationLabel}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--tinta)]">
            {pick(project.implementation).map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="max-w-[70ch] space-y-4">
          <h2 className="text-xl font-bold text-[var(--tinta)]">{t.projects.challengesLabel}</h2>
          <div className="space-y-4">
            {project.challenges.map((item, idx) => (
              <div
                key={idx}
                className="border-l-2 border-[var(--kabel-oranye)] bg-[var(--faceplate-raised)] p-4"
              >
                <p className="text-xs font-semibold text-[var(--abu-sekunder)]">
                  {t.projects.challengeItem}
                </p>
                <p className="mt-1 text-base text-[var(--tinta)]">{pick(item.challenge)}</p>
                <p className="mt-3 text-xs font-semibold text-[var(--abu-sekunder)]">
                  {t.projects.solutionItem}
                </p>
                <p className="mt-1 text-base text-[var(--tinta)]">{pick(item.solution)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-[70ch] space-y-2 border-t-2 border-[var(--tinta)] pt-6">
          <h2 className="text-base font-bold text-[var(--tinta)]">{t.projects.limitationsLabel}</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--abu-sekunder)]">
            {pick(project.limitations).map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
