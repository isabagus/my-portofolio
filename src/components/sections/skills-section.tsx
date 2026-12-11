'use client';

import { useLanguage } from '@/components/providers/language-provider';
import { portfolioContent } from '@/data/content';

export function SkillsSection() {
  const { t, pick } = useLanguage();
  const { projects, skillMatrix } = portfolioContent;

  return (
    <section id="skill" className="scroll-mt-16 bg-[var(--faceplate)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative border-b-2 border-[var(--tinta)] py-12 pl-5 sm:py-16 sm:pl-10">
          <span
            aria-hidden="true"
            className="utp-cable-line absolute bottom-0 left-0 top-0 w-[3px] bg-[var(--kabel-oranye)] sm:w-[4px]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[3px] top-14 h-[9px] w-[9px] bg-[var(--kabel-oranye)] sm:top-18 sm:h-[10px] sm:w-[10px]"
          />

          <div className="max-w-[70ch] space-y-2 pb-8">
            <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-tight text-[var(--tinta)]">
              {t.skills.heading}
            </h2>
            <p className="text-base text-[var(--abu-sekunder)]">{t.skills.subheading}</p>
            <p className="text-sm text-[var(--tinta)]">{t.skills.dotMeaning}</p>
          </div>

          {/* Desktop: Matriks lapisan × project */}
          <div className="hidden md:block">
            <table className="w-full border-collapse border-2 border-[var(--tinta)] bg-[var(--faceplate-raised)] text-left">
              <thead>
                <tr className="border-b-2 border-[var(--tinta)]">
                  <th className="w-44 p-4 text-sm font-bold text-[var(--tinta)]">
                    {t.skills.layerCol}
                  </th>
                  <th className="p-4 text-sm font-bold text-[var(--tinta)]">
                    {t.skills.skillsCol}
                  </th>
                  {projects.map((project) => (
                    <th
                      key={project.slug}
                      className="w-32 border-l border-[var(--garis-halus)] p-3 text-center text-xs font-bold text-[var(--tinta)]"
                    >
                      {project.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--garis-halus)]">
                {skillMatrix.map((row) => (
                  <tr key={row.id}>
                    <td className="p-4 align-top text-sm font-bold text-[var(--tinta)]">
                      {pick(row.layer)}
                    </td>
                    <td className="p-4 align-top">
                      <p className="text-sm font-medium text-[var(--tinta)]">
                        {row.skills.join(', ')}
                      </p>
                      {row.learningNote && (
                        <p className="mt-1 text-xs text-[var(--abu-sekunder)]">
                          {pick(row.learningNote)}
                        </p>
                      )}
                    </td>
                    {projects.map((project) => {
                      const isUsed = row.usedInProjects.includes(project.slug);
                      return (
                        <td
                          key={project.slug}
                          className="border-l border-[var(--garis-halus)] p-3 text-center align-middle"
                        >
                          {isUsed ? (
                            <span
                              className="inline-block h-3 w-3 rounded-full bg-[var(--kabel-oranye)]"
                              title={`${pick(row.layer)}: ${project.title}`}
                              aria-label={`${pick(row.layer)} digunakan di ${project.title}`}
                            />
                          ) : (
                            <span className="text-xs text-[var(--abu-sekunder)]" aria-hidden="true">
                              —
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Ponsel (< 768px): Daftar per lapisan tanpa scroll horizontal */}
          <div className="divide-y-2 divide-[var(--tinta)] border-y-2 border-[var(--tinta)] md:hidden">
            {skillMatrix.map((row) => {
              const usedNames = projects
                .filter((p) => row.usedInProjects.includes(p.slug))
                .map((p) => p.title);

              return (
                <div key={row.id} className="space-y-2 py-4">
                  <h3 className="text-base font-bold text-[var(--tinta)]">{pick(row.layer)}</h3>
                  <p className="text-sm text-[var(--tinta)]">{row.skills.join(', ')}</p>
                  {usedNames.length > 0 && (
                    <p className="text-xs text-[var(--abu-sekunder)]">
                      <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[var(--kabel-oranye)]" />
                      {t.skills.usedInLabel}: {usedNames.join(', ')}
                    </p>
                  )}
                  {row.learningNote && (
                    <p className="text-xs text-[var(--abu-sekunder)]">{pick(row.learningNote)}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
