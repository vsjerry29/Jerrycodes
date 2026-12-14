import Link from "next/link";
import { Action } from "./controls";
import { email, github, linkedin } from "../projects";

export function Footer({ showInvite = true }: { showInvite?: boolean }) {
  return (
    <footer className="edition-footer">
      <div className="frame">
        <div className="edition-footer-bar">
          <nav aria-label="Footer">
            <Link href="/work">Work</Link><Link href="/studio">Studio</Link><Link href="/services">Services</Link>
          </nav>
          {showInvite && <Action href="/contact">Start a project</Action>}
        </div>
        <Link href="/" className="edition-footer-word" aria-label="JerryCodes home">JerryCodes</Link>
        <div className="edition-footer-meta">
          <small>© {new Date().getFullYear()} JerryCodes</small>
          <nav aria-label="Privacy and social links">
            <Link href="/privacy">Privacy</Link>
            <a href={`mailto:${email}`}>Email</a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
