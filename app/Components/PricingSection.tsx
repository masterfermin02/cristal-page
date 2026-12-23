"use client";

import Image from "next/image";
import { forwardRef, useEffect, useRef, useState } from "react";
import SingleFeature from "@/app/Components/SingleFeature";
import { createMessage } from "@/lib/whatsapp";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { registerGsap, shouldReduceMotion } from "@/lib/gsap";
import { coaches, type CoachSlug } from "@/lib/coaches";
import { DEFAULT_WHATSAPP_URL } from "@/lib/constants";
import {
  duoOffer,
  flexPlan,
  type FlexOptionSlug,
  formatPrice,
  memberships,
  ninetyOffer,
  policies,
  programPrice,
  programs,
  type SessionCount,
} from "@/lib/plans";

type Offer = typeof duoOffer;

// En mobile los planes son un carrusel deslizable, con pestañas fijas para saltar entre ellos.
const planTabs = [
  ...memberships.map((plan) => ({
    slug: plan.slug as string,
    label: plan.name.replace("Good Shape ", ""),
    price: Math.min(...plan.options.map((option) => option.price)),
  })),
  {
    slug: flexPlan.slug as string,
    label: flexPlan.name.replace("Good Shape ", ""),
    price: Math.min(...flexPlan.options.map((option) => option.price)),
  },
];

const OfferCard = ({
  offer,
  showSavings,
  href,
}: {
  offer: Offer;
  showSavings?: boolean;
  href: string;
}) => (
  <article
    data-gsap="offer-card"
    className="flex flex-col rounded-[24px] border border-[#fe0000]/50 bg-[#0d0d0d] p-6 md:p-7"
  >
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h4 className="font-display text-3xl uppercase italic text-white">{offer.name}</h4>
      <span className="rounded-full bg-[#fe0000] px-4 py-1.5 text-[12px] font-black uppercase tracking-[0.18em] text-white">
        {offer.badge}
      </span>
    </div>
    <p className="mt-4 font-body text-[16px] font-extrabold uppercase leading-snug tracking-[0.04em] text-[#ff5c5c]">{offer.banner}</p>
    <p className="mt-3 text-[15px] leading-[1.5] text-[#e5d8d5]">{offer.description}</p>
    <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
      {offer.rows.map((row) => (
        <li key={row.label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
          <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-white">{row.label}</span>
          <span className="flex flex-wrap items-baseline justify-end gap-x-3 gap-y-1">
            <s className="text-[14px] text-[#a89c99]">{formatPrice(row.regular)}</s>
            <span className="font-display text-2xl italic text-white">{formatPrice(row.special)}</span>
            {showSavings && (
              <span className="rounded-full border border-[#fe0000] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-[0.12em] text-[#fe0000]">
                Ahorras {formatPrice(row.savings)}
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
    <p className="mt-2 text-right text-[11px] uppercase tracking-[0.2em] text-[#a89c99]">
      Precio {offer.priceLabel}
    </p>
    <details className="mt-4 text-[14px] text-[#d2c6c3]">
      <summary className="cursor-pointer text-[11px] font-bold uppercase tracking-[0.22em] text-white">
        Condiciones
      </summary>
      <ul className="mt-3 [&>li]:!list-disc space-y-2 pl-5 leading-[1.5]">
        {offer.conditions.map((condition) => (
          <li key={condition}>{condition}</li>
        ))}
      </ul>
    </details>
    <div className="mt-auto pt-6">
      <a href={href} target="_blank" className="primary-cta w-full text-center">
        Quiero esta oferta
      </a>
    </div>
  </article>
);

type PricingSectionProps = {
  defaultCoach?: CoachSlug;
  // En el home el h1 es el del Hero, asi que aqui el titulo baja a h2.
  headingLevel?: "h1" | "h2";
};

const PricingSection = forwardRef<HTMLElement, PricingSectionProps>(({ defaultCoach = "cristal", headingLevel: Heading = "h1" }, ref) => {
  const root = useRef<HTMLElement | null>(null);
  const [coachSlug, setCoachSlug] = useState<CoachSlug>(defaultCoach);
  const coach = coaches.find((item) => item.slug === coachSlug) ?? coaches[0];
  const [flexSlug, setFlexSlug] = useState<FlexOptionSlug>(flexPlan.options[0].slug);
  const flexOption = flexPlan.options.find((item) => item.slug === flexSlug) ?? flexPlan.options[0];
  const [sessionsByPlan, setSessionsByPlan] = useState<Record<string, SessionCount>>({});
  const [activePlan, setActivePlan] = useState(planTabs[0].slug);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const whatsApp = (url: string, subject: string) => url + encodeURIComponent(createMessage(subject));

  registerGsap();

  const scrollToPlan = (slug: string, behavior: ScrollBehavior) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(`#plan-${slug}`);

    if (!track || !card) {
      return;
    }

    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2, behavior });
  };

  // Los enlaces tipo /plans#plan-plus dejan el carrusel en ese plan.
  useEffect(() => {
    const openFromHash = () => {
      const slug = window.location.hash.replace("#plan-", "");

      if (planTabs.some((tab) => tab.slug === slug)) {
        setActivePlan(slug);
        scrollToPlan(slug, "auto");
      }
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);

    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const selectPlan = (slug: string) => {
    setActivePlan(slug);
    scrollToPlan(slug, shouldReduceMotion() ? "auto" : "smooth");
  };

  // Al deslizar, la pestaña activa sigue al plan que queda centrado.
  const syncActivePlan = () => {
    const track = trackRef.current;

    if (!track || track.scrollWidth <= track.clientWidth) {
      return;
    }

    const center = track.scrollLeft + track.clientWidth / 2;
    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-gsap=plan-card]"));
    const nearest = cards.reduce((best, card) =>
      Math.abs(card.offsetLeft + card.clientWidth / 2 - center) <
      Math.abs(best.offsetLeft + best.clientWidth / 2 - center)
        ? card
        : best,
    );

    setActivePlan(nearest.id.replace("plan-", ""));
  };

  useGSAP(
    () => {
      if (shouldReduceMotion()) {
        return;
      }

      gsap.from("[data-gsap=plan-card]", {
        y: 64,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-gsap=plans-root]",
          start: "top 78%",
          once: true,
        },
      });

      [
        ["offer-card", "offers-root"],
        ["program-card", "programs-root"],
      ].forEach(([card, trigger]) => {
        gsap.from(`[data-gsap=${card}]`, {
          y: 40,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: `[data-gsap=${trigger}]`,
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: root },
  );

  const setSectionRef = (node: HTMLElement | null) => {
    root.current = node;

    if (typeof ref === "function") {
      ref(node);
      return;
    }

    if (ref) {
      ref.current = node;
    }
  };

  return (
    <section id="planes" ref={setSectionRef} data-gsap="plans-root"
      className="scroll-mt-[60px] border-t border-[#fe0000]/40 bg-[#080808] py-20"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 90% 520px at 50% 0%, rgba(254,0,0,0.26), transparent 70%), linear-gradient(180deg, #1a0505 0%, #080808 900px)",
      }}
    >
      <div className="section-shell">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="section-kicker">Planes Good Shape</span>
            <Heading className="mt-5 font-display text-4xl uppercase italic leading-none text-white md:text-5xl">
              ELIGE TU <br />
              <span className="text-[#fe0000]">MEMBRESÍA</span>
            </Heading>
          </div>
          <p className="max-w-md text-sm uppercase tracking-[0.2em] text-[#d2c6c3]">
            Membresías con cualquiera de nuestros coaches, o entrena por tu cuenta con Flex.
          </p>
        </div>
        <div className="mb-10 rounded-[28px] border border-white/10 bg-[#121212] p-5 md:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#fe0000]">
            Paso 1 · Elige tu coach
          </p>
          <div role="radiogroup" aria-label="Elige tu coach" className="mt-4 grid gap-4 sm:grid-cols-2">
            {coaches.map((item) => {
              const selected = item.slug === coach.slug;

              return (
                <button
                  key={item.slug}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setCoachSlug(item.slug)}
                  className={`flex items-center gap-4 rounded-[22px] border p-4 text-left transition duration-300 ${
                    selected
                      ? "border-[#fe0000] bg-gradient-to-b from-[#1a0a0a] to-[#0d0d0d] shadow-[0_0_24px_rgba(254,0,0,0.16)]"
                      : "border-white/10 bg-[#0d0d0d] hover:border-white/30"
                  }`}
                >
                  <span className="relative h-14 w-14 shrink-0">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      className={`rounded-full border-2 object-cover ${selected ? "border-[#fe0000]" : "border-white/20"}`}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl uppercase italic text-white">{item.name}</span>
                    <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#d2c6c3]">
                      {item.role}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                      selected ? "border-[#fe0000]" : "border-white/25"
                    }`}
                  >
                    {selected && <span className="h-2.5 w-2.5 rounded-full bg-[#fe0000]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#fe0000]">
          Paso 2 · Elige tu membresía con {coach.firstName}
        </p>
        <div>
        <div
          role="tablist"
          aria-label="Planes"
          className="sticky top-[76px] z-30 -mx-2 mb-2 grid grid-cols-3 gap-1 rounded-[22px] border border-white/10 bg-[#0d0d0d] p-1 shadow-[0_12px_28px_rgba(0,0,0,0.6)] lg:hidden"
        >
          {planTabs.map((tab) => {
            const selected = tab.slug === activePlan;

            return (
              <button
                key={tab.slug}
                type="button"
                role="tab"
                id={`tab-${tab.slug}`}
                aria-selected={selected}
                aria-controls={`plan-${tab.slug}`}
                onClick={() => selectPlan(tab.slug)}
                className={`rounded-[18px] px-2 py-2.5 text-center transition duration-300 ${
                  selected ? "bg-[#fe0000] text-white" : "text-[#d2c6c3] hover:text-white"
                }`}
              >
                <span className="block text-[13px] font-black uppercase tracking-[0.12em]">{tab.label}</span>
                <span className={`mt-0.5 block text-[10px] font-semibold ${selected ? "text-white/90" : "text-[#a89c99]"}`}>
                  Desde {formatPrice(tab.price)}
                </span>
              </button>
            );
          })}
        </div>
        <p aria-hidden="true" className="mb-1 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[#a89c99] lg:hidden">
          Desliza para comparar <span className="text-[#fe0000]">→</span>
        </p>
        <div
          ref={trackRef}
          onScroll={syncActivePlan}
          className="relative -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overflow-y-hidden px-6 py-5 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:p-0 xl:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {memberships.map((plan) => {
            const sessions = sessionsByPlan[plan.slug] ?? plan.options[0].sessions;
            const option = plan.options.find((item) => item.sessions === sessions) ?? plan.options[0];

            return (
              <article
                key={plan.slug}
                id={`plan-${plan.slug}`}
                data-gsap="plan-card"
                className={`relative flex w-[86%] shrink-0 snap-center scroll-mt-[160px] flex-col overflow-hidden rounded-[28px] p-7 lg:w-auto lg:scroll-mt-[110px] ${
                  plan.featured
                    ? "border-2 border-[#fe0000] bg-gradient-to-b from-[#4a0808] via-[#1f0909] to-[#0d0d0d] shadow-[0_0_36px_rgba(254,0,0,0.32)]"
                    : "border border-white/15 bg-gradient-to-b from-[#1c1c1c] to-[#0e0e0e]"
                }`}
              >
                {plan.featured && (
                  <div className="mb-4 self-start rounded-full bg-[#fe0000] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-white sm:absolute sm:right-4 sm:top-4 sm:mb-0">
                    Mas completo
                  </div>
                )}
                <p className="text-[11px] sm:pr-32 font-bold uppercase tracking-[0.28em] text-[#fe0000]">{plan.tier}</p>
                <h3 className="mt-3 font-display text-3xl uppercase italic text-white md:text-4xl">{plan.name}</h3>
                <p className="mt-3 text-[15px] leading-[1.5] text-[#d2c6c3]">{plan.tagline}</p>
                <div
                  role="radiogroup"
                  aria-label={`Sesiones al mes de ${plan.name}`}
                  className="mt-6 grid grid-cols-2 gap-2 rounded-full border border-white/10 bg-black/40 p-1"
                >
                  {plan.options.map((item) => {
                    const selected = item.sessions === option.sessions;

                    return (
                      <button
                        key={item.sessions}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setSessionsByPlan((current) => ({ ...current, [plan.slug]: item.sessions }))}
                        className={`rounded-full px-4 py-2.5 text-[12px] font-black uppercase tracking-[0.16em] transition duration-300 ${
                          selected ? "bg-[#fe0000] text-white" : "text-[#d2c6c3] hover:text-white"
                        }`}
                      >
                        {item.sessions} sesiones
                      </button>
                    );
                  })}
                </div>
                <div className="mt-5 border-t border-white/10 pt-5">
                  <p className="font-display text-5xl font-black uppercase italic text-white">
                    {formatPrice(option.price)}{" "}
                    <span className="text-base font-medium not-italic text-[#dfd2cf]">/ mes</span>
                  </p>
                  <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#eee2de]">
                    {option.sessions} sesiones al mes · {option.frequency}
                  </p>
                </div>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.28em] text-[#fe0000]">
                  {plan.featuresTitle}
                </p>
                <div className="mt-4 flex flex-1 flex-col gap-3 text-[#e5d8d5]">
                  {plan.features.map((feature) => (
                    <SingleFeature key={feature} label={feature} />
                  ))}
                </div>
                {plan.note && <p className="mt-5 text-[13px] leading-[1.5] text-[#a89c99]">{plan.note}</p>}
                <a
                  href={whatsApp(
                    coach.whatsAppUrl,
                    `${plan.name} de ${option.sessions} sesiones con ${coach.firstName}`,
                  )}
                  target="_blank"
                  className="primary-cta mt-8 text-center"
                >
                  Quiero inscribirme
                </a>
              </article>
            );
          })}
          <article
            id={`plan-${flexPlan.slug}`}
            data-gsap="plan-card"
            className="relative flex w-[86%] shrink-0 snap-center scroll-mt-[160px] flex-col overflow-hidden rounded-[28px] border border-white/15 bg-gradient-to-b from-[#1c1c1c] to-[#0e0e0e] p-7 lg:col-span-2 lg:w-auto lg:scroll-mt-[110px] xl:col-span-1"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#fe0000]">{flexPlan.tier}</p>
            <h3 className="mt-3 font-display text-3xl uppercase italic text-white md:text-4xl">{flexPlan.name}</h3>
            <p className="mt-3 text-[15px] leading-[1.5] text-[#d2c6c3]">{flexPlan.tagline}</p>
            <div
              role="radiogroup"
              aria-label={`Modalidad de ${flexPlan.name}`}
              className="mt-6 grid grid-cols-2 gap-2 rounded-full border border-white/10 bg-black/40 p-1"
            >
              {flexPlan.options.map((item) => {
                const selected = item.slug === flexOption.slug;

                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setFlexSlug(item.slug)}
                    className={`rounded-full px-4 py-2.5 text-[12px] font-black uppercase tracking-[0.16em] transition duration-300 ${
                      selected ? "bg-[#fe0000] text-white" : "text-[#d2c6c3] hover:text-white"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
            <div className="mt-5 border-t border-white/10 pt-5">
              <p className="font-display text-5xl font-black uppercase italic text-white">
                {formatPrice(flexOption.price)}{" "}
                <span className="text-base font-medium not-italic text-[#dfd2cf]">/ mes</span>
              </p>
              <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#eee2de]">
                Horario: {flexPlan.hours.join(" · ")}
              </p>
            </div>
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.28em] text-[#fe0000]">Incluye</p>
            <div className="mt-4 flex flex-1 flex-col gap-3 text-[#e5d8d5]">
              {flexOption.features.map((feature) => (
                <SingleFeature key={feature} label={feature} />
              ))}
            </div>
            <p className="mt-5 text-[13px] leading-[1.5] text-[#a89c99]">{flexOption.excludes.join(". ")}.</p>
            <p className="mt-3 text-[13px] leading-[1.5] text-[#a89c99]">{flexPlan.hoursNote}</p>
            <a
              href={whatsApp(DEFAULT_WHATSAPP_URL, `${flexPlan.name} (${flexOption.name})`)}
              target="_blank"
              className="primary-cta mt-8 text-center"
            >
              Quiero inscribirme
            </a>
          </article>
        </div>
        </div>

        <div
          id="ofertas"
          data-gsap="offers-root"
          className="mt-16 scroll-mt-24 overflow-hidden rounded-[32px] border-2 border-[#fe0000] bg-gradient-to-b from-[#2a0505] to-[#0d0d0d] shadow-[0_0_40px_rgba(254,0,0,0.22)]"
        >
          <div className="bg-[#fe0000] px-6 py-5 md:px-8">
            <p className="text-[11px] font-black uppercase tracking-[0.32em] text-white/90">Ofertas especiales</p>
            <h3 className="mt-1 font-display text-3xl uppercase italic leading-none text-white md:text-4xl">
              ¡Ahorra en tu membresía!
            </h3>
          </div>
          <div className="grid gap-6 p-5 md:p-8 lg:grid-cols-2">
            <OfferCard
              offer={duoOffer}
              href={whatsApp(coach.whatsAppUrl, `oferta ${duoOffer.name} con ${coach.firstName}`)}
            />
            <OfferCard
              offer={ninetyOffer}
              showSavings
              href={whatsApp(coach.whatsAppUrl, `oferta ${ninetyOffer.name} con ${coach.firstName}`)}
            />
          </div>
          <p className="px-6 pb-6 text-center text-[12px] uppercase tracking-[0.2em] text-[#d2c6c3] md:px-8">
            Las ofertas aplican a las membresías Básico y Plus y no son acumulables entre sí.
          </p>
        </div>

        <div id="programas" data-gsap="programs-root" className="mt-16 scroll-mt-24">
          <div className="mb-8 flex items-center gap-4">
            <span className="section-kicker">Programas adicionales</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {programs.map((program) => {
              const programCoach = coaches.find((item) => item.slug === program.coach);

              return (
                <article
                  data-gsap="program-card"
                  key={program.slug}
                  id={`plan-${program.slug}`}
                  className="flex scroll-mt-[110px] flex-col rounded-[24px] border border-white/10 bg-[#111111] p-6"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#fe0000]">{program.tier}</p>
                  <h3 className="mt-3 font-display text-2xl uppercase italic text-white">{program.name}</h3>
                  <p className="mt-2 text-[15px] leading-[1.5] text-[#d2c6c3]">{program.tagline}</p>
                  <p className="mt-4 border-t border-white/10 pt-4 font-display text-3xl uppercase italic text-white">
                    {programPrice(program)}
                    {program.price !== null && (
                      <span className="text-base font-medium not-italic text-[#dfd2cf]"> / mes</span>
                    )}
                  </p>
                  {program.priceNote && (
                    <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#eee2de]">
                      {program.priceNote}
                    </p>
                  )}
                  <div className="mt-5 flex flex-1 flex-col gap-3 text-[#e5d8d5]">
                    {program.features.map((feature) => (
                      <SingleFeature key={feature} label={feature} />
                    ))}
                  </div>
                  {program.note && <p className="mt-5 text-[13px] leading-[1.5] text-[#a89c99]">{program.note}</p>}
                  <a
                    href={whatsApp(programCoach?.whatsAppUrl ?? DEFAULT_WHATSAPP_URL, program.name)}
                    target="_blank"
                    className="secondary-cta mt-6 text-center"
                  >
                    {programCoach ? `Escribir a ${programCoach.firstName}` : "Mas informacion"}
                  </a>
                </article>
              );
            })}
          </div>
        </div>

        <div id="politicas" className="mt-16 scroll-mt-24">
          <div className="mb-8 flex items-center gap-4">
            <span className="section-kicker">Reservaciones y asistencia</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <div className="space-y-3">
            {policies.map((policy) => (
              <details key={policy.title} className="rounded-[20px] border border-white/10 bg-[#111111] px-6 py-4">
                <summary className="cursor-pointer text-[13px] font-bold uppercase tracking-[0.18em] text-white">
                  {policy.title}
                </summary>
                {policy.intro && <p className="mt-4 text-[15px] leading-[1.5] text-[#d2c6c3]">{policy.intro}</p>}
                <ul className="mt-4 [&>li]:!list-disc space-y-2 pl-5 text-[15px] leading-[1.5] text-[#d2c6c3]">
                  {policy.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {policy.outro && <p className="mt-4 text-[15px] leading-[1.5] text-[#d2c6c3]">{policy.outro}</p>}
              </details>
            ))}
          </div>
          <p className="mt-4 text-[13px] leading-[1.5] text-[#a89c99]">
            Estas politicas aplican a las membresías Básico y Plus.
          </p>
        </div>
      </div>
    </section>
  );
});

PricingSection.displayName = "PricingSection";

export default PricingSection;
