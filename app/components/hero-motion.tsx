"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { planes } from "./hero-parallax";

function dust(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return { draw: () => {}, stop: () => {} };
  const motes = Array.from({ length: 178 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.pow(Math.random(), 0.58);
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      radius: 0.42 + Math.random() ** 1.5 * 1.3,
      opacity: (1 - distance * 0.84) * (0.24 + Math.random() * 0.4),
      speed: 0.16 + Math.random() * 0.27,
      phase: angle,
    };
  });
  let width = 0;
  let height = 0;
  let last = 0;
  const draw = (time: number, force = false) => {
    if (!force && time - last < 0.031) return;
    last = time;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#bdbdbd";
    for (const mote of motes) {
      const x = width * (0.5 + mote.x * 0.48) + Math.sin(time * mote.speed * 1.35 + mote.phase) * 10;
      const y = height * (0.48 + mote.y * 0.45) + Math.cos(time * mote.speed * 1.15 + mote.phase) * 12;
      context.globalAlpha = mote.opacity * (0.76 + 0.24 * Math.sin(time * .45 + mote.phase));
      context.beginPath();
      context.arc(x, y, mote.radius, 0, Math.PI * 2);
      context.fill();
    }
  };
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio, 1.5);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(last, true);
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  return {
    draw,
    stop() {
      observer.disconnect();
      context.clearRect(0, 0, width, height);
    },
  };
}

export function HeroMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    const media = gsap.matchMedia(scene);
    media.add({
      animation: "(prefers-reduced-motion: no-preference)",
      pointer: "(pointer: fine) and (hover: hover)",
      reduced: "(prefers-reduced-motion: reduce)",
    }, ({ conditions }) => {
      const canvas = scene.querySelector<HTMLCanvasElement>("canvas");
      const field = canvas && dust(canvas);
      if (!conditions?.animation) return () => field?.stop();
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", scene).map((panel, index) => ({
        depth: gsap.utils.mapRange(-112, 89, .8, 1.2, planes[index].depth),
        pointer: panel.querySelector<HTMLElement>(".spatial-pointer")!,
        image: panel.querySelector<HTMLImageElement>(".spatial-image img")!,
      }));
      let time = 0;
      let visible = false;
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let intentX = 0;
      let intentY = 0;
      let glassX = 0;
      let glassY = 0;
      let framesMoved = false;
      const settleValue = (value: number, target: number, gain: number) =>
        Math.abs(target - value) < .001 ? target : value + (target - value) * gain;
      const tick = (_time: number, elapsed: number) => {
        const dt = Math.min(0.05, elapsed / 1000);
        time += dt;
        if (conditions.pointer && (framesMoved || targetX || targetY)) {
          const inputGain = 1 - Math.exp(-23 * dt);
          const bodyGain = 1 - Math.exp(-12 * dt);
          const glassGain = 1 - Math.exp(-17 * dt);
          intentX = settleValue(intentX, targetX, inputGain);
          intentY = settleValue(intentY, targetY, inputGain);
          currentX = settleValue(currentX, intentX, bodyGain);
          currentY = settleValue(currentY, intentY, bodyGain);
          glassX = settleValue(glassX, (intentX - currentX) * 5 + currentX * .45, glassGain);
          glassY = settleValue(glassY, (intentY - currentY) * 5 + currentY * .45, glassGain);
          const moving = targetX !== currentX || targetY !== currentY
            || Math.abs(glassX - currentX * .45) > .001 || Math.abs(glassY - currentY * .45) > .001;
          if (moving || framesMoved) for (const { pointer, image, depth } of panels) {
            pointer.style.transform = currentX || currentY
              ? `translate3d(${(currentX * 31 * depth).toFixed(3)}px,${(currentY * 22 * depth).toFixed(3)}px,0)`
              : "";
            const drift = Math.min(1, Math.hypot(glassX, glassY));
            image.style.transform = drift ? `translate3d(${(-glassX * 2.6).toFixed(2)}%,${(-glassY * 2.35).toFixed(2)}%,0) scale(${(1 + drift * .059).toFixed(4)})` : "";
          }
          framesMoved = moving;
        }
        field?.draw(time);
      };

      const settle = () => { targetX = 0; targetY = 0; };
      let pointerY: number | undefined;
      const checkBoundary = () => {
        const rect = scene.getBoundingClientRect();
        if (pointerY !== undefined && (pointerY < rect.top || pointerY > rect.bottom)) settle();
      };
      const move = (event: PointerEvent) => {
        if (!visible || event.pointerType !== "mouse") return;
        const rect = scene.getBoundingClientRect();
        pointerY = event.clientY;
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) return settle();
        targetX = gsap.utils.clamp(-1, 1, (event.clientX - rect.left) / rect.width * 2 - 1);
        targetY = gsap.utils.clamp(-1, 1, (event.clientY - rect.top) / rect.height * 2 - 1);
      };
      const leave = (event: PointerEvent) => { if (!event.relatedTarget) settle(); };
      if (conditions.pointer) {
        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("pointerout", leave);
        window.addEventListener("blur", settle);
        window.addEventListener("scroll", checkBoundary, { passive: true });
      }
      const active = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) gsap.ticker.add(tick);
        else {
          gsap.ticker.remove(tick);
          settle();
        }
      });
      active.observe(scene);
      return () => {
        active.disconnect();
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerout", leave);
        window.removeEventListener("blur", settle);
        window.removeEventListener("scroll", checkBoundary);
        gsap.ticker.remove(tick);
        field?.stop();
        for (const { pointer, image } of panels) {
          pointer.style.removeProperty("transform");
          image.style.removeProperty("transform");
        }
      };
    });
    return () => media.revert();
  }, []);

  return <section ref={ref} className="spatial-hero" aria-labelledby="home-title">{children}</section>;
}
