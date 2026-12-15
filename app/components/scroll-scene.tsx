"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollScene({ scene, children }: { scene: "planes" | "edge" | "stack"; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const stage = root.querySelector<HTMLElement>("[data-sequence-stage]")!;
      const items = Array.from(root.querySelectorAll<HTMLElement>("[data-sequence-item]"));
      root.dataset.animated = "true";
      const playhead = { step: 0 };
      const heading = root.querySelector<HTMLElement>(".edge-title, .service-stage > :is(h1,h2)");
      let width = 0;
      let height = 0;
      let panelHeight = 0;
      let compact = false;

      const measure = () => {
        width = stage.clientWidth;
        height = stage.clientHeight;
        panelHeight = items[0]?.offsetHeight ?? 0;
        compact = width < 700;
      };

      const paintPlanes = () => {
        const current = Math.round(playhead.step);
        stage.style.perspective = `${Math.max(640, width * (.78 + .06 * Math.sin(playhead.step)))}px`;
        if (heading) heading.style.translate = `0 ${-height * Math.min(.24, playhead.step * .45)}px`;
        items.forEach((plane, index) => {
          const offset = index - playhead.step;
          const angle = gsap.utils.clamp(-2.6, 2.6, offset * 1.06);
          const travel = Math.abs(offset);
          const side = Math.sin(angle);
          const x = -width * .035 + width * (compact ? .49 : .31) * side;
          const y = height * (compact ? .37 : .40) * offset;
          const z = (Math.cos(angle) - 1) * width * (compact ? .23 : .19);
          plane.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateY(${-angle * 54}deg) rotateZ(${side * 4 - 2}deg)`;
          plane.style.zIndex = String(30 - Math.round(travel * 8));
          plane.style.setProperty("--plane-shade", String(Math.min(.76, .29 + travel * .27)));
          plane.dataset.current = String(index === current);
        });
      };

      const paintStack = () => {
        const active = Math.round(playhead.step);
        items.forEach((panel, index) => {
          const offset = index - playhead.step;
          const outgoing = Math.max(0, -offset);
          const incoming = Math.max(0, offset);
          const y = height * .79 * incoming ** 2.12 - panelHeight * .39 * outgoing;
          const x = (index % 2 ? -1 : 1) * Math.min(width * .032, 55) * Math.min(1.65, Math.abs(offset) + .2);
          const scale = Math.max(.81, 1 - outgoing * .085);
          panel.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
          panel.style.zIndex = String(index + 1);
          panel.dataset.current = String(index === active);
        });
      };

      const paintEdge = () => {
        if (heading) heading.style.translate = `${width * (.097 - playhead.step * .25)}px 0`;
        items.forEach((photo, index) => {
          photo.style.translate = `0 ${height * (playhead.step - .4) * [-.26, -.63, -.4][index]}px`;
        });
      };

      const paint = scene === "planes" ? paintPlanes : scene === "stack" ? paintStack : paintEdge;
      measure();
      paint();
      const animation = gsap.to(playhead, {
        step: scene === "edge" ? 1 : items.length - 1,
        ease: "none",
        onUpdate: paint,
        scrollTrigger: {
          trigger: root,
          start: scene === "edge" ? "top 82%" : "top top",
          end: scene === "edge" ? "bottom 22%" : () => `+=${root.offsetHeight - stage.offsetHeight}`,
          scrub: true,
          onRefresh: () => { measure(); paint(); },
        },
      });

      const focusPlane = (event: FocusEvent) => {
        const target = (event.target as HTMLElement).closest<HTMLElement>("[data-sequence-item]");
        const trigger = animation.scrollTrigger;
        if (!target?.matches(":focus-visible") || !trigger) return;
        const progress = items.indexOf(target) / Math.max(1, items.length - 1);
        window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * progress, behavior: "instant" });
        ScrollTrigger.update();
      };
      if (scene === "planes") stage.addEventListener("focusin", focusPlane);
      return () => {
        stage.removeEventListener("focusin", focusPlane);
        animation.scrollTrigger?.kill();
        animation.kill();
        delete root.dataset.animated;
        stage.style.removeProperty("perspective");
        heading?.style.removeProperty("translate");
        for (const item of items) {
          item.style.removeProperty("transform");
          item.style.removeProperty("translate");
          item.style.removeProperty("z-index");
          item.style.removeProperty("--plane-shade");
          delete item.dataset.current;
        }
      };
    });
    return () => media.revert();
  }, [scene]);

  return <div className={`scroll-scene scroll-scene--${scene}`} ref={ref}>{children}</div>;
}
