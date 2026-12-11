'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export function ImagePreview({
  src,
  alt,
  triggerLabel,
  closeLabel,
  placeholderLabel = triggerLabel,
  darkSurface = false,
  compact = false,
  imageFit = 'cover',
}: {
  src: string | null;
  alt: string;
  triggerLabel: string;
  closeLabel: string;
  placeholderLabel?: string;
  darkSurface?: boolean;
  compact?: boolean;
  imageFit?: 'contain' | 'cover';
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!src) {
    return (
      <div
        role="img"
        aria-label={`${placeholderLabel}: ${alt}`}
        className={`flex aspect-[16/10] w-full items-center justify-center border-b-2 px-4 text-center text-sm font-semibold ${
          darkSurface
            ? 'border-[var(--garis-gelap)] bg-[#1A2029] text-[var(--abu-gelap-sekunder)]'
            : 'border-[var(--garis-halus)] bg-[var(--faceplate-raised)] text-[var(--abu-sekunder)]'
        }`}
      >
        {placeholderLabel}
      </div>
    );
  }

  return (
    <>
      <div className={compact ? '' : 'space-y-2'}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`group block w-full overflow-hidden text-left transition-colors duration-150 ${
            compact ? '' : 'border-2'
          } ${
            darkSurface
              ? 'border-[var(--garis-gelap)] bg-[#1A2029] hover:border-[var(--kabel-oranye)]'
              : 'border-[var(--tinta)] bg-[var(--faceplate-raised)] hover:border-[var(--kabel-oranye)]'
          }`}
          aria-label={`${triggerLabel}: ${alt}`}
        >
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={src}
              alt={alt}
              fill
              className={imageFit === 'contain' ? 'object-contain' : 'object-cover'}
            />
          </div>
          <span
            className={`block border-t px-3 py-2.5 text-xs font-semibold underline ${
              darkSurface
                ? 'border-[var(--garis-gelap)] text-[var(--faceplate)]'
                : 'border-[var(--garis-halus)] text-[var(--tinta)]'
            }`}
          >
            {triggerLabel}
          </span>
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--tinta)]/90 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-4xl border-2 border-[var(--faceplate)] bg-[var(--tinta)] p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[var(--faceplate)]">{alt}</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="min-h-[44px] min-w-[44px] rounded-[4px] border-2 border-[var(--faceplate)] px-4 py-2 text-sm font-semibold text-[var(--faceplate)] hover:border-[var(--kabel-oranye)]"
              >
                {closeLabel}
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full bg-[#0C0F13]">
              <Image src={src} alt={alt} fill className="object-contain" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
