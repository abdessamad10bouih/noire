"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, onSiteLoaded } from "@/lib/gsap";
import { useLenis } from "./SmoothScroll";
import { Arrow, ParisTime, Roll } from "./ui";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useGSAP((_, contextSafe) => {
    gsap.set(bar.current, { yPercent: -160 });
    const show = (visible: boolean) =>
      gsap.to(bar.current, { yPercent: visible ? 0 : -160, duration: 0.8, ease: "expo.out", overwrite: true });

    const off = onSiteLoaded(
      contextSafe!(() => {
        gsap.to(bar.current, { yPercent: 0, duration: 1.2, delay: 0.5 });

        // Tuck the bar away when scrolling down, bring it back on the way up.
        let dir = -1;
        ScrollTrigger.create({
          start: 240,
          end: "max",
          onUpdate: (self) => {
            if (self.direction === dir) return;
            dir = self.direction;
            show(dir === -1);
          },
          onLeaveBack: () => {
            dir = -1;
            show(true);
          },
        });
      }),
    );

    menuTl.current = gsap
      .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
      .set(menu.current, { display: "flex" })
      .fromTo(menu.current, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9 })
      .from(".menu-link", { yPercent: 110, duration: 0.9, stagger: 0.06, ease: "expo.out" }, "-=0.4")
      .from(".menu-meta", { autoAlpha: 0, y: 12, duration: 0.6, ease: "expo.out" }, "-=0.6");

    return off;
  });

  const toggle = (next = !open) => {
    setOpen(next);
    if (next) {
      lenis?.current?.stop();
      menuTl.current?.timeScale(1).play();
    } else {
      lenis?.current?.start();
      menuTl.current?.timeScale(1.6).reverse();
    }
  };

  return (
    <>
      <header
        ref={bar}
        className={`fixed inset-x-[var(--gap)] top-[var(--gap)] z-50 flex h-14 items-center justify-between rounded-[14px] pl-5 pr-2 backdrop-blur-xl transition-colors duration-500 ${open ? "bg-ink" : "bg-card/80"}`}
      >
        <a href="#top" className="text-[19px] font-extrabold tracking-[-0.06em]" aria-label="NOIRÉ, back to top">
          NOIRÉ<span className="text-lime">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l, i) => (
            <a key={l.href} href={l.href} className="group flex items-baseline gap-1.5 text-sm">
              <span className="font-mono text-[10px] text-mute">0{i + 1}</span>
              <Roll>{l.label}</Roll>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="label hidden text-mute lg:inline">
            Paris <ParisTime />
          </span>
          <a
            href="#contact"
            className="group hidden h-10 items-center gap-2 rounded-[10px] bg-lime px-4 text-sm font-semibold text-ink transition-transform duration-300 active:scale-[0.97] md:inline-flex"
          >
            <Roll>Start a project</Roll>
            <Arrow className="transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
          </a>
          <button
            type="button"
            onClick={() => toggle()}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-10 items-center gap-2 rounded-[10px] bg-paper px-4 text-sm font-semibold text-ink md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div
        ref={menu}
        id="mobile-menu"
        className="fixed inset-0 z-40 hidden flex-col justify-between bg-lime px-5 pb-8 pt-24 text-ink md:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {LINKS.map((l, i) => (
            <span key={l.href} className="overflow-hidden">
              <a
                href={l.href}
                onClick={() => toggle(false)}
                className="menu-link display flex items-baseline gap-3 py-1 text-[17vw]"
              >
                <span className="font-mono text-xs font-normal tracking-normal">0{i + 1}</span>
                {l.label}
              </a>
            </span>
          ))}
        </nav>
        <div className="menu-meta flex items-end justify-between">
          <a href="mailto:hello@noire.studio" className="text-lg font-semibold">
            hello@noire.studio
          </a>
          <span className="label">
            Paris <ParisTime />
          </span>
        </div>
      </div>
    </>
  );
}
