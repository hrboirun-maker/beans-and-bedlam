import type { ReactNode } from "react";
export default function EtsyLink({ href, children, className, label }: { href: string; children: ReactNode; className?: string; label?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>{children}<span className="sr-only"> (opens Etsy in a new tab)</span></a>;
}
