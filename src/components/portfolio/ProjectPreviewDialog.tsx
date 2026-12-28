'use client';

import { Maximize2, X } from 'lucide-react';
import { useRef } from 'react';
import type { FeaturedProject } from '@/data/featured-projects';
import { localText } from '@/data/portfolio';
import type { Language } from '@/types';
import { ProjectVisual } from './ProjectVisual';

export function ProjectPreviewDialog({ project, language }: { project: FeaturedProject; language: Language }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const openLabel = localText(language, 'Perbesar pratinjau', 'Enlarge preview');
  const closeLabel = localText(language, 'Tutup pratinjau', 'Close preview');

  return (
    <div className="detail-preview">
      <ProjectVisual project={project} language={language} large />
      <button className="icon-button expand-preview" type="button" ref={trigger} onClick={() => dialog.current?.showModal()} aria-label={openLabel} title={openLabel}>
        <Maximize2 size={19} aria-hidden="true" />
      </button>
      <dialog className="project-dialog" data-lenis-prevent ref={dialog} aria-label={project.title} onClose={() => trigger.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="project-dialog-content">
          <header><h2>{project.title}</h2><button type="button" className="icon-button" onClick={() => dialog.current?.close()} aria-label={closeLabel}><X size={20} aria-hidden="true" /></button></header>
          <ProjectVisual project={project} language={language} large />
        </div>
      </dialog>
    </div>
  );
}
