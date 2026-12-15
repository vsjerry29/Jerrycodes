"use client";

export default function RouteError({ reset }: { reset: () => void }) {
  return <main id="main" tabIndex={-1} className="route-error edition-paper"><div className="frame">
    <h1>Page interrupted</h1>
    <button className="text-control" type="button" onClick={reset}><span className="link-label">Try again</span></button>
  </div></main>;
}
