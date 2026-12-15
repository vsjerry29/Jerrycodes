import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Action } from "../../components/controls";
import { Footer } from "../../components/footer";
import { Shot } from "../../components/shot";
import { projects } from "../../projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return notFound();
  return { title: project.name, description: project.description, alternates: { canonical: `/work/${slug}` } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const [title, subtitle] = project.name.split(" — ");

  return (
    <>
      <main id="main" tabIndex={-1} className="edition-project edition-paper" data-project={slug}>
        <div className="frame edition-project-intro">
          <Action href="/work" direction="left">All work</Action>
          <header>
            <h1 className="edition-display">{title}{subtitle && <span className="edition-project-subtitle"> — {subtitle}</span>}</h1>
            <div className="edition-project-summary"><p>{project.description}</p><Action href={project.url} external>Visit website</Action></div>
          </header>
        </div>
        <figure className="edition-project-cover">
          {slug === "iris" ? <Image src="/work/iris-close-up.webp" width={590} height={550} sizes="(max-width: 740px) 95vw, 65vw" alt="Iris rendered by the live IRIS project" /> : <Shot project={project} sizes="100vw" eager />}
        </figure>
        <section className="case-gallery master-light" aria-labelledby="captures-title">
          <div className="frame edition-captures">
            <div className="edition-captures-head"><h2 id="captures-title">Inside the project</h2>{project.stack && <p>{project.stack}</p>}</div>
            <div className="edition-capture-frames">
              <figure>
                <Image src={project.interiorImage} width={1440} height={900} sizes="(max-width: 680px) 94vw, 60vw" alt={`Interior page of ${project.name}`} />
                <figcaption>Desktop detail</figcaption>
              </figure>
              <figure className="edition-capture-mobile">
                <Image src={project.mobileImage} width={780} height={1688} sizes="(max-width: 680px) 65vw, 23vw" alt={`Mobile view of ${project.name}`} />
                <figcaption>Mobile view</figcaption>
              </figure>
            </div>
            {project.motion && <figure className="edition-motion-capture">
              <video controls loop playsInline preload="none" poster={project.motionPoster ?? project.image} aria-label={`Silent motion capture of ${project.name}`}>
                <source src={project.motion} type="video/mp4" />
                <a href={project.motion}>Play the motion capture</a>
              </video>
              <figcaption>Silent motion capture</figcaption>
            </figure>}
          </div>
        </section>
        <div className="edition-next">
          <Link className="frame edition-next-visual" href={`/work/${next.slug}`}>
            <div><h2>Next project</h2><strong className="link-label">{next.name}</strong></div>
            <Shot project={next} sizes="(max-width: 740px) 92vw, 38vw" decorative />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
