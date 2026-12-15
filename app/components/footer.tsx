import Link from "next/link";
import { Action } from "./controls";
import { github } from "../projects";

export function Footer({ showInvite = true }: { showInvite?: boolean }) {
  return (
    <footer className="edition-footer">
      <div className="frame">
        <div className="edition-footer-bar">
          <nav aria-label="Footer">
            <Link href="/work"><span className="link-label">Work</span></Link><Link href="/studio"><span className="link-label">Studio</span></Link><Link href="/services"><span className="link-label">Services</span></Link>
          </nav>
          {showInvite && <Action href="/contact">Start a project</Action>}
        </div>
        <Link href="/" className="edition-footer-word" aria-label="JerryCodes home"><span className="jc-mark" aria-hidden="true" />JerryCodes</Link>
        <div className="edition-footer-meta">
          <small>© {new Date().getFullYear()} JerryCodes</small>
          <nav aria-label="Privacy and social links">
            <Link href="/privacy"><span className="link-label">Privacy</span></Link>
            <a href={github} target="_blank" rel="noopener noreferrer"><span className="link-label">GitHub</span></a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
