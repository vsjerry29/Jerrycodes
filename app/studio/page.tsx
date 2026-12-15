import type { Metadata } from "next";
import { AboutSpread, ProcessNarrative } from "../components/edition";
import { Action } from "../components/controls";
import { Footer } from "../components/footer";

export const metadata: Metadata = { title: "Studio", description: "How we approach design, development and motion at JerryCodes.", alternates: { canonical: "/studio" } };

export default function Studio() {
  return <>
    <main id="main" tabIndex={-1} className="edition-about-page">
      <AboutSpread standalone />
      <ProcessNarrative standalone />
      <div className="edition-paper studio-service-link"><div className="frame"><Action href="/services">Explore services</Action></div></div>
    </main>
    <Footer />
  </>;
}
