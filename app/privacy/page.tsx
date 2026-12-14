import type { Metadata } from "next";
import { Action } from "../components/controls";
import { Footer } from "../components/footer";
import { email } from "../projects";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return <>
    <main id="main" tabIndex={-1} className="edition-privacy edition-paper">
      <div className="frame">
      <h1 className="edition-display">Privacy</h1>
      <div className="edition-privacy-text">
      <h2>Enquiries</h2>
      <p>When you submit the contact form, your name, email address, project description, and optional phone number are used to respond to your enquiry. Resend processes the form submission for email delivery. Upstash stores a hashed request identifier and count for up to 15 minutes to limit repeated submissions.</p>
      <h2>Cookies</h2>
      <p>JerryCodes does not set analytics or advertising cookies. External sites linked from the portfolio handle their own privacy and cookie settings.</p>
      <Action href={`mailto:${email}`}>Contact JerryCodes</Action>
      </div></div>
    </main>
    <Footer showInvite={false} />
  </>;
}
