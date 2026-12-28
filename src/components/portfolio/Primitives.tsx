import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';

export function SplitWords({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, index) => (
        <span key={word + '-' + index} className="word-mask">
          <span className="word-inner">{word}</span>
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </>
  );
}

export function SectionHeading({ label, title, description }: {
  label?: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <header className="section-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2>{typeof title === 'string' ? <SplitWords text={title} /> : title}</h2>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags">
      {items.map((item, index) => (
        <li key={item} style={{ '--tag-index': index } as CSSProperties}>
          {item}
        </li>
      ))}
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
