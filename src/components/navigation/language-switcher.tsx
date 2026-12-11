'use client';

import { useLanguage } from '@/components/providers/language-provider';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={cn(
        'inline-flex items-center rounded-[4px] border-2 border-[var(--tinta)] bg-[var(--faceplate-raised)] text-xs font-semibold',
        className
      )}
    >
      <span className="sr-only">{t.nav.languageLabel}</span>
      <button
        type="button"
        onClick={() => setLocale('id')}
        aria-pressed={locale === 'id'}
        className={cn(
          'min-h-[40px] min-w-[40px] px-2.5 transition-colors duration-150',
          locale === 'id'
            ? 'bg-[var(--tinta)] text-[var(--faceplate)]'
            : 'text-[var(--tinta)] hover:text-[var(--kabel-oranye)]'
        )}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLocale('en')}
        aria-pressed={locale === 'en'}
        className={cn(
          'min-h-[40px] min-w-[40px] px-2.5 transition-colors duration-150',
          locale === 'en'
            ? 'bg-[var(--tinta)] text-[var(--faceplate)]'
            : 'text-[var(--tinta)] hover:text-[var(--kabel-oranye)]'
        )}
      >
        EN
      </button>
    </div>
  );
}
