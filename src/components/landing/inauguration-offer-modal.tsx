'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { InaugurationOffer } from '@/shared/config/promo';
import { formatCOP } from '@/shared/lib/format';

interface InaugurationOfferModalProps {
  readonly offer: InaugurationOffer;
  readonly orderHref: string;
}

const STORAGE_KEY = 'pizza-dorada:inauguracion-mostrada';
const OPEN_DELAY_MS = 900;

export function InaugurationOfferModal({ offer, orderHref }: InaugurationOfferModalProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = `${offer.id}-titulo`;

  useEffect(() => {
    let alreadyShown = false;
    try {
      alreadyShown = window.sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      alreadyShown = false;
    }
    if (alreadyShown) return;

    const timer = window.setTimeout(() => {
      setOpen(true);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        // sessionStorage bloqueado: el modal se muestra de nuevo en la siguiente carga.
      }
    }, OPEN_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-md sm:items-center sm:p-lg">
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className="absolute inset-0 animate-fade-in bg-inverse-surface/70 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-modal border border-brand-oro/30 bg-inverse-surface shadow-e3 animate-toast-in"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Cerrar oferta de inauguración"
          className="absolute right-md top-md z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-inverse-surface/80 text-surface-bright backdrop-blur-sm transition-colors duration-150 hover:bg-inverse-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-oro"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <h2 id={titleId} className="sr-only">
          {offer.title}: {offer.description}
        </h2>

        <Image
          src={offer.desktopImage}
          alt={offer.desktopImageAlt}
          width={offer.desktopImageWidth}
          height={offer.desktopImageHeight}
          sizes="(min-width: 768px) 768px, 100vw"
          className="hidden h-auto w-full md:block"
        />
        <Image
          src={offer.mobileImage}
          alt={offer.mobileImageAlt}
          width={offer.mobileImageWidth}
          height={offer.mobileImageHeight}
          sizes="100vw"
          className="h-auto max-h-[62svh] w-full object-contain md:hidden"
        />

        <div className="flex flex-col gap-sm border-t border-brand-oro/25 bg-inverse-surface p-lg">
          <p className="type-label-md text-secondary-fixed-dim">
            {offer.title} · {offer.coverage}
          </p>
          <a
            href={orderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-control bg-primary-container px-lg py-md text-center type-label-lg text-on-primary shadow-cta transition-transform duration-150 hover:-translate-y-0.5"
          >
            Pedir por WhatsApp · {formatCOP(offer.price)}
          </a>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="cursor-pointer type-label-md text-inverse-on-surface/70 underline underline-offset-4 transition-colors duration-150 hover:text-inverse-on-surface"
          >
            Seguir explorando
          </button>
        </div>
      </div>
    </div>
  );
}
