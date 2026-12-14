import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "../components/controls";
import { CaptionTitle } from "../components/edition";
import { Footer } from "../components/footer";
import { Shot } from "../components/shot";
import { projects } from "../projects";

export const metadata: Metadata = { title: "Work", description: "Explore ten websites from the JerryCodes portfolio.", alternates: { canonical: "/work" } };

export default function Work() {
  return <>
    <main id="main" tabIndex={-1} className="edition-archive edition-paper">
      <div className="frame">
        <header className="edition-archive-head"><h1 className="edition-display">Work</h1><p>{projects.length} projects</p></header>
        <ol className="edition-archive-list">
          {projects.map((project) => <li key={project.slug}>
            <Link className="project-link edition-archive-link" href={`/work/${project.slug}`}>
              <div><h2><CaptionTitle project={project} /></h2><p>{project.category}</p></div>
              <figure><Shot project={project} sizes="(max-width: 660px) 28vw, 21vw" decorative /></figure>
              <span className="action-ring"><Arrow /></span>
            </Link>
          </li>)}
        </ol>
      </div>
    </main>
    <Footer />
  </>;
}
