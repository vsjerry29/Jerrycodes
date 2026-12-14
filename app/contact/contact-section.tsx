import Link from "next/link";
import { Action } from "../components/controls";
import { email } from "../projects";
import { EnquiryForm } from "./form";
import { CopyEmail } from "./copy";

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return <section className="edition-contact" aria-labelledby="enquiry-title">
    <div className="frame">
      <Heading className="edition-display" id="enquiry-title">Get in touch</Heading>
      <div className="edition-contact-layout">
        <div className="edition-contact-address">
          <p>Tell me what you’re building and when you’d like to launch.</p>
          <Action href={`mailto:${email}`}>{email}</Action>
          <CopyEmail />
        </div>
        <div>
        <EnquiryForm />
          <p className="enquiry-privacy"><Link href="/privacy">How I handle your information</Link></p>
        </div>
      </div>
    </div>
  </section>;
}
