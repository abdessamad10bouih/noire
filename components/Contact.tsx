"use client";

import { useRef, useState } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Arrow, Magnetic, ParisTime, Roll } from "./ui";

const EMAIL = "hello@noire.studio";
const NEEDS = ["Brand identity", "Web design", "Creative direction", "Digital experience", "Not sure yet"];
const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
];
const WORDMARK = ["N", "O", "I", "R", "É"];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [needs, setNeeds] = useState<string[]>([]);

  const toggle = (n: string) =>
    setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));

  const subject = needs.length ? `New project — ${needs.join(", ")}` : "New project";
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        ".contact-tile",
        { clipPath: "inset(8% 4% 0% 4% round 18px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 18px)",
          ease: "none",
          scrollTrigger: { trigger: ".contact-tile", start: "top bottom", end: "top 30%", scrub: true },
        },
      );

      SplitText.create(".contact-title", {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 115,
            rotate: 2,
            stagger: 0.1,
            duration: 1.5,
            scrollTrigger: { trigger: ".contact-title", start: "top 80%" },
          }),
      });

      gsap.from(".contact-fade", {
        y: 30,
        autoAlpha: 0,
        stagger: 0.08,
        scrollTrigger: { trigger: ".contact-fade", start: "top 90%" },
      });

      // Giant wordmark rises letter by letter.
      gsap.from(".wm-letter", {
        yPercent: 100,
        stagger: 0.07,
        duration: 1.6,
        scrollTrigger: { trigger: ".wordmark", start: "top 95%" },
      });

      // …and each letter leans toward the pointer.
      if (!window.matchMedia("(pointer: fine)").matches) return;
      const letters = gsap.utils.toArray<HTMLElement>(".wm-inner");
      const setters = letters.map((l) => gsap.quickTo(l, "y", { duration: 0.6, ease: "power3.out" }));
      const wm = root.current!.querySelector<HTMLElement>(".wordmark")!;
      const move = (e: PointerEvent) => {
        letters.forEach((l, i) => {
          const r = l.getBoundingClientRect();
          const dist = Math.abs(e.clientX - (r.left + r.width / 2));
          setters[i](-Math.max(0, 1 - dist / (r.width * 1.4)) * r.height * 0.12);
        });
      };
      const leave = () => setters.forEach((s) => s(0));
      wm.addEventListener("pointermove", move);
      wm.addEventListener("pointerleave", leave);
      return () => {
        wm.removeEventListener("pointermove", move);
        wm.removeEventListener("pointerleave", leave);
      };
    },
    { scope: root },
  );

  return (
    <footer ref={root} id="contact" aria-labelledby="contact-heading" className="px-[var(--gap)] pb-[var(--gap)]">
      <div className="contact-tile tile bg-lime px-5 pb-8 pt-8 text-ink md:px-8 lg:px-12 lg:pt-12">
        <div className="flex items-start justify-between gap-6">
          <p className="label">(04) — Contact</p>
          <p className="label text-right">
            Replies within
            <br />
            one working day
          </p>
        </div>

        <h2
          id="contact-heading"
          className="contact-title display mt-16 text-[clamp(3rem,9.6vw,12rem)] md:mt-24"
        >
          Have something
          <br />
          in mind? Let’s
          <br />
          make it <span className="serif">real.</span>
        </h2>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:items-end">
          <div className="contact-fade lg:col-span-7">
            <p className="label mb-4">What are you after?</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Project type">
              {NEEDS.map((n) => {
                const on = needs.includes(n);
                return (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(n)}
                    className={`h-11 rounded-full border px-5 text-[15px] font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.96] ${
                      on ? "border-ink bg-ink text-lime" : "border-ink/25 hover:border-ink"
                    }`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
            <a
              href={`mailto:${EMAIL}`}
              className="link-draw mt-10 inline-block text-[clamp(1.8rem,4.2vw,3.6rem)] font-bold tracking-[-0.045em]"
            >
              {EMAIL}
            </a>
          </div>

          <div className="contact-fade flex lg:col-span-5 lg:justify-end">
            <Magnetic strength={0.3}>
              <a
                href={mailto}
                className="group flex size-44 flex-col items-center justify-center gap-2 rounded-full bg-ink text-center font-semibold text-lime transition-transform duration-500 ease-out-expo hover:scale-105 active:scale-[0.97] md:size-52"
              >
                <Arrow className="size-6 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                <Roll>Start a project</Roll>
                {needs.length > 0 && (
                  <span className="label text-lime/70">
                    {needs.length} selected
                  </span>
                )}
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-20 grid gap-8 border-t border-ink/20 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="label mb-2 text-ink/60">Studio</p>
            <p className="leading-snug">
              14 Rue Charlot
              <br />
              75003 Paris, France
            </p>
          </div>
          <div>
            <p className="label mb-2 text-ink/60">New business</p>
            <a href={`mailto:${EMAIL}`} className="link-draw">
              {EMAIL}
            </a>
          </div>
          <div>
            <p className="label mb-2 text-ink/60">Follow</p>
            <ul className="flex gap-4">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="link-draw">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-2 text-ink/60">Paris time</p>
            <p className="tabular-nums">
              <ParisTime />
            </p>
          </div>
        </div>
      </div>

      <div className="wordmark mt-[var(--gap)] flex select-none justify-between overflow-hidden pt-6" aria-hidden>
        {WORDMARK.map((l, i) => (
          <span key={i} className="block overflow-hidden px-[0.5vw] pt-[4vw]">
            <span className="wm-letter block">
              <span className="wm-inner display block text-[28vw] leading-[0.78] tracking-normal">{l}</span>
            </span>
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-3 px-3 pb-3 pt-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 NOIRÉ. Independent creative agency, Paris.</p>
        <p className="label">Made slowly, in Paris</p>
        <a href="#top" className="group inline-flex items-center gap-2 text-paper">
          <Roll>Back to top</Roll>
          <Arrow className="-rotate-45" />
        </a>
      </div>
    </footer>
  );
}
