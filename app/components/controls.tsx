import Link from "next/link";
import type { ReactNode } from "react";

export function Arrow({ direction = "up" }: { direction?: "up" | "down" | "right" | "left" }) {
  return <span className={`arrow arrow--${direction}`} aria-hidden="true" />;
}

export function Mark() {
  return <span className="mark" aria-hidden="true"><i /><i /><i /></span>;
}

export function Action({ href, children, direction = "up", external = false }: {
  href: string;
  children: ReactNode;
  direction?: "up" | "down" | "right" | "left";
  external?: boolean;
}) {
  const content = <>{children}<span className="action-ring"><Arrow direction={direction} /></span></>;

  if (external || href.startsWith("mailto:")) {
    return <a className="action" href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{content}</a>;
  }

  return <Link className="action" href={href}>{content}</Link>;
}
