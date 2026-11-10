"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import identity from "@/assets/images/svc-identity.jpg";
import web from "@/assets/images/svc-web.jpg";
import direction from "@/assets/images/svc-direction.jpg";
import digital from "@/assets/images/svc-digital.jpg";

const SERVICES = [
  {
    title: "Brand Identity",
    lead: "Logos, visual identities, brand strategy.",
    body: "We find the feeling first, then build the system that carries it, from the mark to the last page of the guidelines.",
    items: ["Strategy & positioning", "Logo & wordmark", "Identity systems", "Guidelines"],
    img: identity,
  },
  {
    title: "Web Design",
    lead: "Premium websites and digital experiences.",
    body: "Editorial sites with the pace of a magazine and the clarity of a good shop window. Built to be read, used and remembered.",
    items: ["UX & art direction", "Editorial sites", "E-commerce", "Design systems"],
    img: web,
  },
  {
    title: "Creative Direction",
    lead: "Art direction, campaigns and photography.",
    body: "Concepts, casting, sets and shoots. One point of view across every image a brand puts into the world.",
    items: ["Campaign concepts", "Photo & film", "Art direction", "Social content"],
    img: direction,
  },
  {
    title: "Digital Experiences",
    lead: "Interactive websites and creative development.",
    body: "Motion, interaction and code that feels hand-made. The details people don’t notice until they’re missing.",
    items: ["Creative development", "Motion & WebGL", "Interactive campaigns", "Headless builds"],
    img: digital,
  },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const handlers = useRef<{ enter: (i: number) => void; leave: () => void } | null>(null);

  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion()) return;

      SplitText.create(".svc-title", {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            stagger: 0.08,
            duration: 1.4,
            scrollTrigger: { trigger: ".svc-title", start: "top 85%" },
          }),
      });

      gsap.utils.toArray<HTMLElement>(".svc-row").forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 88%" } });
        tl.from(row.querySelector(".svc-line"), { scaleX: 0, duration: 1.4, ease: "expo.inOut" })
          .from(row.querySelector(".svc-name"), { yPercent: 105, duration: 1.2 }, 0.25)
          .from(row.querySelectorAll(".svc-fade"), { autoAlpha: 0, y: 16, duration: 1, stagger: 0.06 }, 0.4);
      });

      // Floating preview that trails the pointer (fine pointers only).
      if (!window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) return;
      const el = preview.current!;
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
      const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });
      const rTo = gsap.quickTo(el, "rotate", { duration: 0.9, ease: "power3.out" });
      let lastX = 0;

      const move = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
        lastX = e.clientX;
      };
      window.addEventListener("pointermove", move);

      handlers.current = {
        enter: contextSafe!((i: number) => {
          gsap.to(el, { scale: 1, autoAlpha: 1, duration: 0.6, ease: "expo.out", overwrite: "auto" });
          gsap.to(stack.current, { yPercent: -100 * i, duration: 0.8, ease: "expo.inOut", overwrite: true });
        }),
        leave: contextSafe!(() => {
          gsap.to(el, { scale: 0, autoAlpha: 0, duration: 0.5, ease: "expo.out", overwrite: "auto" });
        }),
      };

      return () => {
        window.removeEventListener("pointermove", move);
        handlers.current = null;
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" aria-labelledby="services-heading" className="px-5 pb-24 pt-32 md:px-8 lg:pt-44">
      <div className="mb-16 grid gap-8 md:mb-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="label mb-4 text-mute">(03) — Services</p>
          <h2 id="services-heading" className="svc-title display text-[clamp(3rem,9vw,8.5rem)]">
            What we <span className="serif text-lime">do</span>
          </h2>
        </div>
        <p className="max-w-[26rem] self-end text-lg leading-snug text-paper/70 lg:col-span-4">
          Four disciplines, one team. Most clients start with one and stay for all four, because a
          brand is only as strong as its weakest touchpoint.
        </p>
      </div>

      <ul onPointerLeave={() => handlers.current?.leave()}>
        {SERVICES.map((s, i) => (
          <li
            key={s.title}
            onPointerEnter={() => handlers.current?.enter(i)}
            className="svc-row group relative isolate"
          >
            <span className="svc-line block h-px origin-left bg-line" />
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-bottom scale-y-0 rounded-[14px] bg-lime transition-transform duration-700 ease-out-expo lg:group-hover:scale-y-100"
            />
            <div className="grid gap-6 py-8 transition-colors duration-500 lg:grid-cols-12 lg:items-center lg:px-5 lg:py-10 lg:group-hover:text-ink">
              <span className="svc-fade font-mono text-sm text-mute transition-colors lg:col-span-1 lg:group-hover:text-ink">
                0{i + 1}
              </span>
              <h3 className="overflow-hidden transition-transform duration-700 ease-out-expo lg:col-span-6 lg:group-hover:translate-x-4">
                <span className="svc-name display block text-[clamp(2.6rem,6.2vw,6.4rem)] leading-[0.95]">
                  {s.title}
                </span>
              </h3>
              <div className="svc-fade lg:col-span-5">
                <p className="text-lg font-semibold">{s.lead}</p>
                <p className="mt-2 max-w-[30rem] leading-relaxed text-paper/60 transition-colors lg:group-hover:text-ink/70">
                  {s.body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-full border border-paper/20 px-3 py-1 text-xs transition-colors lg:group-hover:border-ink/30"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
        <li aria-hidden>
          <span className="svc-line block h-px origin-left bg-line" />
        </li>
      </ul>

      {/* Cursor-following preview */}
      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[340px] w-[260px] overflow-hidden rounded-[14px] opacity-0 lg:block"
      >
        <div ref={stack} className="h-full">
          {SERVICES.map((s) => (
            <div key={s.title} className="relative h-full w-full">
              <Image src={s.img} alt="" fill sizes="260px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
