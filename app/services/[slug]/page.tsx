import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Action } from "../../components/controls";
import { Footer } from "../../components/footer";
import { Shot } from "../../components/shot";
import { projects } from "../../projects";
import { services } from "../data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "digital-platforms") permanentRedirect("/services/custom-web-applications");
  const service = services.find((item) => item.slug === slug);
  if (!service) return notFound();
  return { title: service.title, description: service.description, alternates: { canonical: `/services/${slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  if (slug === "digital-platforms") permanentRedirect("/services/custom-web-applications");
  const service = services.find((item) => item.slug === slug);
  if (!service) return notFound();
  const project = projects.find((item) => item.slug === service.project)!;

  return <>
    <main id="main" tabIndex={-1} className="edition-service-page">
      <div className="frame edition-service-intro">
        <Action href="/services" direction="left">All services</Action>
        <header>
          <h1 className="edition-display">{service.title}</h1>
          <p>{service.description}</p>
        </header>
        <figure className="edition-service-project"><Shot project={project} sizes="92vw" eager /><figcaption><Action href={`/work/${project.slug}`}>{project.name}</Action></figcaption></figure>
      </div>
      <div className="edition-service-detail edition-paper">
        <div className="frame">
          <section><h2>Capabilities</h2><ul>{service.capabilities.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><h2>Process</h2><ol>{service.process.map((item) => <li key={item}>{item}</li>)}</ol></section>
        </div>
      </div>
      <div className="frame edition-other">
        <h2>Other services</h2>
        <nav aria-label="Other services">
          {services.filter((item) => item.slug !== slug).map((item) => <Link key={item.slug} href={`/services/${item.slug}`}><span className="link-label">{item.title}</span></Link>)}
        </nav>
      </div>
    </main>
    <Footer />
  </>;
}
