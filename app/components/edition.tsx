import Image from "next/image";
import Link from "next/link";
import { Action, Arrow } from "./controls";
import { Shot } from "./shot";
import { featured, type Project } from "../projects";

export function CaptionTitle({ project }: { project: Project }) {
  const [title, subtitle] = project.name.split(" — ");
  return <>{title}{subtitle && <span className="edition-subtitle"><span className="edition-title-dash"> — </span>{subtitle}</span>}</>;
}

export function WorkExhibition() {
  return <section className="edition-work" id="selected" aria-labelledby="selected-title">
    <div className="frame edition-work-head">
      <h2 id="selected-title" className="edition-display"><span data-edition-type>Selected</span><span>work</span></h2>
      <Action href="/work" direction="right">View the archive</Action>
    </div>
    <div className="edition-exhibits">
      {featured.map((project, index) => (
        <article key={project.slug} className={`edition-exhibit edition-exhibit--${project.slug}`}>
          <Link className="edition-exhibit-link" href={`/work/${project.slug}`}>
            <div className="edition-exhibit-media">
              <div data-edition-image>
                <Shot project={project} sizes={index === 0 ? "100vw" : "(max-width: 700px) 92vw, 77vw"} decorative />
              </div>
            </div>
            <div className="edition-exhibit-caption">
              <div><h3><CaptionTitle project={project} /></h3><p>{project.category}</p></div>
              <span className="action-ring"><Arrow /></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  </section>;
}

export function AboutSpread({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return <section className="edition-studio" aria-labelledby="studio-title">
    <div className="frame edition-studio-inner">
      <Heading className="edition-display" id="studio-title"><span>The</span> <span>studio.</span></Heading>
      <div className="edition-studio-image">
        <Image src="/studio/optical-bench.webp" width={1440} height={900} alt="" sizes="(max-width: 700px) 94vw, 66vw" />
      </div>
      <div className="edition-studio-copy">
        <p>I’m Suriya. I design and build interactive websites, from the first visual prototype through launch.</p>
        {standalone
          ? <p>I build with real content early so typography, motion, and performance decisions hold up on actual devices. The final experience is tested with keyboard navigation and reduced motion.</p>
          : <Action href="/studio" direction="right">About JerryCodes</Action>}
      </div>
    </div>
  </section>;
}
