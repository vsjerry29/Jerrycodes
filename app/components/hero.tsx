import Image from "next/image";
import localFont from "next/font/local";
import { HeroMotion } from "./hero-motion";
import { planes } from "./hero-parallax";

const spatialDisplay = localFont({
  src: "../fonts/unbounded.woff2",
  variable: "--font-spatial",
  weight: "200 900",
  display: "swap",
});

const panels = [
  ["optics", 17], ["shaft", 9], ["fluted", 12], ["ramps", 21], ["brass", 10],
  ["acetate", 16], ["lens", 10], ["torus", 9], ["seawall", 20],
] as const;

export function Hero() {
  return (
    <HeroMotion>
      <canvas className="spatial-dust" aria-hidden="true" />
      <div className="spatial-field" aria-hidden="true">
        {panels.map(([name, width], index) => (
          <div className={`spatial-panel spatial-panel--${name}`} key={name} data-panel={index}
            style={{ "--depth": `${planes[index].depth * .58}px` } as React.CSSProperties}>
            <div className="spatial-pointer">
              <div className="spatial-image">
                <Image src={`/images/hero/refined/${name}.webp`} alt="" fill loading={name === "ramps" || name === "brass" ? "lazy" : "eager"} sizes={`(max-width: 680px) 33vw, ${width}vw`} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={`spatial-copy ${spatialDisplay.variable}`}>
        <h1 id="home-title">JerryCodes</h1>
        <p>Creative websites and immersive digital experiences{" "}<br className="spatial-copy-break" />built to move beyond the ordinary.</p>
      </div>
    </HeroMotion>
  );
}
