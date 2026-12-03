'use client';

import { Activity, ArrowUpRight, CodeXml, GitBranch, Star, UsersRound } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { GithubIcon } from '@/components/Icons';
import { featuredProjects } from '@/data/featured-projects';
import type { GitHubActivity } from '@/data/github-activity';
import { githubAudit } from '@/data/github-audit';
import { localText, profile } from '@/data/portfolio';
import type { Language } from '@/types';

const eventName: Record<string, [string, string]> = {
  PushEvent: ['Push commit', 'Pushed commits'],
  CreateEvent: ['Membuat referensi', 'Created a ref'],
  PullRequestEvent: ['Pull request', 'Pull request'],
  IssuesEvent: ['Aktivitas issue', 'Issue activity'],
  ReleaseEvent: ['Rilis', 'Release'],
};

export function GitHubPanel({ language }: { language: Language }) {
  const panel = useRef<HTMLDivElement>(null);
  const [activity, setActivity] = useState<GitHubActivity>(githubAudit);

  useEffect(() => {
    const element = panel.current;
    if (!element) return;
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch('/api/github', { signal: controller.signal });
        if (response.ok && !controller.signal.aborted) setActivity(await response.json());
      } catch {
        // Keep the verified audit snapshot available.
      }
    }
    if (!('IntersectionObserver' in window)) {
      void load();
      return () => controller.abort();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        void load();
      }
    }, { rootMargin: '220px' });
    observer.observe(element);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  const date = new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-GB', { dateStyle: 'medium', timeZone: 'Asia/Jakarta' });
  const stars = activity.repositories.reduce((total, entry) => total + entry.stars, 0);
  const counts = new Map<string, number>();
  for (const repository of activity.repositories) {
    if (repository.language && !repository.fork) counts.set(repository.language, (counts.get(repository.language) ?? 0) + 1);
  }
  const languages = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const publicRepos = new Set(activity.repositories.map((entry) => entry.name.toLowerCase()));
  const featured = featuredProjects.filter((project) => publicRepos.has(project.repo.toLowerCase()));
  const sourceLabel = activity.source === 'live'
    ? localText(language, 'DATA PUBLIK GITHUB', 'PUBLIC GITHUB DATA')
    : activity.source === 'partial'
      ? localText(language, 'DATA PUBLIK + SNAPSHOT', 'PUBLIC DATA + SNAPSHOT')
      : localText(language, 'SNAPSHOT', 'SNAPSHOT') + ' · ' + date.format(new Date(activity.checkedAt));

  return (
    <div className="github-panel surface" ref={panel} data-reveal>
      <div className="github-header">
        <div className="github-identity"><span className="panel-icon"><GithubIcon /></span><div><h3>@{profile.handle}</h3><p className="mono">{sourceLabel}</p></div></div>
        <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">{localText(language, 'Buka GitHub', 'Open GitHub')}<ArrowUpRight aria-hidden="true" size={16} /></a>
      </div>
      <div className="github-stats">
        <div><GitBranch size={18} aria-hidden="true" /><strong>{activity.publicRepos}</strong><span>{localText(language, 'Repositori publik', 'Public repositories')}</span></div>
        <div><UsersRound size={18} aria-hidden="true" /><strong>{activity.followers}</strong><span>{localText(language, 'Pengikut', 'Followers')}</span></div>
        <div><Star size={18} aria-hidden="true" /><strong>{stars}</strong><span>{localText(language, 'Bintang pada repo yang dimuat', 'Stars on loaded repositories')}</span></div>
      </div>
      <div className="github-content">
        <div>
          <h4><CodeXml size={17} aria-hidden="true" />{localText(language, 'Bahasa utama', 'Primary languages')}</h4>
          <ul className="github-languages">
            {languages.map(([name, value]) => <li key={name}><span>{name}</span><span className="mono">{value} repo</span></li>)}
          </ul>
          {!languages.length && <p>{localText(language, 'Belum ada data bahasa.', 'No language data is available.')}</p>}
        </div>
        <div>
          <h4><Activity size={17} aria-hidden="true" />{localText(language, 'Aktivitas publik terbaru', 'Recent public activity')}</h4>
          {activity.recent.length ? <ul className="github-events">
            {activity.recent.map((entry, index) => (
              <li key={entry.at + entry.repository + entry.kind + index}>
                <a href={profile.github + '/' + entry.repository} target="_blank" rel="noopener noreferrer">{entry.repository}</a>
                <small>{eventName[entry.kind]?.[language === 'id' ? 0 : 1] ?? entry.kind} · {date.format(new Date(entry.at))}</small>
              </li>
            ))}
          </ul> : <p>{localText(language, 'Belum ada aktivitas publik pada data yang tersedia.', 'No public activity in the available data.')}</p>}
        </div>
      </div>
      {featured.length > 0 && <div className="github-featured">
        <h4>{localText(language, 'Repositori pilihan', 'Featured repositories')}</h4>
        <ul>{featured.map((project) => <li key={project.slug}><a href={profile.github + '/' + project.repo} target="_blank" rel="noopener noreferrer">{project.title}<ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul>
      </div>}
    </div>
  );
}
