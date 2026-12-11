import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'outline' | 'darkOutline';

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--tinta)] text-[var(--faceplate)] border border-[var(--tinta)] hover:bg-[var(--kabel-oranye-gelap)] hover:border-[var(--kabel-oranye-gelap)]',
  outline:
    'bg-transparent text-[var(--tinta)] border-2 border-[var(--tinta)] hover:border-[var(--kabel-oranye)] hover:text-[var(--tinta)]',
  darkOutline:
    'bg-transparent text-[var(--faceplate)] border-2 border-[var(--faceplate)] hover:border-[var(--kabel-oranye)] hover:text-[var(--faceplate)]',
};

const BASE_STYLES =
  'inline-flex min-h-[48px] items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50';

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
}) {
  return (
    <button className={cn(BASE_STYLES, VARIANT_STYLES[variant], className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = 'primary',
  className,
  children,
  external,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  external?: boolean;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(BASE_STYLES, VARIANT_STYLES[variant], className)}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(BASE_STYLES, VARIANT_STYLES[variant], className)} {...props}>
      {children}
    </Link>
  );
}
