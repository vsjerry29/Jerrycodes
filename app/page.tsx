import type { Metadata } from "next";
import { SelectedWorks } from "./components/selected-works";
import { featured } from "./projects";
import { AdvantagesSequence, EdgeSequence } from "./components/closing-sequence";
import { ServicesIndex } from "./services/index";
import { Footer } from "./components/footer";
import { Hero } from "./components/hero";
import { ContactSection } from "./contact/contact-section";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <>
    <main id="main" tabIndex={-1}>
      <Hero />
      <SelectedWorks projects={featured} />
      <ServicesIndex />
      <EdgeSequence />
      <AdvantagesSequence />
      <ContactSection />
    </main>
    <Footer showInvite={false} />
  </>;
}
