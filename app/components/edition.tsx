import Image from "next/image";
import { Action } from "./controls";
import { projects } from "../projects";

export function AboutSpread({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return <section className="studio-editorial" aria-labelledby="studio-title">
    <div className="frame studio-editorial-copy">
      <Heading id="studio-title">The studio</Heading>
      <p>We design and build websites for projects that need a clear point of view. We work from the first prototype through launch, bringing visual direction, motion and frontend engineering together.</p>
      {!standalone && <Action href="/studio">About the studio</Action>}
    </div>
    <Image src="/studio/optical-bench.webp" width={1600} height={900} alt="" sizes="(max-width: 700px) 95vw, 62vw" />
  </section>;
}

const stages = [
  ["Discovery", "Identify what visitors should be able to do and what content they need."],
  ["Design", "Set the visual rhythm and prototype the interactions that affect the experience."],
  ["Development", "Build with real content and connect the tools the site needs."],
  ["Refinement", "Test the motion, layout, and accessibility on different devices."],
  ["Launch", "Verify live routes, metadata, and forms before handover."],
] as const;

export function ProcessNarrative({ standalone = false }: { standalone?: boolean }) {
  const illustration = projects.find(({ slug }) => slug === "auroville")!;
  return <section className="process-narrative master-light" aria-labelledby={standalone ? "studio-process" : "home-process"}>
    <div className="frame">
      <h2 id={standalone ? "studio-process" : "home-process"}>Process</h2>
      <figure>
        <Image src={illustration.interiorImage} width={1440} height={900} alt="Hand-drawn architectural study in the Auroville site" sizes="(max-width: 700px) 92vw, 56vw" />
        <figcaption>Auroville</figcaption>
      </figure>
      <ol>{stages.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </div>
  </section>;
}
