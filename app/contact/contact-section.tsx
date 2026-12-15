import Image from "next/image";
import Link from "next/link";
import { EnquiryForm } from "./form";

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return <section className="sequence-contact" aria-labelledby="enquiry-title">
    <div className="frame">
      <Heading id="enquiry-title">
        <span>Let’s build</span> <span>something</span> <span>distinct.</span>
      </Heading>
      <div className="sequence-contact-intro">
        <p>Tell us what you’re making and when you want it to launch.</p>
        <a className="sequence-contact-action" href="#enquiry-form"><span className="link-label">Start an enquiry</span></a>
      </div>
      <div className="sequence-contact-columns">
        <div className="sequence-contact-image">
          <Image src="/sequence/contact-studies.webp" alt="" fill sizes="(max-width: 700px) 90vw, 48vw" />
        </div>
        <div>
          <EnquiryForm />
          <div className="sequence-contact-meta">
            <Link href="/privacy"><span className="link-label">Privacy</span></Link>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
