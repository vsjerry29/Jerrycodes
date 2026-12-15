import Image from "next/image";
import Link from "next/link";
import { ScrollScene } from "../components/scroll-scene";

const planes = [
  { title: "Creative Web Design", slug: "creative-web-design", photo: "design" },
  { title: "Web Development", slug: "web-development", photo: "development" },
  { title: "Immersive Experiences", slug: "immersive-3d", photo: "immersive" },
  { title: "E-commerce & Web Applications", slug: "e-commerce-development", photo: "commerce" },
] as const;

export function ServicesIndex({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";

  return <section className="sequence-services" id="services" aria-labelledby="capability-title">
    <ScrollScene scene="planes">
      <div className="service-stage" data-sequence-stage>
        <Heading id="capability-title">Services</Heading>
        {planes.map(({ title, slug, photo }, index) => (
          <Link key={slug} href={`/services/${slug}`} className="service-plane" data-sequence-item>
            <span className="service-plane-face">
              <Image src={`/sequence/${photo}.webp`} alt="" fill sizes="(max-width: 700px) 84vw, 36vw" loading={index < 2 ? "eager" : "lazy"} />
              <span className="service-plane-title">{title}</span>
            </span>
            <span className="service-plane-back" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </ScrollScene>
  </section>;
}
