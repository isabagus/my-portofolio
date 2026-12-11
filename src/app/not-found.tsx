'use client';

import { useLanguage } from '@/components/providers/language-provider';
import { ButtonLink } from '@/components/ui/button';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-bold text-[var(--tinta)]">{t.notFound.title}</h1>
      <p className="mt-3 max-w-[70ch] text-base text-[var(--abu-sekunder)]">
        {t.notFound.description}
      </p>
      <div className="mt-6">
        <ButtonLink href="/" variant="primary">
          {t.notFound.backHome}
        </ButtonLink>
      </div>
    </div>
  );
}
