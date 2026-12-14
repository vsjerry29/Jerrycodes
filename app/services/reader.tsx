"use client";

import Link from "next/link";
import { useState } from "react";
import { Action, Arrow } from "../components/controls";
import { Shot } from "../components/shot";
import type { Project } from "../projects";

type Entry = { title: string; description: string; slug: string; example: Project };

export function ServiceReader({ entries, standalone }: { entries: Entry[]; standalone: boolean }) {
  const [active, setActive] = useState(0);
  const Heading = standalone ? "h2" : "h3";
  return <>
  <div className="edition-service-reader">
    <ol className="edition-service-list">
      {entries.map((entry, index) => (
        <li key={entry.slug}>
          <Link href={`/services/${entry.slug}`} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} data-previewed={active === index}>
            <Heading>{entry.title}</Heading><p>{entry.description}</p><Arrow />
          </Link>
        </li>
      ))}
    </ol>
    <div className="edition-service-stage" aria-hidden="true">
      {entries.map(({ slug, example }, index) => <figure className="edition-service-preview" data-visible={active === index} key={slug}>
        <div><Shot project={example} sizes="(max-width: 760px) 93vw, 33vw" decorative /></div>
        <figcaption>{example.name}</figcaption>
      </figure>)}
    </div>
  </div>
  <div className="edition-service-disclosures">
    {entries.map((entry) => (
      <details key={entry.slug} name="service-preview">
        <summary><Heading>{entry.title}</Heading><Arrow direction="down" /></summary>
        <p>{entry.description}</p>
        <Shot project={entry.example} sizes="93vw" decorative />
        <Action href={`/services/${entry.slug}`} direction="right">Explore {entry.title.toLowerCase()}</Action>
      </details>
    ))}
  </div>
  </>;
}
