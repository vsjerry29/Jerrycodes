import { Action } from "./components/controls";
import { Footer } from "./components/footer";

export default function NotFound() {
  return <>
    <main id="main" tabIndex={-1} className="edition-missing edition-paper">
      <div className="frame">
        <h1 className="edition-display">Page unavailable</h1>
        <div><p>The page may have moved or been removed.</p><Action href="/work">All work</Action></div>
      </div>
    </main>
    <Footer showInvite={false} />
  </>;
}
