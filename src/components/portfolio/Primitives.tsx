import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function SectionHeading({ label, title, description }: {
  label?: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <header className="section-heading" data-reveal>
      {label && <p className="eyebrow">{label}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function ExternalLink({ href, children, className = 'text-link' }: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}<ArrowUpRight aria-hidden="true" size={17} />
    </a>
  );
}

export function Monogram() {
  return <span className="monogram" aria-hidden="true">R<span>.</span></span>;
}
