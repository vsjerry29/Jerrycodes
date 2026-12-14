import { projects } from "../projects";
import { services } from "./data";
import { ServiceReader } from "./reader";

export function ServicesIndex({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const entries = services.map(({ title, description, slug, project }) => ({
    title, description, slug, example: projects.find((item) => item.slug === project)!,
  }));

  return <section className={`edition-services${standalone ? " edition-services--page" : ""}`} id="services" aria-labelledby="capability-title">
    <div className="frame">
      <Heading className="edition-display" id="capability-title">Services</Heading>
      <ServiceReader entries={entries} standalone={standalone} />
    </div>
  </section>;
}
