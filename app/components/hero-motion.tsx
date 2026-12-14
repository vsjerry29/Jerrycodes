"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { planes, pointerPlane, stepSpring } from "./hero-parallax";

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
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio, 1.5);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  let last = 0;
  return {
    draw(time: number) {
      if (time - last < 0.031) return;
      last = time;
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#bdbdbd";
      for (const mote of motes) {
        const x = width * (0.5 + mote.x * 0.48) + Math.sin(time * mote.speed + mote.phase) * 7;
        const y = height * (0.48 + mote.y * 0.45) + Math.cos(time * mote.speed * 0.83 + mote.phase) * 9;
        context.globalAlpha = mote.opacity * (0.76 + 0.24 * Math.sin(time * .45 + mote.phase));
        context.beginPath();
        context.arc(x, y, mote.radius, 0, Math.PI * 2);
        context.fill();
      }
    },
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
      compact: "(max-width: 680px)",
    }, ({ conditions }) => {
      if (!conditions?.animation) return;
      const amount = conditions.compact ? 0.42 : 1;
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", scene).map((panel, index) => ({
        panel,
        plane: planes[index],
        pointer: panel.querySelector<HTMLElement>(".spatial-pointer")!,
        x: { position: 0, velocity: 0 },
        y: { position: 0, velocity: 0 },
        anchorX: 0,
        anchorY: 0,
      }));
      let time = 0;
      let visible = false;
      let targetX = 0;
      let targetY = 0;
      const canvas = scene.querySelector<HTMLCanvasElement>("canvas");
      const field = canvas && dust(canvas);
      const measure = () => {
        for (const item of panels) {
          item.anchorX = (item.panel.offsetLeft + item.panel.offsetWidth / 2) / scene.clientWidth * 2 - 1;
          item.anchorY = (item.panel.offsetTop + item.panel.offsetHeight / 2) / scene.clientHeight * 2 - 1;
        }
      };
      measure();
      const resize = new ResizeObserver(measure);
      resize.observe(scene);

      const tick = (_time: number, elapsed: number) => {
        const dt = Math.min(0.05, elapsed / 1000);
        time += dt;
        for (const { pointer, plane, x, y, anchorX, anchorY } of panels) {
          if (!conditions.pointer) continue;
          if (x.position === targetX && y.position === targetY && !x.velocity && !y.velocity) continue;
          const frequency = 8.6 + (plane.depth + 112) * 0.017;
          const nx = stepSpring(x, targetX, dt, frequency, 0.87);
          const ny = stepSpring(y, targetY, dt, frequency * 0.94, 0.89);
          pointer.style.transform = pointerPlane(plane, nx, ny, anchorX, anchorY, amount);
        }
        field?.draw(time);
      };

      const move = (event: PointerEvent) => {
        if (!visible || event.pointerType !== "mouse") return;
        targetX = gsap.utils.clamp(-1, 1, event.clientX / innerWidth * 2 - 1);
        targetY = gsap.utils.clamp(-1, 1, event.clientY / innerHeight * 2 - 1);
      };
      const settle = () => { targetX = 0; targetY = 0; };
      const leave = (event: PointerEvent) => { if (!event.relatedTarget) settle(); };
      if (conditions.pointer) {
        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("pointerout", leave);
        window.addEventListener("blur", settle);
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
        resize.disconnect();
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerout", leave);
        window.removeEventListener("blur", settle);
        gsap.ticker.remove(tick);
        field?.stop();
        for (const { pointer } of panels) {
          pointer.style.removeProperty("transform");
        }
      };
    });
    return () => media.revert();
  }, []);

  return <section ref={ref} className="spatial-hero" aria-labelledby="home-title">{children}</section>;
}
