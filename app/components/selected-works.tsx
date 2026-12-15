"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "./controls";
import type { Project } from "../projects";

const reelWidth = "(max-width: 1024px)";
const desktopCaptures = new Map<string, Promise<void>>();

function capturePath(project: Project, mode: "desktop" | "mobile") {
  return `/work/selected/${project.slug}-${mode}.webp`;
}

function decodeCapture(src: string) {
  const existing = desktopCaptures.get(src);
  if (existing) return existing;

  const decode = new Promise<void>((resolve, reject) => {
    const image = new window.Image();
    image.src = src;
    void image.decode().then(resolve, reject);
  }).catch((error: unknown) => {
    desktopCaptures.delete(src);
    throw error;
  });
  desktopCaptures.set(src, decode);
  return decode;
}

function ProjectReel({ projects }: { projects: Project[] }) {
  const reel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const ruler = useRef<HTMLSpanElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const name = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const track = reel.current;
    const sticky = stage.current;
    const progressLine = ruler.current;
    const statusCount = count.current;
    const statusName = name.current;
    if (!track || !sticky || !progressLine || !statusCount || !statusName) return;
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(track);

    motion.add(`${reelWidth} and (prefers-reduced-motion: no-preference)`, () => {
      const layers = gsap.utils.toArray<HTMLElement>(".selected-mobile-media", track);
      const captions = gsap.utils.toArray<HTMLElement>(".selected-mobile-caption", track);
      const titles = captions.map((caption) => caption.querySelector<HTMLSpanElement>("h3 span")!);
      const frames = layers.map((layer) => layer.querySelector("picture")!);
      const images = frames.map((frame) => frame.querySelector("img")!);
      const legCount = layers.length - 1;
      if (legCount < 1) return;

      const clock = { position: 0 };
      let visible: number[] = [];
      let active = -1;
      track.dataset.animated = "";
      track.style.setProperty("--reel-legs", String(legCount));

      function draw() {
        const boundary = Math.round(clock.position);
        const position = Math.abs(boundary - clock.position) < .005 ? boundary : clock.position;
        const outgoing = Math.floor(position);
        const incoming = Math.min(outgoing + 1, legCount);
        const step = position - outgoing;
        const layered = step > 0 && incoming !== outgoing;
        const shown = layered ? [outgoing, incoming] : [outgoing];

        for (const index of visible) {
          if (!shown.includes(index)) delete layers[index].dataset.layer;
        }
        visible = shown;
        const back = layers[outgoing];
        back.dataset.layer = "back";
        const depth = layered ? Math.sin(step * Math.PI / 2) : 0;
        frames[outgoing].style.transform = `translate3d(0, ${-30 * depth}px, 0) scale(${1 - .07 * depth})`;
        frames[outgoing].style.opacity = String(1 - .40 * depth);
        frames[outgoing].style.filter = depth ? `blur(${4.25 * depth}px)` : "";

        if (layered) {
          const front = layers[incoming];
          const travel = step * step * (3 - 2 * step);
          front.dataset.layer = "front";
          frames[incoming].style.transform = `translate3d(0, ${102 * (1 - travel)}%, 0) scale(${.96 + .04 * travel})`;
          frames[incoming].style.opacity = "1";
          frames[incoming].style.filter = "";
        }

        const handoff = .56;
        const current = step < handoff ? outgoing : incoming;
        if (current !== active) {
          if (active >= 0) {
            captions[active].inert = true;
            delete captions[active].dataset.active;
          }
          active = current;
          captions[active].inert = false;
          captions[active].dataset.active = "";
          statusCount!.textContent = String(active + 1).padStart(2, "0");
          statusName!.textContent = titles[active].textContent;
          for (const image of images.slice(Math.max(0, active - 1), active + 3)) image.loading = "eager";
        }

        const mask = Math.max(0, 1 - Math.abs(step - handoff) / .12);
        titles[active].style.transform = `translateY(${mask * (step < handoff ? -26 : 26)}%)`;
        progressLine!.style.transform = `scaleX(${clock.position / legCount})`;
      }

      const warm = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        for (const image of images) image.loading = "eager";
        warm.disconnect();
      }, {
        rootMargin: "180px 0px",
      });
      warm.observe(track);
      draw();
      gsap.to(clock, {
        position: legCount,
        ease: "none",
        onUpdate: draw,
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: () => `+=${track.offsetHeight - sticky.offsetHeight}`,
          scrub: .45,
        },
      });

      return () => {
        warm.disconnect();
        delete track.dataset.animated;
        track.style.removeProperty("--reel-legs");
        for (const [index, layer] of layers.entries()) {
          delete layer.dataset.layer;
          frames[index].removeAttribute("style");
          captions[index].inert = false;
          delete captions[index].dataset.active;
          titles[index].style.removeProperty("transform");
        }
        progressLine.style.removeProperty("transform");
      };
    });

    return () => motion.revert();
  }, []);

  return <div className="selected-reel" ref={reel}>
    <div className="selected-reel-stage" ref={stage}>
      <div className="selected-reel-status" aria-hidden="true">
        <p><span ref={count}>01</span> / {String(projects.length).padStart(2, "0")} — <span ref={name}>{projects[0]?.name.split(" — ")[0]}</span></p>
        <div className="selected-reel-rule"><span ref={ruler} /></div>
      </div>
      <ol className="selected-mobile" role="list">
        {projects.map((project) => {
          const [title] = project.name.split(" — ");
          const portraitOnly = project.slug === "auro-perfect-vision";
          return <li className="selected-mobile-entry" key={project.slug}>
            <div className="selected-mobile-media">
              <picture className={portraitOnly ? "selected-portrait-capture" : undefined}>
                {!portraitOnly && <source media="(min-width: 650px)" srcSet={`/work/selected/${project.slug}-tablet.webp`}
                  width={1100} height={1261} />}
                <Image src={capturePath(project, "mobile")} alt="" unoptimized loading="lazy" decoding="async"
                  width={portraitOnly ? 780 : 860} height={portraitOnly ? 1688 : 1640} />
              </picture>
            </div>
            <div className="selected-mobile-caption">
              <h3><span>{title}</span></h3>
              <Link href={`/work/${project.slug}`} className="selected-action"
                aria-label={`View project: ${project.name}`}><span>View project</span><Arrow direction="right" /></Link>
            </div>
          </li>;
        })}
      </ol>
    </div>
  </div>;
}

export function SelectedWorks({ projects }: { projects: Project[] }) {
  const [selection, setSelection] = useState<{ active: number; previous?: number }>({ active: 0 });
  const pending = useRef(0);
  const request = useRef(0);
  const { active, previous } = selection;
  const project = projects[active];

  useEffect(() => () => { request.current += 1; }, []);

  useEffect(() => {
    if (window.matchMedia(reelWidth).matches) return;
    const timer = window.setTimeout(() => {
      const neighbors = [projects[active - 1], projects[active + 1]];
      for (const item of neighbors) if (item) void decodeCapture(capturePath(item, "desktop")).catch(() => {});
    }, 250);
    return () => window.clearTimeout(timer);
  }, [active, projects]);

  useEffect(() => {
    if (previous === undefined) return;
    const timer = window.setTimeout(() => {
      setSelection((shown) => shown.active === active ? { active } : shown);
    }, 600);
    return () => window.clearTimeout(timer);
  }, [active, previous]);

  function select(index: number) {
    if (index === pending.current) return;
    pending.current = index;
    const sequence = ++request.current;
    if (index === active) return;

    void decodeCapture(capturePath(projects[index], "desktop")).then(() => {
      if (sequence !== request.current) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setSelection((shown) => ({ active: index, previous: reduce ? undefined : shown.active }));
    }).catch(() => {
      if (sequence === request.current) pending.current = active;
    });
  }

  return <section className="exhibition selected-works" id="selected" aria-labelledby="selected-title">
    <div className="selected-inner">
      <header className="selected-heading">
        <h2 id="selected-title">Selected work</h2>
        <Link href="/work" className="selected-action"><span>All work</span><Arrow direction="right" /></Link>
      </header>

      <div className="selected-layout">
        <ul className="selected-index" aria-label="Project previews">
          {projects.map((item, index) => <li key={item.slug}>
            <button type="button" aria-pressed={active === index} aria-controls="selected-preview"
              onPointerMove={(event) => { if (event.pointerType === "mouse") select(index); }}
              onClick={() => select(index)}>
              <span>{item.name.split(" — ")[0]}</span>
            </button>
          </li>)}
        </ul>

        <div className="selected-stage" id="selected-preview">
          <Link href={`/work/${project.slug}`} aria-label={`View ${project.name} case study`} className="selected-preview"
            data-project={project.slug} data-transition={previous !== undefined}>
            {previous !== undefined && <Image className="selected-outgoing"
              src={capturePath(projects[previous], "desktop")} alt="" width={1600} height={900} unoptimized />}
            <Image key={project.slug} className="selected-incoming"
              src={capturePath(project, "desktop")} alt="" width={1600} height={900} unoptimized loading="lazy" />
          </Link>
          <div className="selected-caption">
            <p><strong>{project.name}</strong><span>{project.category}</span></p>
            <Link href={`/work/${project.slug}`} className="selected-action" aria-label={`View project: ${project.name}`}>
              <span>View project</span><Arrow direction="right" />
            </Link>
          </div>
        </div>
      </div>

      <ProjectReel projects={projects} />
    </div>
  </section>;
}
