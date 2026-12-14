import type { Metadata } from "next";
import { WorkExhibition, AboutSpread } from "./components/edition";
import { ServicesIndex } from "./services/index";
import { Footer } from "./components/footer";
import { Hero } from "./components/hero";
import { ContactSection } from "./contact/contact-section";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <>
    <main id="main" tabIndex={-1}>
      <Hero />
      <WorkExhibition />
      <AboutSpread />
      <ServicesIndex />
      <ContactSection />
    </main>
    <Footer showInvite={false} />
  </>;
}
