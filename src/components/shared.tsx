import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <p className="section-label"><span>{number} /</span> {children}</p>;
}

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className ?? "text-link"} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>;
}

export function SectionLead({ number, label, title, children }: { number: string; label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="section-lead">
      <SectionLabel number={number}>{label}</SectionLabel>
      <div><h2>{title}</h2>{children}</div>
    </div>
  );
}

export function DownMarker() {
  return <ArrowDownRight size={22} strokeWidth={1.5} aria-hidden="true" />;
}

export function JsonLd({ value }: { value: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />;
}
