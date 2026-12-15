import type { Metadata } from "next";
import { Footer } from "../components/footer";
import { projects } from "../projects";
import { LivingIndex } from "./living-index";

export const metadata: Metadata = { title: "Work", description: "Explore eight websites from the JerryCodes portfolio.", alternates: { canonical: "/work" } };

export default function Work() {
  return <>
    <main id="main" tabIndex={-1} className="edition-archive edition-paper">
      <div className="frame">
        <header className="edition-archive-head"><h1 className="edition-display">Work</h1></header>
        <LivingIndex projects={projects} />
      </div>
    </main>
    <Footer />
  </>;
}
