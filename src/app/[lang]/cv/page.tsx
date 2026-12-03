import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import { PrintButton } from '@/components/portfolio/PrintButton';
import { featuredProjects, projectPath } from '@/data/featured-projects';
import { timelineItems } from '@/data/experience';
import { ecosystem, isLanguage, localText, profile } from '@/data/portfolio';
import { siteMetadata } from '@/lib/site-metadata';

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return siteMetadata(lang, { id: '/id/cv', en: '/en/cv' }, 'CV | ' + profile.name, profile.description[lang]);
}

export default async function ResumePage({ params }: Params) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const sections = [
    { title: localText(lang, 'Pendidikan', 'Education'), entries: timelineItems.filter((item) => item.type === 'education') },
    { title: localText(lang, 'Pengalaman & kepemimpinan', 'Experience & leadership'), entries: timelineItems.filter((item) => item.type === 'work' || item.type === 'leadership') },
    { title: localText(lang, 'Pencapaian & pelatihan', 'Achievements & training'), entries: timelineItems.filter((item) => item.type === 'certificate') },
  ];
  return (
    <div className="container subpage resume-page">
      <div className="resume-toolbar">
        <Link className="text-link back-link" href={'/' + lang}><ArrowLeft size={17} aria-hidden="true" />{localText(lang, 'Beranda', 'Home')}</Link>
        <PrintButton label={localText(lang, 'Cetak / Simpan PDF', 'Print / Save PDF')} />
      </div>
      <article className="surface resume-document">
        <header>
          <p className="eyebrow">Curriculum Vitae</p>
          <h1>{profile.name}</h1>
          <p>{profile.description[lang]}</p>
          <div className="resume-links">
            <span>{profile.location}</span>
            <a href={'mailto:' + profile.email}>{profile.email}</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </div>
        </header>
        {sections.map(({ title, entries }) => <section key={title}>
          <h2>{title}</h2>
          <ul>{entries.map((entry) => <li key={entry.id}>
            <div><h3>{entry.role[lang]}</h3><span>{entry.period[lang]}</span></div>
            <p>{entry.institution}</p><p>{entry.description[lang]}</p>
          </li>)}</ul>
        </section>)}
        <section>
          <h2>{localText(lang, 'Proyek pilihan', 'Selected projects')}</h2>
          <ul>{featuredProjects.map((project) => <li key={project.slug}><h3><Link href={projectPath(lang, project.slug)}>{project.title}</Link></h3><p>{project.summary[lang]}</p></li>)}</ul>
        </section>
        <section>
          <h2>{localText(lang, 'Keahlian teknis', 'Technical skills')}</h2>
          <ul className="resume-skills">{ecosystem.map((item) => <li key={item.id}><strong>{item.label[lang]}</strong>{item.items.join(', ')}</li>)}</ul>
        </section>
      </article>
    </div>
  );
}
