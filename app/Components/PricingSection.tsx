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

// En mobile cada tarjeta muestra solo los primeros beneficios; el resto se abre con "Ver todo".
const VISIBLE_FEATURES = 3;
const collapsedOnMobile = "hidden lg:block";
// Lista resumida: una linea por beneficio, para que la tarjeta quede del tamaño de un post.
const compactFeatures = "gap-1 max-lg:[&_p]:min-w-0 max-lg:[&_p]:truncate lg:gap-3";
// Los programas pasan a cuadricula desde md, asi que su version resumida solo aplica por debajo.
const collapsedBelowMd = "hidden md:block";
const compactFeaturesBelowMd = "gap-1 max-md:[&_p]:min-w-0 max-md:[&_p]:truncate md:gap-3";
const swipeTrack =
  "flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
const swipeHint = "text-center text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.22em] text-[#a89c99]";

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
    className="flex w-[90%] shrink-0 snap-center flex-col rounded-[24px] border border-[#fe0000]/50 bg-[#0d0d0d] p-4 md:p-7 lg:w-auto"
  >
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
      <h4 className="font-display text-2xl uppercase italic text-white lg:text-3xl">{offer.name}</h4>
      <span className="rounded-full bg-[#fe0000] px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-white lg:px-4 lg:py-1.5 lg:text-[12px] lg:tracking-[0.18em]">
        {offer.badge}
      </span>
    </div>
    <p className="mt-2 font-body text-[13px] font-extrabold uppercase leading-snug tracking-[0.04em] text-[#ff5c5c] lg:mt-4 lg:text-[16px]">
      {offer.banner}
    </p>
    <p className="mt-3 hidden text-[15px] leading-[1.5] text-[#e5d8d5] lg:block">{offer.description}</p>
    <ul className="mt-3 divide-y divide-white/10 border-y border-white/10 lg:mt-6">
      {offer.rows.map((row) => (
        <li key={row.label} className="flex flex-wrap items-center justify-between gap-x-3 py-1.5 lg:gap-x-4 lg:gap-y-1 lg:py-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-white lg:text-[13px] lg:tracking-[0.16em]">
            {row.label}
          </span>
          <span className="flex flex-wrap items-baseline justify-end gap-x-2 lg:gap-x-3 lg:gap-y-1">
            <s className="text-[12px] text-[#a89c99] lg:text-[14px]">{formatPrice(row.regular)}</s>
            <span className="font-display text-xl italic text-white lg:text-2xl">{formatPrice(row.special)}</span>
            {showSavings && (
              <span className="hidden rounded-full border border-[#fe0000] px-2.5 py-0.5 text-[11px] font-black uppercase tracking-[0.12em] text-[#fe0000] lg:inline">
                Ahorras {formatPrice(row.savings)}
              </span>
            )}
          </span>
          {showSavings && (
            <span className="w-full text-right text-[10px] font-black uppercase tracking-[0.1em] text-[#ff5c5c] lg:hidden">
              Ahorras {formatPrice(row.savings)}
            </span>
          )}
        </li>
      ))}
    </ul>
    <p className="mt-2 text-right text-[11px] uppercase tracking-[0.2em] text-[#a89c99]">
      Precio {offer.priceLabel}
    </p>
    <details className="mt-2 text-[14px] text-[#d2c6c3] lg:mt-4">
      <summary className="cursor-pointer text-[11px] font-bold uppercase tracking-[0.22em] text-white">
        <span className="lg:hidden">Detalles y condiciones</span>
        <span className="hidden lg:inline">Condiciones</span>
      </summary>
      <p className="mt-3 text-[14px] leading-[1.5] text-[#e5d8d5] lg:hidden">{offer.description}</p>
      <ul className="mt-3 [&>li]:!list-disc space-y-2 pl-5 leading-[1.5]">
        {offer.conditions.map((condition) => (
          <li key={condition}>{condition}</li>
        ))}
      </ul>
    </details>
    <div className="mt-auto pt-3 lg:pt-6">
      <a href={href} target="_blank" className="primary-cta w-full text-center max-lg:!py-3">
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
  const [expandedPlans, setExpandedPlans] = useState<Record<string, boolean>>({});
  const toggleExpanded = (slug: string) =>
    setExpandedPlans((current) => ({ ...current, [slug]: !current[slug] }));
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
    <section id="planes" ref={setSectionRef} data-gsap="plans-root" className="scroll-mt-[60px]">
      {/* Bloque claro: rompe con el resto de la pagina (oscura) para que los planes resalten. */}
      <div className="border-t-4 border-[#fe0000] bg-[#f4efe8] pb-14 pt-14 lg:pb-20 lg:pt-20">
      <div className="section-shell">
        <div className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="section-kicker border-transparent bg-[#0d0d0d]">Planes Good Shape</span>
            <Heading className="mt-5 font-display text-4xl uppercase italic leading-none text-[#0d0d0d] md:text-5xl">
              ELIGE TU <br />
              <span className="text-[#fe0000]">MEMBRESÍA</span>
            </Heading>
          </div>
          <p className="max-w-md text-sm uppercase tracking-[0.2em] text-[#3a3a3a]">
            Membresías con cualquiera de nuestros coaches, o entrena por tu cuenta con Flex.
          </p>
        </div>
        <div className="mb-6 rounded-[24px] border border-white/10 bg-[#121212] p-4 md:mb-10 md:rounded-[28px] md:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#fe0000]">
            Paso 1 · Elige tu coach
          </p>
          <div role="radiogroup" aria-label="Elige tu coach" className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-4">
            {coaches.map((item) => {
              const selected = item.slug === coach.slug;

              return (
                <button
                  key={item.slug}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setCoachSlug(item.slug)}
                  className={`flex items-center gap-2.5 rounded-[18px] border p-2.5 text-left transition duration-300 sm:gap-4 sm:rounded-[22px] sm:p-4 ${
                    selected
                      ? "border-[#fe0000] bg-gradient-to-b from-[#1a0a0a] to-[#0d0d0d] shadow-[0_0_24px_rgba(254,0,0,0.16)]"
                      : "border-white/10 bg-[#0d0d0d] hover:border-white/30"
                  }`}
                >
                  <span className="relative h-10 w-10 shrink-0 sm:h-14 sm:w-14">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      className={`rounded-full border-2 object-cover ${selected ? "border-[#fe0000]" : "border-white/20"}`}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg uppercase italic text-white sm:hidden">
                      {item.firstName}
                    </span>
                    <span className="hidden font-display text-xl uppercase italic text-white sm:block">{item.name}</span>
                    <span className="mt-1 hidden text-[11px] font-bold uppercase tracking-[0.22em] text-[#d2c6c3] sm:block">
                      {item.role}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`hidden h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 sm:flex ${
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
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.28em] text-[#d00000]">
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
                className={`rounded-[18px] px-2 py-2 text-center transition duration-300 ${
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
        <p aria-hidden="true" className="text-center leading-[1.6] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#3a3a3a] lg:hidden">
          Desliza para comparar <span className="text-[#fe0000]">→</span>
        </p>
        <div
          ref={trackRef}
          onScroll={syncActivePlan}
          className="relative -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto overflow-y-hidden px-6 pb-6 pt-3 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:p-0 xl:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {memberships.map((plan) => {
            const sessions = sessionsByPlan[plan.slug] ?? plan.options[0].sessions;
            const option = plan.options.find((item) => item.sessions === sessions) ?? plan.options[0];
            const featured = Boolean(plan.featured);
            const expanded = Boolean(expandedPlans[plan.slug]);

            return (
              <article
                key={plan.slug}
                id={`plan-${plan.slug}`}
                data-gsap="plan-card"
                className={`relative flex w-[86%] shrink-0 snap-center scroll-mt-[160px] flex-col overflow-hidden rounded-[28px] p-5 lg:w-auto lg:p-7 lg:scroll-mt-[110px] ${
                  plan.featured
                    ? "border-2 border-white/40 bg-gradient-to-br from-[#e60000] via-[#c40000] to-[#7a0000] shadow-[0_18px_44px_rgba(230,0,0,0.5)]"
                    : "border border-white/10 bg-gradient-to-b from-[#1c1c1c] to-[#0e0e0e] shadow-[0_14px_32px_rgba(0,0,0,0.3)]"
                }`}
              >
                {plan.featured && (
                  <div className="self-start rounded-full bg-white px-3 py-0.5 text-[10px] font-black uppercase tracking-[0.22em] text-[#c00000] lg:absolute lg:right-4 lg:top-4 lg:py-1">
                    Mas completo
                  </div>
                )}
                <p className={`text-[10px] font-bold uppercase tracking-[0.2em] max-lg:leading-[1.6] lg:pr-32 lg:text-[11px] lg:tracking-[0.28em] ${featured ? "max-lg:hidden" : ""} ${featured ? "text-white" : "text-[#fe0000]"}`}>
                  {plan.tier}
                </p>
                <h3 className="mt-2 font-display text-2xl uppercase italic text-white md:text-4xl lg:mt-3">{plan.name}</h3>
                <p className={`mt-3 text-[15px] leading-[1.5] ${featured ? "text-white" : "text-[#d2c6c3]"} ${expanded ? "" : collapsedOnMobile}`}>
                  {plan.tagline}
                </p>
                <div
                  role="radiogroup"
                  aria-label={`Sesiones al mes de ${plan.name}`}
                  className={`mt-4 grid grid-cols-2 gap-2 rounded-full border p-1 lg:mt-6 ${
                    featured ? "border-white/30 bg-black/30" : "border-white/10 bg-black/40"
                  }`}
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
                        className={`whitespace-nowrap rounded-full px-1 py-2 text-[11px] font-black uppercase tracking-[0.08em] transition duration-300 lg:whitespace-normal lg:px-4 lg:py-2.5 lg:text-[12px] lg:tracking-[0.16em] ${
                          selected
                            ? featured
                              ? "bg-white text-[#c00000]"
                              : "bg-[#fe0000] text-white"
                            : featured
                              ? "text-white"
                              : "text-[#d2c6c3] hover:text-white"
                        }`}
                      >
                        {item.sessions} sesiones
                      </button>
                    );
                  })}
                </div>
                <div className={`mt-4 border-t pt-4 lg:mt-5 lg:pt-5 ${featured ? "border-white/30" : "border-white/10"}`}>
                  <p className="whitespace-nowrap font-display text-4xl font-black uppercase italic text-white lg:text-5xl">
                    {formatPrice(option.price)}{" "}
                    <span className="text-base font-medium not-italic text-[#dfd2cf]">/ mes</span>
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.06em] max-lg:leading-[1.5] text-[#eee2de] lg:mt-2 lg:text-[13px] lg:tracking-[0.16em]">
                    {option.sessions} sesiones al mes · {option.frequency}
                  </p>
                </div>
                <p className={`mt-6 text-[11px] font-bold uppercase tracking-[0.28em] ${featured ? "text-white" : "text-[#fe0000]"} ${expanded ? "" : collapsedOnMobile}`}>
                  {plan.featuresTitle}
                </p>
                <div
                  id={`features-${plan.slug}`}
                  className={`mt-4 flex flex-1 flex-col ${expanded ? "gap-3" : compactFeatures} ${
                    featured ? "text-white [&_.feature-dot]:bg-white" : "text-[#e5d8d5]"
                  }`}
                >
                  {plan.features.map((feature, index) => (
                    <div key={feature} className={index >= VISIBLE_FEATURES && !expanded ? collapsedOnMobile : undefined}>
                      <SingleFeature label={feature} />
                    </div>
                  ))}
                  {plan.note && (
                    <p
                      className={`mt-2 text-[13px] leading-[1.5] ${featured ? "text-white/85" : "text-[#a89c99]"} ${
                        expanded ? "" : collapsedOnMobile
                      }`}
                    >
                      {plan.note}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`features-${plan.slug}`}
                  onClick={() => toggleExpanded(plan.slug)}
                  className={`mt-3 self-start text-[11px] font-black uppercase tracking-[0.14em] underline underline-offset-4 lg:hidden ${
                    featured ? "text-white" : "text-[#ff5c5c]"
                  }`}
                >
                  {expanded ? "Ver menos" : "Ver todo lo que incluye"}
                </button>
                <a
                  href={whatsApp(
                    coach.whatsAppUrl,
                    `${plan.name} de ${option.sessions} sesiones con ${coach.firstName}`,
                  )}
                  target="_blank"
                  className={`mt-4 text-center max-lg:!py-3 lg:mt-8 ${
                    featured
                      ? "inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm lg:py-4  font-black uppercase tracking-[0.2em] text-[#c00000] shadow-[0_0_18px_rgba(255,255,255,0.35)] transition duration-300 hover:scale-[1.03] hover:text-[#c00000]"
                      : "primary-cta"
                  }`}
                >
                  Quiero inscribirme
                </a>
              </article>
            );
          })}
          <article
            id={`plan-${flexPlan.slug}`}
            data-gsap="plan-card"
            className="relative flex w-[86%] shrink-0 snap-center scroll-mt-[160px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-[#1c1c1c] to-[#0e0e0e] p-5 shadow-[0_14px_32px_rgba(0,0,0,0.3)] lg:col-span-2 lg:p-7 lg:w-auto lg:scroll-mt-[110px] xl:col-span-1"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] max-lg:leading-[1.6] text-[#fe0000] lg:text-[11px] lg:tracking-[0.28em]">{flexPlan.tier}</p>
            <h3 className="mt-2 font-display text-2xl uppercase italic text-white md:text-4xl lg:mt-3">{flexPlan.name}</h3>
            <p className={`mt-3 text-[15px] leading-[1.5] text-[#d2c6c3] ${expandedPlans[flexPlan.slug] ? "" : collapsedOnMobile}`}>
              {flexPlan.tagline}
            </p>
            <div
              role="radiogroup"
              aria-label={`Modalidad de ${flexPlan.name}`}
              className="mt-4 grid grid-cols-2 gap-2 rounded-full border border-white/10 bg-black/40 p-1 lg:mt-6"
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
                    className={`whitespace-nowrap rounded-full px-1 py-2 text-[11px] font-black uppercase tracking-[0.08em] transition duration-300 lg:whitespace-normal lg:px-4 lg:py-2.5 lg:text-[12px] lg:tracking-[0.16em] ${
                      selected ? "bg-[#fe0000] text-white" : "text-[#d2c6c3] hover:text-white"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 border-t border-white/10 pt-4 lg:mt-5 lg:pt-5">
              <p className="whitespace-nowrap font-display text-4xl font-black uppercase italic text-white lg:text-5xl">
                {formatPrice(flexOption.price)}{" "}
                <span className="text-base font-medium not-italic text-[#dfd2cf]">/ mes</span>
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.06em] max-lg:leading-[1.5] text-[#eee2de] lg:mt-2 lg:text-[13px] lg:tracking-[0.16em]">
                Horario: {flexPlan.hours.join(" · ")}
              </p>
            </div>
            <p className={`mt-6 text-[11px] font-bold uppercase tracking-[0.28em] text-[#fe0000] ${expandedPlans[flexPlan.slug] ? "" : collapsedOnMobile}`}>
              Incluye
            </p>
            <div
              id={`features-${flexPlan.slug}`}
              className={`mt-4 flex flex-1 flex-col text-[#e5d8d5] ${expandedPlans[flexPlan.slug] ? "gap-3" : compactFeatures}`}
            >
              {flexOption.features.map((feature, index) => (
                <div
                  key={feature}
                  className={index >= VISIBLE_FEATURES && !expandedPlans[flexPlan.slug] ? collapsedOnMobile : undefined}
                >
                  <SingleFeature label={feature} />
                </div>
              ))}
              <div className={`mt-2 space-y-3 ${expandedPlans[flexPlan.slug] ? "" : collapsedOnMobile}`}>
                <p className="text-[13px] leading-[1.5] text-[#a89c99]">{flexOption.excludes.join(". ")}.</p>
                <p className="text-[13px] leading-[1.5] text-[#a89c99]">{flexPlan.hoursNote}</p>
              </div>
            </div>
            <button
              type="button"
              aria-expanded={Boolean(expandedPlans[flexPlan.slug])}
              aria-controls={`features-${flexPlan.slug}`}
              onClick={() => toggleExpanded(flexPlan.slug)}
              className="mt-3 self-start text-[11px] font-black uppercase tracking-[0.14em] text-[#ff5c5c] underline underline-offset-4 lg:hidden"
            >
              {expandedPlans[flexPlan.slug] ? "Ver menos" : "Ver todo lo que incluye"}
            </button>
            <a
              href={whatsApp(DEFAULT_WHATSAPP_URL, `${flexPlan.name} (${flexOption.name})`)}
              target="_blank"
              className="primary-cta mt-4 text-center max-lg:!py-3 lg:mt-8"
            >
              Quiero inscribirme
            </a>
          </article>
        </div>
        </div>
      </div>
      </div>

      <div className="bg-[#080808] pb-20 pt-16">
      <div className="section-shell">
        <div
          id="ofertas"
          data-gsap="offers-root"
          className="scroll-mt-24 overflow-hidden rounded-[32px] border-2 border-[#fe0000] bg-gradient-to-b from-[#2a0505] to-[#0d0d0d] shadow-[0_0_40px_rgba(254,0,0,0.22)]"
        >
          <div className="bg-[#fe0000] px-6 py-4 md:px-8 lg:py-5">
            <p className="text-[11px] font-black uppercase tracking-[0.32em] text-white/90">Ofertas especiales</p>
            <h3 className="mt-1 font-display text-3xl uppercase italic leading-none text-white md:text-4xl">
              ¡Ahorra en tu membresía!
            </h3>
          </div>
          <p aria-hidden="true" className={`${swipeHint} pt-3 lg:hidden`}>
            Desliza para ver las ofertas <span className="text-[#fe0000]">→</span>
          </p>
          <div className={`${swipeTrack} scroll-px-4 px-4 pb-5 pt-3 md:p-8 lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible`}>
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
          <p className="px-6 pb-5 text-center text-[11px] uppercase leading-[1.6] tracking-[0.14em] text-[#d2c6c3] md:px-8 lg:pb-6 lg:text-[12px] lg:tracking-[0.2em]">
            Las ofertas aplican a las membresías Básico y Plus y no son acumulables entre sí.
          </p>
        </div>

        <div id="programas" data-gsap="programs-root" className="mt-12 scroll-mt-24 md:mt-16">
          <div className="mb-3 flex items-center gap-4 md:mb-8">
            <span className="section-kicker">Programas adicionales</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <p aria-hidden="true" className={`${swipeHint} md:hidden`}>
            Desliza para ver los programas <span className="text-[#fe0000]">→</span>
          </p>
          <div className={`${swipeTrack} -mx-6 scroll-px-6 px-6 pb-2 pt-3 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:p-0`}>
            {programs.map((program) => {
              const programCoach = coaches.find((item) => item.slug === program.coach);
              const expanded = Boolean(expandedPlans[program.slug]);

              return (
                <article
                  data-gsap="program-card"
                  key={program.slug}
                  id={`plan-${program.slug}`}
                  className="flex w-[86%] shrink-0 snap-center scroll-mt-[110px] flex-col rounded-[24px] border border-white/10 bg-[#111111] p-5 md:w-auto md:p-6"
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#fe0000] max-md:leading-[1.6] md:text-[11px] md:tracking-[0.28em]">
                    {program.tier}
                  </p>
                  <h3 className="mt-2 font-display text-2xl uppercase italic text-white md:mt-3">{program.name}</h3>
                  <p className={`mt-2 text-[15px] leading-[1.5] text-[#d2c6c3] ${expanded ? "" : collapsedBelowMd}`}>
                    {program.tagline}
                  </p>
                  <p className="mt-3 border-t border-white/10 pt-3 font-display text-3xl uppercase italic text-white md:mt-4 md:pt-4">
                    {programPrice(program)}
                    {program.price !== null && (
                      <span className="text-base font-medium not-italic text-[#dfd2cf]"> / mes</span>
                    )}
                  </p>
                  {program.priceNote && (
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#eee2de] max-md:leading-[1.5] md:mt-2 md:text-[13px] md:tracking-[0.16em]">
                      {program.priceNote}
                    </p>
                  )}
                  <div
                    id={`features-${program.slug}`}
                    className={`mt-4 flex flex-1 flex-col text-[#e5d8d5] md:mt-5 ${expanded ? "gap-3" : compactFeaturesBelowMd}`}
                  >
                    {program.features.map((feature, index) => (
                      <div key={feature} className={index >= VISIBLE_FEATURES && !expanded ? collapsedBelowMd : undefined}>
                        <SingleFeature label={feature} />
                      </div>
                    ))}
                    {program.note && (
                      <p className={`mt-2 text-[13px] leading-[1.5] text-[#a89c99] ${expanded ? "" : collapsedBelowMd}`}>
                        {program.note}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`features-${program.slug}`}
                    onClick={() => toggleExpanded(program.slug)}
                    className="mt-3 self-start text-[11px] font-black uppercase tracking-[0.14em] text-[#ff5c5c] underline underline-offset-4 md:hidden"
                  >
                    {expanded ? "Ver menos" : "Ver todo lo que incluye"}
                  </button>
                  <a
                    href={whatsApp(programCoach?.whatsAppUrl ?? DEFAULT_WHATSAPP_URL, program.name)}
                    target="_blank"
                    className="secondary-cta mt-4 text-center max-md:!py-3 md:mt-6"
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
      </div>
    </section>
  );
});

PricingSection.displayName = "PricingSection";

export default PricingSection;
