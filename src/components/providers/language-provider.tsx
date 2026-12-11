'use client';

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { DEFAULT_LOCALE, UI_DICTIONARY, type UiDictionary } from '@/lib/i18n';
import type { Locale, Localized } from '@/types/portfolio';

const STORAGE_KEY = 'portfolio_locale';
const LOCALE_CHANGE_EVENT = 'portfolio-locale-change';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: UiDictionary;
  pick: <T>(value: Localized<T>) => T;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function subscribeLocale(callback: () => void): () => void {
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(LOCALE_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(LOCALE_CHANGE_EVENT, handler);
  };
}

function getClientLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'id') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_LOCALE;
}

function getServerLocale(): Locale {
  return DEFAULT_LOCALE;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribeLocale, getClientLocale, getServerLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (nextLocale: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage access errors in restricted browser modes
    }
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
  };

  const toggleLocale = () => {
    setLocale(locale === 'en' ? 'id' : 'en');
  };

  const value: LanguageContextValue = {
    locale,
    setLocale,
    toggleLocale,
    t: UI_DICTIONARY[locale],
    pick: <T,>(localizedValue: Localized<T>) => localizedValue[locale],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
