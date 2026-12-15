import Image from "next/image";
import { ScrollScene } from "./scroll-scene";

const advantages = [
  ["Distinctive design", "Designed to stand apart.", "Original visual direction shaped around each project's identity.", "adv-design"],
  ["Immersive interaction", "Movement with purpose.", "Thoughtful animation that makes digital experiences engaging and memorable.", "adv-interaction"],
  ["Solid engineering", "Strong foundations.", "Reliable development with attention to performance and maintainability.", "adv-engineering"],
  ["Seamless experiences", "Designed for every screen.", "Consistent experiences across desktop, tablet and mobile.", "adv-seamless"],
  ["Performance first", "Creativity without unnecessary compromise.", "Efficient rendering, optimised media and considered technical decisions.", "adv-performance"],
] as const;

export function EdgeSequence() {
  return <section className="sequence-edge" aria-labelledby="edge-title">
    <ScrollScene scene="edge">
      <div className="edge-composition" data-sequence-stage>
        <h2 id="edge-title" className="edge-title">Our Edge <span aria-hidden="true">/</span></h2>
        {["edge-portrait", "edge-architecture", "edge-optics"].map((photo) => (
          <div className={`edge-photo ${photo}`} key={photo} data-sequence-item>
            <Image src={`/sequence/${photo}.webp`} alt="" fill sizes="(max-width: 700px) 46vw, 26vw" />
          </div>
        ))}
        <p>We bring creative design, immersive interaction and reliable engineering together to build websites that <span>stand apart.</span></p>
      </div>
    </ScrollScene>
  </section>;
}

export function AdvantagesSequence() {
  return <section className="sequence-advantages" aria-label="Advantages">
    <ScrollScene scene="stack">
      <div className="advantage-stage" data-sequence-stage>
        {advantages.map(([title, line, description, photo]) => (
          <article className="advantage-panel" data-sequence-item key={photo}>
            <div className="advantage-image"><Image src={`/sequence/${photo}.webp`} alt="" fill sizes="(max-width: 700px) 86vw, 36vw" /></div>
            <div className="advantage-copy">
              <h2>{title}</h2>
              <p>{line}</p>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </ScrollScene>
  </section>;
}
