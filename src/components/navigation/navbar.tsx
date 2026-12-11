'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/components/providers/language-provider';
import { LanguageSwitcher } from '@/components/navigation/language-switcher';
import { portfolioContent } from '@/data/content';

export function Navbar() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Urutan navbar sesuai permintaan user: Info, Sertifikat, Projek, lalu Skill & Kontak
  const navLinks = [
    { href: '/#tentang', label: t.nav.info },
    { href: '/#sertifikat', label: t.nav.certificates },
    { href: '/#projek', label: t.nav.projects },
    { href: '/#skill', label: t.nav.skills },
    { href: '/#kontak', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--garis-halus)] bg-[var(--faceplate)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center text-lg font-bold tracking-tight text-[var(--tinta)] sm:text-xl"
          onClick={() => setMobileOpen(false)}
        >
          {portfolioContent.profile.name}
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-[var(--tinta)]/70 transition-colors duration-150 hover:text-[var(--tinta)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border-2 border-[var(--tinta)] bg-[var(--faceplate-raised)] px-3 text-xs font-semibold text-[var(--tinta)] md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {mobileOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi ponsel"
          className="border-t-2 border-[var(--tinta)] bg-[var(--faceplate-raised)] px-4 py-2 md:hidden"
        >
          <ul className="divide-y divide-[var(--garis-halus)]">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center py-2 text-base font-semibold text-[var(--tinta)] hover:text-[var(--kabel-oranye)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
