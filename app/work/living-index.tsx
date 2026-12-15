"use client";

import { useState } from "react";
import Link from "next/link";
import { Shot } from "../components/shot";
import { Action } from "../components/controls";
import type { Project } from "../projects";

export function LivingIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const selected = projects[active];
  return <div className="living-index">
    <ol className="living-project-list">
      {projects.map((project, index) => <li key={project.slug}>
        <Link href={`/work/${project.slug}`} className="project-link" data-current={active === index}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }} onFocus={() => setActive(index)}>
          <span className="link-label">{project.name.split(" — ")[0]}</span>
        </Link>
      </li>)}
    </ol>
    <div className="living-stage">
      <div className="living-chooser">
        <label htmlFor="archive-preview">Preview a project</label>
        <select id="archive-preview" value={active} onChange={(event) => setActive(Number(event.target.value))}>
          {projects.map((project, index) => <option key={project.slug} value={index}>{project.name.split(" — ")[0]}</option>)}
        </select>
      </div>
      <figure key={selected.slug}>
        <Shot project={selected} sizes="(max-width: 740px) 92vw, 44vw" eager />
        <figcaption>{selected.name}</figcaption>
      </figure>
      <p>{selected.category}</p>
      <Action href={`/work/${selected.slug}`}>View project<span className="screen-reader"> {selected.name}</span></Action>
    </div>
  </div>;
}
