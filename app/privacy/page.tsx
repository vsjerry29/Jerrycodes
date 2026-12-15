import type { Metadata } from "next";
import { Action } from "../components/controls";
import { Footer } from "../components/footer";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return <>
    <main id="main" tabIndex={-1} className="edition-privacy edition-paper master-light">
      <div className="frame">
      <h1 className="edition-display">Privacy</h1>
      <div className="edition-privacy-text">
      <h2>Enquiries</h2>
      <p>We use your name, email address, project description and optional phone number to respond to your enquiry. Resend processes the submission for email delivery. Upstash stores a hashed request identifier and count for up to 15 minutes to limit repeated submissions.</p>
      <h2>Cookies</h2>
      <p>We do not set analytics or advertising cookies. External sites linked from our portfolio handle their own privacy and cookie settings.</p>
      <Action href="/contact">Contact JerryCodes</Action>
      </div></div>
    </main>
    <Footer showInvite={false} />
  </>;
}
