'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/components/providers/language-provider';
import { ImagePreview } from '@/components/ui/image-preview';
import { portfolioContent } from '@/data/content';

export function FeaturedProjectsSection() {
  const { t, pick } = useLanguage();
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  return (
    <section id="projek" className="scroll-mt-16 bg-[var(--tinta)] text-[var(--faceplate)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative py-16 sm:py-24">
          {/* Sambungan kabel oranye di blok gelap */}
          <span
            aria-hidden="true"
            className="utp-cable-line absolute bottom-0 left-0 top-0 w-[3px] bg-[var(--kabel-oranye)] sm:w-[4px]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[3px] top-14 h-[9px] w-[9px] bg-[var(--kabel-oranye)] sm:top-18 sm:h-[10px] sm:w-[10px]"
          />

          <div className="max-w-[70ch] space-y-2 pb-8">
            <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight text-[var(--faceplate)]">
              {t.projects.heading}
            </h2>
            <p className="text-base text-[var(--abu-gelap-sekunder)]">{t.projects.subheading}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {portfolioContent.projects.map((project) => {
              const isOpen = expandedSlug === project.slug;
              return (
                <article
                  key={project.slug}
                  className="overflow-hidden rounded-[24px] border border-[var(--garis-gelap)] bg-[#242424]"
                >
                  <ImagePreview
                    src={project.image?.src ?? null}
                    alt={project.image ? pick(project.image.alt) : project.title}
                    triggerLabel={t.projects.viewImage}
                    placeholderLabel={t.projects.previewUnavailable}
                    closeLabel={t.certificates.closeImage}
                    darkSurface
                    compact
                  />

                  <div className="space-y-4 p-4 sm:p-5">
                    <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-[var(--abu-gelap-sekunder)]">
                      <span>{project.stackSummary}</span>
                      <span>{project.year}</span>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                        aria-expanded={isOpen}
                        className="min-h-[44px] text-left"
                      >
                        <span className="text-xl font-bold text-[var(--faceplate)] transition-colors duration-150 hover:text-[var(--kabel-oranye)]">
                          {project.title}
                        </span>
                      </button>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--abu-gelap-sekunder)]">
                        {pick(project.overview)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                      <button
                        type="button"
                        onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                        aria-expanded={isOpen}
                        className="inline-flex min-h-[44px] items-center font-semibold text-[var(--faceplate)] underline hover:text-[var(--kabel-oranye)]"
                      >
                        {isOpen ? t.projects.closeDetails : t.projects.detailButton}
                      </button>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center font-semibold text-[var(--faceplate)] underline hover:text-[var(--kabel-oranye)]"
                      >
                        {t.projects.fullDetailButton}
                      </Link>
                    </div>

                    {isOpen && (
                      <div className="grid gap-5 border-t border-[var(--garis-gelap)] pt-4">
                        <dl className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <dt className="text-xs font-semibold text-[var(--abu-gelap-sekunder)]">
                              {t.projects.problemLabel}
                            </dt>
                            <dd className="mt-1 text-sm leading-relaxed text-[var(--faceplate)]">
                              {pick(project.problem)}
                            </dd>
                          </div>

                          <div>
                            <dt className="text-xs font-semibold text-[var(--abu-gelap-sekunder)]">
                              {t.projects.roleLabel}
                            </dt>
                            <dd className="mt-1 text-sm leading-relaxed text-[var(--faceplate)]">
                              {pick(project.role)}
                            </dd>
                          </div>

                          <div>
                            <dt className="text-xs font-semibold text-[var(--abu-gelap-sekunder)]">
                              {t.projects.stackLabel}
                            </dt>
                            <dd className="mt-1 text-sm text-[var(--faceplate)]">
                              {project.stack.join(', ')}
                            </dd>
                          </div>

                          <div>
                            <dt className="text-xs font-semibold text-[var(--abu-gelap-sekunder)]">
                              {t.projects.resultLabel}
                            </dt>
                            <dd className="mt-1 text-sm leading-relaxed text-[var(--faceplate)]">
                              {pick(project.result)}
                            </dd>
                          </div>
                        </dl>

                        {(project.links.demo || project.links.repo || project.links.docs) && (
                          <div>
                            <p className="text-xs font-semibold text-[var(--abu-gelap-sekunder)]">
                              {t.projects.linksLabel}
                            </p>
                            <div className="mt-1 flex flex-wrap gap-4 text-sm">
                              {project.links.demo && (
                                <a
                                  href={project.links.demo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[44px] items-center font-semibold text-[var(--faceplate)] underline hover:text-[var(--kabel-oranye)]"
                                >
                                  {t.projects.demoLink}
                                </a>
                              )}
                              {project.links.repo && (
                                <a
                                  href={project.links.repo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[44px] items-center font-semibold text-[var(--faceplate)] underline hover:text-[var(--kabel-oranye)]"
                                >
                                  {t.projects.repoLink}
                                </a>
                              )}
                              {project.links.docs && (
                                <a
                                  href={project.links.docs}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[44px] items-center font-semibold text-[var(--faceplate)] underline hover:text-[var(--kabel-oranye)]"
                                >
                                  {t.projects.docsLink}
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
