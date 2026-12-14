"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { registerGsap, shouldReduceMotion } from "@/lib/gsap";
import { coaches } from "@/lib/coaches";

const sharedPlans = ["Basico", "Good Shape", "Premium", "Elite", "Kids & Teens", "Online Coaching"];

export default function OurTeam() {
  const root = useRef<HTMLElement>(null);

  registerGsap();

  useGSAP(
    () => {
      if (shouldReduceMotion()) {
        return;
      }

      gsap.from("[data-gsap=coach-card]", {
        y: 56,
        opacity: 0,
        duration: 0.75,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 76%",
          once: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section id="our-team" ref={root} className="scroll-mt-24 bg-[#0f0f0f] py-20">
      <div className="section-shell">
        <div className="mb-12 text-center">
          <h2 className="font-display text-4xl uppercase italic text-white md:text-5xl">
            LOS <span className="text-[#fe0000]">COACHES</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm uppercase tracking-[0.2em] text-[#d2c6c3]">
            Dos coaches, los mismos planes. Tu eliges con quien entrenar.
          </p>
        </div>
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 md:grid-cols-2">
            {coaches.map((coach) => (
              <article
                data-gsap="coach-card"
                key={coach.slug}
                className="flex flex-col rounded-[28px] border border-white/10 bg-[#121212] p-6"
              >
                <div className="mb-6 flex items-center gap-5">
                  <div className="relative h-24 w-24 shrink-0">
                    <div className="absolute inset-0 rounded-full bg-[#fe0000] blur-md opacity-30" />
                    <Image
                      src={coach.image}
                      alt={coach.name}
                      fill
                      className="relative rounded-full border-2 border-[#fe0000] object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl uppercase italic text-white">{coach.name}</h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.22em] text-[#fe0000]">
                      {coach.role}
                    </p>
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  {coach.bio.map((line) => (
                    <p key={line} className="text-sm leading-6 text-[#e5d8d5]">
                      {line}
                    </p>
                  ))}
                </div>
                <Link href={coach.href} className="secondary-cta mt-6 w-full text-center">
                  Entrenar con {coach.firstName}
                </Link>
              </article>
            ))}
          </div>
          <div
            data-gsap="coach-card"
            className="mt-6 flex flex-col gap-6 rounded-[28px] border border-[#fe0000] bg-gradient-to-b from-[#1a0a0a] to-[#0d0d0d] p-6 shadow-[0_0_28px_rgba(254,0,0,0.18)] md:flex-row md:items-center md:justify-between md:p-8"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#fe0000]">
                Mismos planes con ambos coaches
              </p>
              <h3 className="mt-3 font-display text-3xl uppercase italic text-white">Planes Good Shape</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {sharedPlans.map((plan) => (
                  <li
                    key={plan}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e5d8d5]"
                  >
                    {plan}
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/plans" className="primary-cta shrink-0 text-center">
              Ver planes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
