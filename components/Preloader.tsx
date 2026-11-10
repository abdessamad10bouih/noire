"use client";

import { useRef } from "react";
import { gsap, useGSAP, LOADED_EVENT, prefersReducedMotion } from "@/lib/gsap";

const LETTERS = ["N", "O", "I", "R", "É"];

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      window.scrollTo(0, 0);

      const finish = () => {
        (window as Window & { __noireLoaded?: boolean }).__noireLoaded = true;
        document.documentElement.classList.remove("is-loading");
        window.dispatchEvent(new Event(LOADED_EVENT));
      };

      if (prefersReducedMotion()) {
        gsap.set(root.current, { autoAlpha: 0 });
        finish();
        return;
      }

      const counter = { v: 0 };
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.from(".pl-letter", { yPercent: 110, duration: 1.1, stagger: 0.06 }, 0.1)
        .from(".pl-meta", { autoAlpha: 0, y: 10, duration: 0.8, stagger: 0.08 }, 0.3)
        .to(
          counter,
          {
            v: 100,
            duration: 1.7,
            ease: "power3.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0.15,
        )
        .to(".pl-bar", { scaleX: 1, duration: 1.7, ease: "power3.inOut" }, 0.15)
        .to(".pl-letter", { yPercent: -110, duration: 0.7, stagger: 0.035, ease: "expo.in" }, ">-0.05")
        .to(".pl-meta, .pl-count", { autoAlpha: 0, duration: 0.3 }, "<")
        .add(finish, ">-0.15")
        .to(
          root.current,
          { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" },
          "<",
        )
        .set(root.current, { display: "none" });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      id="preloader"
      aria-hidden
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-5 text-paper md:p-8"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <noscript>
        <style>{`html.is-loading{overflow:auto!important}#preloader{display:none!important}`}</style>
      </noscript>
      <div className="flex justify-between">
        <span className="pl-meta label text-mute">Independent creative agency</span>
        <span className="pl-meta label text-mute">Paris — Europe</span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="display flex text-[22vw] leading-[0.8] md:text-[17vw]">
          {LETTERS.map((l, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.04em]">
              <span className="pl-letter inline-block">{l}</span>
            </span>
          ))}
        </div>
        <div className="pl-count mb-[1.2vw] text-right">
          <span ref={count} className="font-mono text-4xl tabular-nums text-lime md:text-6xl">
            000
          </span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-line">
        <div className="pl-bar h-full origin-left scale-x-0 bg-lime" />
      </div>
    </div>
  );
}
