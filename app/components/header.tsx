"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

export function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const menu = useRef<HTMLDialogElement>(null);

  return (
    <header className={home ? "site-header site-header--spatial" : "site-header"}>
      <Link className="brand" href="/" aria-label="JerryCodes home">
        <span className="jc-mark" aria-hidden="true" />
        {!home && <span>JerryCodes</span>}
      </Link>
      <nav aria-label="Main navigation">
        {!home && <Link href="/work" aria-current={pathname.startsWith("/work") ? "page" : undefined}>Work</Link>}
        <button className="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="site-menu" onClick={() => menu.current?.showModal()}>{home && <span aria-hidden="true">/ </span>}Menu</button>
      </nav>
      <Link className={home ? "spatial-contact" : "header-contact"} href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>
        <span className={home ? undefined : "link-label"}>{home ? "Start a project" : "Contact"}</span>
      </Link>
      <dialog id="site-menu" className="site-menu" aria-label="Site menu" ref={menu} data-lenis-prevent>
        <div className="menu-inner">
          <form method="dialog"><button className="text-control" autoFocus type="submit"><span className="link-label">Close menu</span></button></form>
          <nav aria-label="Site menu">
            {[["Home", "/"], ["Work", "/work"], ["Services", "/services"], ["Studio", "/studio"], ["Contact", "/contact"]].map(([name, href]) => (
              <Link key={href} href={href} onClick={() => menu.current?.close()}><span className="link-label">{name}</span></Link>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
