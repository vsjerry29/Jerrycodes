"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Mark, Arrow } from "./controls";

export function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const menu = useRef<HTMLDialogElement>(null);

  return (
    <header className={home ? "site-header site-header--spatial" : "site-header"}>
      <Link className="brand" href="/" aria-label="JerryCodes home">
        {home ? <svg className="spatial-monogram" viewBox="0 0 48 32" fill="none" aria-hidden="true">
          <path d="M5 5h15v15c0 4-2.7 7-7.3 7C8.4 27 5 24.3 5 20" stroke="currentColor" strokeWidth="4" />
          <path d="M43 8.5A11 11 0 1 0 43 23.5" stroke="currentColor" strokeWidth="4" />
        </svg> : <><Mark /><span>JerryCodes</span></>}
      </Link>
      <nav aria-label="Main navigation">
        {!home && <Link href="/work" aria-current={pathname.startsWith("/work") ? "page" : undefined}>Work</Link>}
        <button className="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="site-menu" onClick={() => menu.current?.showModal()}>{home && <span aria-hidden="true">/ </span>}Menu</button>
      </nav>
      <Link className={home ? "spatial-contact" : "bracket"} href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>
        <span>{home ? "Start a project" : "Contact"}</span>{!home && <Arrow />}
      </Link>
      <dialog id="site-menu" className="site-menu" aria-label="Site menu" ref={menu} data-lenis-prevent>
        <div className="menu-inner">
          <form method="dialog"><button className="bracket" autoFocus type="submit">Close menu</button></form>
          <nav aria-label="Site menu">
            {[["Home", "/"], ["Work", "/work"], ["Studio", "/studio"], ["Services", "/#services"], ["Contact", "/contact"]].map(([name, href]) => (
              <Link key={href} href={href} onClick={() => menu.current?.close()}>{name}<Arrow /></Link>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
