"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, onSiteLoaded, prefersReducedMotion } from "@/lib/gsap";
import heroImg from "@/assets/images/hero.jpg";
import { Arrow, Magnetic, ParisTime, Roll } from "./ui";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const reduce = prefersReducedMotion();

      // Scroll parallax: the photo drifts, the headline card eases back.
      if (!reduce) {
        gsap.to(".hero-photo-inner", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-headline", {
          yPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      }

      return onSiteLoaded(
        contextSafe!(() => {
          if (reduce) return;
          const split = SplitText.create(".hero-headline", {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
          });
          const desc = SplitText.create(".hero-desc", { type: "lines", mask: "lines" });

          gsap
            .timeline({ delay: 0.15 })
            .from(split.lines, { yPercent: 115, rotate: 3, duration: 1.5, stagger: 0.09 }, 0)
            .from(".hero-photo", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" }, 0)
            .from(".hero-photo img", { scale: 1.35, duration: 2.2, ease: "expo.out" }, 0.3)
            .from(".hero-lime", { clipPath: "inset(0% 0% 100% 0%)", duration: 1.3, ease: "expo.inOut" }, 0.2)
            .from(".hero-label", { autoAlpha: 0, y: 12, duration: 1, stagger: 0.06 }, 0.5)
            .from(desc.lines, { yPercent: 100, duration: 1.2, stagger: 0.07 }, 0.6)
            .from(".hero-cta", { autoAlpha: 0, y: 24, duration: 1.2, stagger: 0.08 }, 0.75);
        }),
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      className="grid gap-[var(--gap)] px-[var(--gap)] pt-[76px] lg:h-[100svh] lg:min-h-[720px] lg:grid-cols-12 lg:grid-rows-[1.25fr_1fr] lg:pb-[var(--gap)]"
    >
      {/* Headline tile */}
      <div className="tile flex min-h-[calc(100svh-86px)] flex-col justify-between gap-10 bg-card p-5 md:p-8 lg:col-span-8 lg:row-span-2 lg:min-h-0">
        <div className="flex items-start justify-between gap-4">
          <p className="hero-label label text-mute">(Independent creative agency)</p>
          <p className="hero-label label text-right text-mute">
            Paris — Europe
            <br />
            Est. 2014
          </p>
        </div>

        <h1 className="hero-headline display text-[clamp(3.1rem,14.5vw,6rem)] lg:text-[clamp(3.1rem,8.7vw,11rem)] will-change-transform">
          Good ideas
          <br />
          deserve <span className="serif text-lime">better</span>
          <br />
          execution.
        </h1>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="hero-desc max-w-[25rem] text-lg leading-snug text-paper/80 md:text-xl">
            We build identities, digital experiences and visual worlds for brands that refuse to
            blend in.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Magnetic className="hero-cta" strength={0.25}>
              <a
                href="#work"
                className="group inline-flex h-14 items-center gap-3 rounded-[12px] bg-lime px-6 font-semibold text-ink transition-transform duration-300 active:scale-[0.97]"
              >
                <Roll>Explore our work</Roll>
                <Arrow className="rotate-90 transition-transform duration-500 ease-out-expo group-hover:rotate-[135deg]" />
              </a>
            </Magnetic>
            <Magnetic className="hero-cta" strength={0.25}>
              <a
                href="#contact"
                className="group inline-flex h-14 items-center gap-3 rounded-[12px] border border-paper/25 px-6 font-semibold transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink active:scale-[0.97]"
              >
                <Roll>Start a project</Roll>
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Photo tile */}
      <figure className="hero-photo tile aspect-[4/5] bg-card lg:col-span-4 lg:aspect-auto">
        <div className="hero-photo-inner absolute inset-x-0 -top-[12%] h-[124%]">
          <Image
            src={heroImg}
            alt="Black and white portrait of a model in a dark coat against a grey backdrop"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 34vw, 100vw"
            className="object-cover object-[50%_25%]"
          />
        </div>
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-paper">
          <span className="label">Fig. 01</span>
          <span className="label text-right">
            Maison Vérane
            <br />
            SS—26 Campaign
          </span>
        </figcaption>
      </figure>

      {/* Lime tile: live Paris clock */}
      <div className="hero-lime tile flex min-h-[260px] flex-col justify-between bg-lime p-5 text-ink md:p-6 lg:col-span-4 lg:min-h-0">
        <div className="flex items-start justify-between">
          <p className="label">(Local time)</p>
          <p className="label text-right">
            48.8566° N
            <br />
            2.3522° E
          </p>
        </div>
        <p className="display text-[clamp(3.2rem,5.5vw,6.5rem)] tracking-[-0.07em] tabular-nums">
          <ParisTime seconds />
        </p>
        <p className="max-w-[18rem] text-[15px] leading-snug">
          Somewhere in Le Marais, someone is moving a logo by one pixel. On purpose.
        </p>
      </div>
    </section>
  );
}
