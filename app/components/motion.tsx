"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function Motion({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const previous = useRef(pathname);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const lenis = new Lenis({ lerp: 0.12 });
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => motion.revert();
  }, []);

  useEffect(() => {
    const current = page.current;
    if (!current) return;

    const changedRoute = previous.current !== pathname;
    previous.current = pathname;
    const motion = gsap.matchMedia(current);

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const title = current.querySelector("h1.edition-display");
      if (changedRoute && title) {
        gsap.fromTo(title, { clipPath: "inset(16% 0 0)", y: 10 }, {
          clipPath: "inset(0% 0 0)", y: 0, duration: 0.38, ease: "power2.out", clearProps: "clipPath,transform",
        });
      }
      current.querySelectorAll("[data-edition-image]").forEach((image) => {
        gsap.fromTo(image, { clipPath: "inset(0 8% 0 0)" }, {
          clipPath: "inset(0 0% 0 0)", ease: "none",
          scrollTrigger: { trigger: image, start: "top bottom", end: "top 72%", scrub: true },
        });
      });
      const workTitle = current.querySelector("[data-edition-type]");
      if (workTitle) gsap.from(workTitle, {
        x: 25, ease: "none",
        scrollTrigger: { trigger: workTitle, start: "top bottom", end: "top 64%", scrub: true },
      });
    });

    return () => motion.revert();
  }, [pathname]);

  return <div ref={page}>{children}</div>;
}
