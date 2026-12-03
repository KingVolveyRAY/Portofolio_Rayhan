'use client';

import { Binary, CircuitBoard, CodeXml, Database, Orbit, Server, Wrench } from 'lucide-react';
import { useState } from 'react';
import { ecosystem, localText, skillNotes } from '@/data/portfolio';
import type { Language } from '@/types';
import { Tags } from './Primitives';

const icons = { frontend: CodeXml, backend: Server, languages: Binary, database: Database, iot: CircuitBoard, robotics: Orbit, tools: Wrench };

export function Skills({ language }: { language: Language }) {
  const [selected, setSelected] = useState<(typeof ecosystem)[number]['id']>('frontend');
  const skill = ecosystem.find(({ id }) => id === selected) ?? ecosystem[0];
  const Icon = icons[skill.id];

  return (
    <div className="skill-layout surface" data-reveal>
      <div className="skill-selector" role="group" aria-label={localText(language, 'Kategori keahlian', 'Skill categories')}>
        {ecosystem.map((item) => {
          const CategoryIcon = icons[item.id];
          return (
            <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}>
              <CategoryIcon aria-hidden="true" size={18} /><span>{item.label[language]}</span>
            </button>
          );
        })}
      </div>
      <div className="skill-display" aria-live="polite" data-spotlight>
        <div className="skill-orbit" aria-hidden="true"><i /><i /><i /><div><Icon size={44} strokeWidth={1.25} /></div></div>
        <h3>{skill.label[language]}</h3>
        <p>{skillNotes[skill.id][language]}</p>
        <Tags items={skill.items} />
      </div>
    </div>
  );
}
