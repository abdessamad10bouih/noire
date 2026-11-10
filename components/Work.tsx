"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import verane from "@/assets/images/work-verane.jpg";
import solene from "@/assets/images/work-solene.jpg";
import cuivre from "@/assets/images/work-cuivre.jpg";
import oro from "@/assets/images/work-oro.jpg";
import cercle from "@/assets/images/work-cercle.jpg";
import { Arrow, Roll } from "./ui";

type Project = {
  client: string;
  sector: string;
  services: string;
  year: string;
  img: StaticImageData;
  alt: string;
  wide?: boolean;
  pos?: string;
};

const PROJECTS: Project[] = [
  {
    client: "Maison Vérane",
    sector: "Fashion house, Paris",
    services: "Brand identity · Campaign",
    year: "2026",
    img: verane,
    alt: "Model in a cropped sweatsuit standing on a concrete rooftop beside a basketball hoop",
    pos: "50% 30%",
  },
  {
    client: "Hôtel Solène",
    sector: "Independent hotel, Côte d’Azur",
    services: "Web design · Art direction",
    year: "2025",
    img: solene,
    alt: "Hotel pool lined with palm trees and white sun loungers in black and white",
    wide: true,
  },
  {
    client: "Cuivre",
    sector: "Restaurant, Paris 11e",
    services: "Identity · Photography",
    year: "2025",
    img: cuivre,
    alt: "Restaurant dining room with dark timber screens and set tables",
    wide: true,
  },
  {
    client: "Oro Sartoria",
    sector: "Tailoring, Milan",
    services: "Digital experience",
    year: "2024",
    img: oro,
    alt: "Close crop of a man buttoning a dark tailored suit jacket",
    pos: "50% 35%",
  },
  {
    client: "Cercle",
    sector: "Concept store, Copenhagen",
    services: "Creative direction",
    year: "2024",
    img: cercle,
    alt: "Man sitting on a ledge in front of a white wall with a circular cut-out",
    pos: "50% 50%",
  },
];

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      SplitText.create(".work-title", {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            stagger: 0.08,
            duration: 1.4,
            scrollTrigger: { trigger: ".work-title", start: "top 85%" },
          }),
      });

      const mm = gsap.matchMedia();

      // Desktop: pin the section and scroll the reel sideways.
      mm.add("(min-width: 1024px)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;

        const reel = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".work-pin",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const n = Math.min(PROJECTS.length, Math.floor(self.progress * PROJECTS.length) + 1);
              if (counter.current) counter.current.textContent = String(n).padStart(2, "0");
            },
          },
        });

        gsap.to(".work-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ".work-pin", start: "top top", end: () => `+=${distance()}`, scrub: true },
        });

        gsap.utils.toArray<HTMLElement>(".work-media").forEach((media) => {
          gsap.fromTo(
            media,
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: media.parentElement,
                containerAnimation: reel,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });

        gsap.from(".work-card", {
          yPercent: 12,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1.4,
          scrollTrigger: { trigger: ".work-pin", start: "top 70%" },
        });
      });

      // Mobile / tablet: a vertical stack with clip reveals.
      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".work-frame").forEach((frame) => {
          gsap.from(frame, {
            clipPath: "inset(18% 8% 18% 8%)",
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: frame, start: "top 88%" },
          });
          gsap.from(frame.querySelector(".work-media"), {
            scale: 1.25,
            duration: 1.8,
            scrollTrigger: { trigger: frame, start: "top 88%" },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" aria-labelledby="work-heading" className="relative">
      <div className="work-pin relative flex flex-col lg:h-[100svh] lg:overflow-hidden">
        <div className="flex items-end justify-between gap-6 px-5 pb-8 pt-16 md:px-8 lg:pb-6 lg:pt-16">
          <div>
            <p className="label mb-4 text-mute">(01) — Selected work</p>
            <h2 id="work-heading" className="work-title display text-[clamp(3rem,9vw,8.5rem)]">
              Selected <span className="serif text-lime">work</span>
            </h2>
          </div>
          <div className="hidden text-right lg:block">
            <p className="label text-mute">2024 — 2026</p>
            <p className="mt-2 font-mono text-3xl tabular-nums">
              <span ref={counter}>01</span>
              <span className="text-mute">/0{PROJECTS.length}</span>
            </p>
          </div>
        </div>

        <div
          ref={track}
          className="flex flex-col gap-12 px-[var(--gap)] lg:min-h-0 lg:w-max lg:flex-1 lg:flex-row lg:gap-[var(--gap)] lg:pb-14"
        >
          {PROJECTS.map((p, i) => (
            <article
              key={p.client}
              className={`work-card group flex flex-col gap-4 lg:h-full ${p.wide ? "lg:w-[52vw]" : "lg:w-[30vw]"}`}
            >
              <div
                className={`work-frame tile bg-card lg:min-h-0 lg:flex-1 ${p.wide ? "aspect-[4/3]" : "aspect-[4/5]"} lg:aspect-auto`}
              >
                <div className="work-media absolute inset-y-0 -left-[10%] w-[120%]">
                  <Image
                    src={p.img}
                    alt={p.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.04]"
                    style={{ objectPosition: p.pos ?? "50% 50%" }}
                  />
                </div>
                {/* Acid wash on hover */}
                <div className="absolute inset-0 bg-lime opacity-0 mix-blend-multiply transition-opacity duration-700 ease-out-expo group-hover:opacity-100" />
                <span className="label absolute left-4 top-4 rounded-full bg-ink/70 px-2.5 py-1 backdrop-blur">
                  N°0{i + 1}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 px-1">
                <div>
                  <h3 className="text-2xl font-bold tracking-[-0.04em] md:text-3xl">{p.client}</h3>
                  <p className="mt-1 text-sm text-mute">{p.sector}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm">{p.services}</p>
                  <p className="label mt-1 text-mute">{p.year}</p>
                </div>
              </div>
            </article>
          ))}

          {/* Closing tile */}
          <a
            href="#contact"
            className="work-card tile group flex aspect-[4/5] flex-col justify-between bg-lime p-6 text-ink lg:aspect-auto lg:mb-[4.5rem] lg:w-[30vw]"
          >
            <p className="label">(N°06 — Yours?)</p>
            <p className="display text-[clamp(3rem,5.4vw,6rem)]">
              Your brand,
              <br />
              <span className="serif">next.</span>
            </p>
            <span className="inline-flex items-center gap-2 text-lg font-semibold">
              <Roll>Start a project</Roll>
              <Arrow className="transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
            </span>
          </a>
        </div>

        <div className="absolute inset-x-5 bottom-6 hidden h-px bg-line md:inset-x-8 lg:block">
          <div className="work-progress h-full origin-left scale-x-0 bg-lime" />
        </div>
      </div>
    </section>
  );
}
