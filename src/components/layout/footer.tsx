'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/providers/language-provider';
import { portfolioContent } from '@/data/content';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t-2 border-[var(--tinta)] bg-[var(--faceplate)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-6 text-sm text-[var(--abu-sekunder)] sm:flex-row sm:items-center sm:px-6">
        <p className="font-semibold text-[var(--tinta)]">{portfolioContent.profile.name}</p>
        <Link
          href="/#top"
          className="inline-flex min-h-[44px] items-center font-semibold text-[var(--tinta)] underline hover:text-[var(--kabel-oranye)]"
        >
          {t.footer.backToTop}
        </Link>
      </div>
    </footer>
  );
}
