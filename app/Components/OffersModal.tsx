"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { duoOffer, ninetyOffer } from "@/lib/plans";

// Espera a que termine el splash antes de mostrarse.
const SHOW_DELAY_MS = 5000;

const offers = [
  { ...duoOffer, summary: "Inscríbete con otra persona y ambos ahorran cada mes." },
  { ...ninetyOffer, summary: "Paga tres meses por adelantado y ahorra en el total." },
];

export default function OffersModal() {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Se muestra en cada carga de la pagina principal, no en las de planes.
  useEffect(() => {
    if (pathname !== "/") {
      setOpen(false);
      return;
    }

    const timeout = window.setTimeout(() => setOpen(true), SHOW_DELAY_MS);

    return () => window.clearTimeout(timeout);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }

    closeButton.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 px-5 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="offers-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[520px] overflow-y-auto rounded-[28px] border-2 border-[#fe0000] bg-[#0d0d0d] shadow-[0_0_48px_rgba(254,0,0,0.35)]"
      >
        <button
          ref={closeButton}
          type="button"
          aria-label="Cerrar"
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-[18px] font-bold text-white transition hover:bg-black/60"
        >
          ×
        </button>
        <div className="bg-[#fe0000] px-6 py-6 pr-16">
          <p className="text-[11px] font-black uppercase tracking-[0.32em] text-white/90">Ofertas especiales</p>
          <h2
            id="offers-modal-title"
            className="mt-2 font-display text-[30px] uppercase italic leading-none text-white"
          >
            ¡Ahorra en tu membresía!
          </h2>
        </div>
        <div className="space-y-4 p-6">
          {offers.map((offer) => (
            <div key={offer.name} className="rounded-[20px] border border-white/10 bg-[#141414] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-[22px] uppercase italic text-white">{offer.name}</h3>
                <span className="rounded-full bg-[#fe0000] px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-white">
                  {offer.badge}
                </span>
              </div>
              <p className="mt-2 text-[14px] leading-[1.5] text-[#e5d8d5]">{offer.summary}</p>
            </div>
          ))}
          <Link href="/plans#ofertas" onClick={() => setOpen(false)} className="primary-cta w-full text-center">
            Ver ofertas
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-full text-center text-[12px] font-bold uppercase tracking-[0.2em] text-[#a89c99] transition hover:text-white"
          >
            Ahora no
          </button>
        </div>
      </div>
    </div>
  );
}
