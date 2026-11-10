"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const ITEMS = [
  { t: "Fashion" },
  { t: "luxury", serif: true },
  { t: "Independent hotels" },
  { t: "restaurants", serif: true },
  { t: "Lifestyle" },
];

function Star() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className="mq-star mx-[0.35em] size-[0.55em] shrink-0 text-lime">
      <path
        d="M20 0v40M0 20h40M5.86 5.86l28.28 28.28M34.14 5.86 5.86 34.14"
        stroke="currentColor"
        strokeWidth="5"
      />
    </svg>
  );
}

/** Endless band of client sectors. Speeds up and flips direction with the scroll. */
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const loop = gsap.to(".mq-track", { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
      // Start far into the timeline so it can also run backwards.
      loop.totalTime(loop.duration() * 500);

      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(1, 7, Math.abs(self.getVelocity()) / 220);
          gsap
            .timeline({ overwrite: true })
            .to(loop, { timeScale: self.direction * boost, duration: 0.25, ease: "power2.out" })
            .to(loop, { timeScale: self.direction, duration: 1.4, ease: "power2.out" });
        },
      });

      gsap.to(".mq-star", {
        rotate: 360,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 },
      });
    },
    { scope: root },
  );

  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((it) => (
        <span key={it.t} className="flex items-center">
          <span className={it.serif ? "serif normal-case" : ""}>{it.t}</span>
          <Star />
        </span>
      ))}
    </div>
  );

  return (
    <div ref={root} className="overflow-hidden pb-6 pt-16 md:pb-10 md:pt-24" aria-label="Sectors we work with">
      <p className="label mb-6 px-5 text-mute md:px-8">(Brands we build for)</p>
      <div className="mq-track display flex w-max whitespace-nowrap text-[13vw] leading-none md:text-[8.5vw]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
