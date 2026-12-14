import type { Metadata } from "next";
import { AboutSpread } from "../components/edition";
import { Action } from "../components/controls";
import { Footer } from "../components/footer";

export const metadata: Metadata = { title: "Studio", description: "About Suriya and the web development services behind JerryCodes.", alternates: { canonical: "/studio" } };

export default function Studio() {
  return <>
    <main id="main" tabIndex={-1} className="edition-about-page">
      <AboutSpread standalone />
      <section className="edition-about-method edition-paper">
        <div className="frame">
          <h2>From prototype to production</h2>
          <ol>
            <li><h3>Prototype the interaction</h3><p>Set the type, layout, and motion against the pages visitors will use most.</p></li>
            <li><h3>Build with real content</h3><p>Work with the copy and media early, then connect the forms, content tools, and other services the site needs.</p></li>
            <li><h3>Test before launch</h3><p>Check the experience at different screen sizes, at different input speeds, and with the keyboard.</p></li>
          </ol>
          <Action href="/services" direction="right">Explore services</Action>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
