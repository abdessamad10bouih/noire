"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import principleImg from "@/assets/images/principle.jpg";

const STATS = [
  { value: 12, suffix: "", label: "Years in Paris" },
  { value: 140, suffix: "+", label: "Launches shipped" },
  { value: 9, suffix: "", label: "Countries, one studio" },
  { value: 100, suffix: "%", label: "Independent" },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Statement inks in word by word as it crosses the viewport.
      const words = SplitText.create(".about-statement", { type: "words", wordsClass: "about-word" });
      gsap.fromTo(
        words.words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ".about-statement", start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      gsap.from(".about-mark", {
        scaleX: 0,
        ease: "none",
        scrollTrigger: { trigger: ".about-mark", start: "top 70%", end: "top 50%", scrub: true },
      });

      gsap.fromTo(".about-paper", { clipPath: "inset(6% 3% 0% 3% round 18px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 18px)",
        ease: "none",
        scrollTrigger: { trigger: ".about-paper", start: "top bottom", end: "top 25%", scrub: true },
      });

      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const end = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => (el.textContent = String(Math.round(obj.v))),
        });
      });

      gsap.from(".about-copy > *", {
        y: 30,
        autoAlpha: 0,
        stagger: 0.1,
        scrollTrigger: { trigger: ".about-copy", start: "top 85%" },
      });

      gsap.from(".principle", {
        y: 80,
        autoAlpha: 0,
        stagger: 0.09,
        duration: 1.4,
        scrollTrigger: { trigger: ".principles", start: "top 80%" },
      });
      gsap.to(".principle-img", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: ".principles", start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" aria-labelledby="about-heading" className="px-[var(--gap)] pt-[var(--gap)] lg:pt-24">
      <div className="about-paper tile bg-paper px-5 pb-10 pt-8 text-ink md:px-8 md:pb-14 lg:px-12 lg:pt-12">
        <div className="mb-14 flex items-start justify-between md:mb-24">
          <p className="label">(02) — About</p>
          <p className="label hidden text-right md:block">
            An independent studio
            <br />
            Paris, since 2014
          </p>
        </div>

        <h2
          id="about-heading"
          className="about-statement max-w-[20ch] text-[clamp(2.3rem,5.9vw,6.6rem)] font-bold leading-[0.95] tracking-[-0.05em]"
        >
          We’re not here to make things look pretty. We’re here to make things{" "}
          <span className="relative inline-block">
            <span
              aria-hidden
              className="about-mark absolute inset-x-[-0.06em] bottom-[0.06em] top-[0.18em] -z-10 origin-left bg-lime"
            />
            <span className="serif">matter.</span>
          </span>
        </h2>

        <div className="mt-16 grid gap-12 md:mt-28 lg:grid-cols-12">
          <div className="about-copy space-y-5 text-lg leading-relaxed text-ink/80 lg:col-span-5 lg:col-start-1">
            <p>
              NOIRÉ is an independent creative agency based in Paris, working with ambitious
              businesses across Europe. We’re a small, senior team of designers, art directors and
              developers. No account layers, no hand-offs, no hiding behind decks.
            </p>
            <p>
              We help brands establish a strong identity and build digital experiences that make
              people remember them, for fashion houses, luxury maisons, independent hotels,
              restaurants and lifestyle companies who would rather be unforgettable than safe.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 self-end lg:col-span-6 lg:col-start-7">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col border-t border-ink/15 pt-4">
                <dt className="label order-2 mt-2 text-ink/60">{s.label}</dt>
                <dd className="display text-[clamp(3rem,5.5vw,5.5rem)] tabular-nums">
                  <span className="stat-num" data-value={s.value}>
                    {s.value}
                  </span>
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Principles — the studio's shorthand */}
      <div className="principles mt-[var(--gap)] grid gap-[var(--gap)] md:grid-cols-2">
        <div className="principle tile group flex min-h-[200px] flex-col justify-between bg-card p-6 md:min-h-[240px]">
          <p className="text-4xl font-bold tracking-[-0.04em] md:text-5xl">
            <span className="inline-block transition-all duration-500 group-hover:hidden">Aa</span>
            <span className="serif hidden text-lime group-hover:inline-block">Aa</span>
          </p>
          <div>
            <h3 className="text-xl font-bold">Typography-led</h3>
            <p className="mt-2 text-mute">Bold editorial typography. Words carry the weight.</p>
          </div>
        </div>

        <div className="principle tile flex min-h-[200px] flex-col justify-between bg-paper p-6 text-ink md:min-h-[240px]">
          <p className="text-4xl font-bold tracking-[-0.04em] md:text-5xl">01</p>
          <div>
            <h3 className="text-xl font-bold">Minimal</h3>
            <p className="mt-2 text-ink/60">Strong whitespace and grids. One idea, held well.</p>
          </div>
        </div>

        <div className="principle tile flex min-h-[320px] flex-col justify-between bg-lime p-6 text-ink md:min-h-[480px]">
          <div>
            <p className="text-4xl font-bold tracking-[-0.04em] md:text-5xl">NO.</p>
            <h3 className="mt-6 text-xl font-bold">Unexpected</h3>
            <p className="mt-2 text-ink/70">A distinctive visual identity. Never the safe beige.</p>
          </div>
          <p className="display text-[clamp(4rem,10vw,10rem)] leading-[0.8] opacity-90">Non.</p>
        </div>

        <div className="principle tile min-h-[380px] bg-card md:min-h-[480px]">
          <div className="principle-img absolute inset-x-0 -top-[12%] h-[124%]">
            <Image
              src={principleImg}
              alt="White angular building facade with a street lamp, in black and white"
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="label absolute bottom-5 left-5 rounded-full bg-paper/85 px-2.5 py-1 text-ink backdrop-blur">Fig. 02 — Built, not decorated</p>
        </div>
      </div>
    </section>
  );
}
