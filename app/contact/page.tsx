import type { Metadata } from "next";
import { Footer } from "../components/footer";
import { ContactSection } from "./contact-section";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with JerryCodes about a website or collaboration.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <>
      <main id="main" tabIndex={-1}>
        <ContactSection standalone />
      </main>
      <Footer showInvite={false} />
    </>
  );
}
