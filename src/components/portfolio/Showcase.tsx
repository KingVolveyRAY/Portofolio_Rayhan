'use client';

import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { categories, featuredProjects, projectPath, type FeaturedProject, type ProjectCategory } from '@/data/featured-projects';
import { localText } from '@/data/portfolio';
import type { Language } from '@/types';
import { ProjectVisual } from './ProjectVisual';
import { Tags } from './Primitives';

function ProjectCard({ project, language }: { project: FeaturedProject; language: Language }) {
  return (
    <article className="project-card" data-spotlight>
      <Link className="project-card-link" href={projectPath(language, project.slug)}>
        <ProjectVisual project={project} language={language} />
        <div className="project-card-content">
          <p className="mono category-label">{categories[project.category][language]}</p>
          <div className="project-card-title">
            <h3>{project.title}</h3>
            <span className="project-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
          </div>
          <p className="project-summary">{project.summary[language]}</p>
          <Tags items={project.stack.slice(0, 4)} />
        </div>
      </Link>
    </article>
  );
}

export function Showcase({ language, archive = false }: { language: Language; archive?: boolean }) {
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all');
  const [edges, setEdges] = useState({ start: true, end: false });
  const rail = useRef<HTMLDivElement>(null);
  const available = category === 'all' ? featuredProjects : featuredProjects.filter((project) => project.category === category);
  const choices = Object.keys(categories) as ProjectCategory[];

  useEffect(() => {
    const element = rail.current;
    if (!element || archive) return;

    function update() {
      if (!element) return;
      const start = element.scrollLeft <= 2;
      const end = element.scrollLeft + element.clientWidth >= element.scrollWidth - 2;
      setEdges((previous) => start === previous.start && end === previous.end ? previous : { start, end });
    }
    const sizing = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    sizing?.observe(element);
    const frame = requestAnimationFrame(update);
    element.addEventListener('scroll', update, { passive: true });
    return () => {
      sizing?.disconnect();
      cancelAnimationFrame(frame);
      element.removeEventListener('scroll', update);
    };
  }, [archive, category]);

  function advance(direction: number) {
    const element = rail.current;
    const first = element?.firstElementChild;
    if (!element || !first) return;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollBy({ left: direction * (first.getBoundingClientRect().width + gap), behavior: reduced ? 'instant' : 'smooth' });
  }

  return (
    <div className={archive ? 'showcase showcase-archive' : 'showcase'} data-reveal>
      <div className="showcase-toolbar">
        <div className="project-filters" role="group" aria-label={localText(language, 'Filter proyek', 'Project filters')}>
          <button type="button" aria-pressed={category === 'all'} onClick={() => { rail.current?.scrollTo({ left: 0 }); setCategory('all'); }}>
            {localText(language, 'Semua', 'All projects')}
          </button>
          {choices.map((choice) => (
            <button key={choice} type="button" aria-pressed={category === choice} onClick={() => { rail.current?.scrollTo({ left: 0 }); setCategory(choice); }}>
              {categories[choice][language]}
            </button>
          ))}
        </div>
        {!archive && (
          <div className="rail-controls">
            <button type="button" className="icon-button" disabled={edges.start} onClick={() => advance(-1)} aria-label={localText(language, 'Proyek sebelumnya', 'Previous projects')}><ChevronLeft aria-hidden="true" size={20} /></button>
            <button type="button" className="icon-button" disabled={edges.end} onClick={() => advance(1)} aria-label={localText(language, 'Proyek berikutnya', 'Next projects')}><ChevronRight aria-hidden="true" size={20} /></button>
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">{available.length} {localText(language, 'proyek ditampilkan', 'projects shown')}</p>
      <div ref={rail} className={archive ? 'project-grid' : 'project-rail'}>
        {available.map((project) => <ProjectCard key={project.slug} project={project} language={language} />)}
      </div>
    </div>
  );
}
