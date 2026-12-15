"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "./controls";
import type { Project } from "../projects";

const mobileWidth = "(max-width: 740px)";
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
  const reel = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = reel.current;
    if (!list) return;
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(list);

    motion.add(`${mobileWidth} and (prefers-reduced-motion: no-preference)`, () => {
      for (const item of list.querySelectorAll(".selected-mobile-entry")) {
        const media = item.querySelector(".selected-mobile-media");
        const image = media?.querySelector("img");
        const title = item.querySelector("h3 span");
        if (!media || !image || !title) continue;

        const reveal = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: media, start: "top 98%", end: "top 67%", scrub: true },
        });
        reveal.fromTo(media, { clipPath: "inset(14% 0 0)" }, { clipPath: "inset(0% 0 0)" }, 0);
        reveal.fromTo(image, { scale: 1.04, yPercent: -1.2 }, { scale: 1, yPercent: 0 }, 0);
        gsap.fromTo(title, { yPercent: 34 }, {
          yPercent: 0, ease: "none",
          scrollTrigger: { trigger: title.parentElement, start: "top 100%", end: "top 89%", scrub: true },
        });
      }
    });

    return () => motion.revert();
  }, []);

  return <ol className="selected-mobile" ref={reel}>
    {projects.map((project) => {
      const [title] = project.name.split(" — ");
      const fallback = project.slug === "auro-perfect-vision";
      return <li className="selected-mobile-entry" key={project.slug}>
        <div className="selected-mobile-media">
          <Image src={capturePath(project, "mobile")} alt="" unoptimized loading="lazy" decoding="async"
            width={fallback ? 780 : 860} height={fallback ? 1688 : 1640} />
        </div>
        <div className="selected-mobile-caption">
          <h3><span>{title}</span></h3>
          <Link href={`/work/${project.slug}`} className="selected-action"
            aria-label={`View ${project.name}`}><span>View</span><Arrow direction="right" /></Link>
        </div>
      </li>;
    })}
  </ol>;
}

export function SelectedWorks({ projects }: { projects: Project[] }) {
  const [selection, setSelection] = useState<{ active: number; previous?: number }>({ active: 0 });
  const pending = useRef(0);
  const request = useRef(0);
  const { active, previous } = selection;
  const project = projects[active];

  useEffect(() => () => { request.current += 1; }, []);

  useEffect(() => {
    if (window.matchMedia(mobileWidth).matches) return;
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
