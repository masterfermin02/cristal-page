"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { flexPlan, memberships } from "@/lib/plans";

// Evento para abrir el modal desde cualquier boton de la pagina.
export const OPEN_GOAL_MODAL_EVENT = "goal-modal:open";

// No se abre al cargar: espera a que la persona muestre interes.
const SHOW_AFTER_MS = 30000;
const SHOW_AFTER_SCROLL_RATIO = 0.6;

const planName = (slug: string) =>
  [...memberships, flexPlan].find((plan) => plan.slug === slug)?.name ?? "Good Shape";

const options = [
  {
    slug: "basico",
    title: "Quiero entrenar con orientación y seguimiento.",
    href: "/plans#plan-basico",
    image: "/assets/img/goal/basico.jpg",
  },
  {
    slug: "plus",
    title: "Quiero un acompañamiento más completo.",
    href: "/plans#plan-plus",
    image: "/assets/img/goal/plus.jpg",
  },
  {
    slug: "flex",
    title: "Prefiero entrenar independientemente.",
    href: "/plans#plan-flex",
    image: "/assets/img/goal/flex.jpg",
  },
];

export default function GoalModal() {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Los botones "Encuentra tu plan" lo abren en cualquier momento.
  useEffect(() => {
    const onOpen = () => setOpen(true);

    window.addEventListener(OPEN_GOAL_MODAL_EVENT, onOpen);

    return () => window.removeEventListener(OPEN_GOAL_MODAL_EVENT, onOpen);
  }, []);

  // Apertura automatica solo en la pagina principal, una vez por carga.
  useEffect(() => {
    if (pathname !== "/") {
      setOpen(false);
      return;
    }

    let done = false;

    const show = () => {
      if (done) {
        return;
      }

      done = true;
      cleanup();
      setOpen(true);
    };

    // Solo cuenta el scroll hecho a mano: los saltos del menu (#equipo,
    // #contacto...) no deben tapar la seccion que la persona pidio ver.
    let userScrolled = false;

    const onUserScroll = () => {
      userScrolled = true;
    };

    const onScroll = () => {
      if (window.scrollY <= window.innerHeight * SHOW_AFTER_SCROLL_RATIO) {
        return;
      }

      if (userScrolled) {
        show();
      } else {
        removeScrollTriggers();
      }
    };

    const removeScrollTriggers = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onUserScroll);
      window.removeEventListener("touchmove", onUserScroll);
    };

    const cleanup = () => {
      window.clearTimeout(timeout);
      removeScrollTriggers();
      window.removeEventListener(OPEN_GOAL_MODAL_EVENT, markDone);
    };

    // Si ya lo abrio a mano, no se vuelve a abrir solo.
    const markDone = () => {
      done = true;
      cleanup();
    };

    const timeout = window.setTimeout(show, SHOW_AFTER_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onUserScroll, { passive: true });
    window.addEventListener("touchmove", onUserScroll, { passive: true });
    window.addEventListener(OPEN_GOAL_MODAL_EVENT, markDone);

    return cleanup;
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
    // Empieza debajo del menu superior para que sus enlaces sigan funcionando.
    <div
      className="fixed inset-x-0 bottom-0 top-[61px] z-[90] flex items-center justify-center bg-black/75 px-4 py-4 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="goal-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-full w-full max-w-[520px] overflow-y-auto rounded-[28px] border-2 border-[#fe0000] bg-[#0d0d0d] shadow-[0_0_48px_rgba(254,0,0,0.35)]"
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
          <p className="text-[11px] font-black uppercase tracking-[0.32em] text-white/90">Planes Good Shape</p>
          <h2
            id="goal-modal-title"
            className="mt-2 font-display text-[28px] uppercase italic leading-none text-white"
          >
            Encuentra el programa ideal para ti
          </h2>
        </div>
        <div className="p-5 sm:p-6">
          <p className="font-body text-[17px] font-bold leading-snug text-white">
            ¿Qué tipo de acompañamiento estás buscando?
          </p>
          <ul className="mt-4 divide-y divide-white/10 overflow-hidden rounded-[20px] border border-white/10 bg-[#141414]">
            {options.map((option) => (
              <li key={option.slug}>
                <Link
                  href={option.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-4 p-4 transition hover:bg-white/5"
                >
                  <img
                    src={option.image}
                    alt=""
                    width={76}
                    height={76}
                    className="h-[76px] w-[76px] shrink-0 rounded-[16px] object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-body text-[16px] font-bold leading-snug text-white">
                      {option.title}
                    </span>
                    <span className="mt-1 block font-body text-[14px] text-[#b9adaa] transition group-hover:text-[#ff5c5c]">
                      Conoce {planName(option.slug)}.
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-[20px] text-[#ff5c5c]">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-5 w-full text-center text-[12px] font-bold uppercase tracking-[0.2em] text-[#a89c99] transition hover:text-white"
          >
            Ahora no
          </button>
        </div>
      </div>
    </div>
  );
}
