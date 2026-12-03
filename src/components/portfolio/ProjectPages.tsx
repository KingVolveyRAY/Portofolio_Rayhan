import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { notFound } from 'next/navigation';
import { GithubIcon } from '@/components/Icons';
import { categories, featuredProjects, projectPath, projectRepository } from '@/data/featured-projects';
import { isLanguage, localText } from '@/data/portfolio';
import { projects as archiveProjects } from '@/data/projects';
import { siteMetadata } from '@/lib/site-metadata';
import type { Language } from '@/types';
import { ExternalLink, Tags } from './Primitives';
import { ProjectPreviewDialog } from './ProjectPreviewDialog';
import { Showcase } from './Showcase';

type LocaleParams = { params: Promise<{ lang: string }> };
type DetailParams = { params: Promise<{ lang: string; slug: string }> };

export async function projectArchiveMetadata({ params }: LocaleParams) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return siteMetadata(lang, { id: projectPath('id'), en: projectPath('en') },
    localText(lang, 'Proyek | Rayhan', 'Projects | Rayhan'),
    localText(lang, 'Studi kasus aplikasi web, IoT, dan robotika.', 'Case studies in web applications, IoT, and robotics.'));
}

export async function ProjectArchivePage({ params }: LocaleParams) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return (
    <div className="container subpage">
      <div className="subpage-intro">
        <Link className="text-link back-link" href={'/' + lang + '#projects'}><ArrowLeft size={17} aria-hidden="true" /> {localText(lang, 'Beranda', 'Home')}</Link>
        <h1>{localText(lang, 'Galeri proyek.', 'Project gallery.')}</h1>
        <p>{localText(lang, 'Studi kasus aplikasi web, perangkat terhubung, dan robotika.', 'Case studies across web applications, connected devices, and robotics.')}</p>
      </div>
      <Showcase language={lang} archive />
      <section className="project-archive-links">
        <h2>{localText(lang, 'Arsip studi kasus', 'Case study archive')}</h2>
        <ul>
          {archiveProjects.map((project) => (
            <li key={project.slug}><Link href={projectPath(lang, project.slug)}>{project.title[lang]}<ArrowUpRight size={17} aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function projectStaticParams() {
  return [...featuredProjects, ...archiveProjects].map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  return {
    featured: featuredProjects.find((item) => item.slug === slug),
    archived: archiveProjects.find((item) => item.slug === slug),
  };
}

export async function projectDetailMetadata({ params }: DetailParams) {
  const { lang, slug } = await params;
  if (!isLanguage(lang)) notFound();
  const { featured, archived } = findProject(slug);
  const title = featured?.title ?? archived?.title[lang];
  const description = featured?.summary[lang] ?? archived?.summary[lang];

  if (!title || !description) notFound();

  const metadata = siteMetadata(lang, { id: projectPath('id', slug), en: projectPath('en', slug) }, title + ' | Rayhan', description);
  const image = featured?.detailCover ?? featured?.cover;
  if (image && metadata.openGraph) metadata.openGraph.images = [{ url: image.src, alt: image.alt[lang] }];
  return metadata;
}

function DetailBlock({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return <section className="detail-block" data-reveal><h2>{title}</h2>{paragraphs.map((text) => <p key={text}>{text}</p>)}</section>;
}

function BackToProjects({ language }: { language: Language }) {
  return <Link href={projectPath(language)} className="text-link back-link"><ArrowLeft size={18} aria-hidden="true" />{localText(language, 'Galeri proyek', 'Project gallery')}</Link>;
}

export async function ProjectDetailPage({ params }: DetailParams) {
  const { lang, slug } = await params;
  if (!isLanguage(lang)) notFound();
  const { featured, archived } = findProject(slug);
  if (!featured) {
    if (!archived) notFound();
    const study = archived.caseStudy;
    return (
      <article className="container subpage detail">
        <BackToProjects language={lang} />
        <header className="subpage-intro">
          <p className="eyebrow">{localText(lang, 'ARSIP PORTOFOLIO', 'PORTFOLIO ARCHIVE')}</p>
          <h1>{archived.title[lang]}</h1>
          <p>{archived.summary[lang]}</p>
          <Tags items={archived.stack} />
        </header>
        <div className="detail-content">
          <DetailBlock title={localText(lang, 'Latar belakang', 'Background')} paragraphs={[study.context[lang], study.roleDetail[lang]]} />
          <DetailBlock title={localText(lang, 'Arsitektur', 'Architecture')} paragraphs={[study.architecture.description[lang]]} />
          <section className="detail-block"><h2>{localText(lang, 'Fitur utama', 'Main features')}</h2><ul className="detail-features">{study.features[lang].map((feature) => <li key={feature}><Check size={17} aria-hidden="true" />{feature}</li>)}</ul></section>
        </div>
      </article>
    );
  }

  const repo = projectRepository(featured);
  const next = featuredProjects[(featuredProjects.indexOf(featured) + 1) % featuredProjects.length];

  return (
    <article className="container subpage detail">
      <BackToProjects language={lang} />
      <header className="subpage-intro">
        <p className="eyebrow">{categories[featured.category][lang]}</p>
        <h1>{featured.title}</h1>
        <p>{featured.summary[lang]}</p>
        <Tags items={featured.stack} />
        <div className="detail-actions">
          <ExternalLink href={repo} className="button button-secondary"><GithubIcon />{localText(lang, 'Repositori GitHub', 'GitHub repository')}</ExternalLink>
          {featured.slug === 'portfolio-rayhan' && <Link href={'/' + lang} className="button button-primary">{localText(lang, 'Lihat portofolio', 'View portfolio')}<ArrowUpRight size={17} aria-hidden="true" /></Link>}
          {featured.accessRequired && <span className="muted">{localText(lang, 'Akses GitHub mungkin diperlukan.', 'GitHub access may be required.')}</span>}
        </div>
      </header>
      <ProjectPreviewDialog project={{ ...featured, cover: featured.detailCover ?? featured.cover }} language={lang} />
      <div className="detail-content">
        <DetailBlock title={localText(lang, 'Latar belakang', 'Background')} paragraphs={[featured.problem[lang]]} />
        <DetailBlock title={localText(lang, 'Solusi', 'Solution')} paragraphs={[featured.solution[lang]]} />
        <section className="detail-block" data-reveal>
          <h2>{localText(lang, 'Fitur utama', 'Main features')}</h2>
          <ul className="detail-features">
            {featured.features.map((feature) => <li key={feature.en}><Check size={17} aria-hidden="true" />{feature[lang]}</li>)}
          </ul>
        </section>
        <section className="detail-block" data-reveal>
          <h2>{localText(lang, 'Arsitektur sistem', 'System architecture')}</h2>
          <ol className="architecture-flow">
            {featured.architecture.map((layer, index) => <li key={layer}>{layer}{index < featured.architecture.length - 1 && <ArrowRight size={18} aria-hidden="true" />}</li>)}
          </ol>
        </section>
        <DetailBlock title={localText(lang, 'Tantangan teknis', 'Engineering challenge')} paragraphs={[featured.challenge[lang]]} />
        <section className="detail-block" data-reveal>
          <h2>{localText(lang, 'Status proyek', 'Project status')}</h2>
          <p>{featured.status[lang]}</p>
          <ExternalLink href={repo + '/tree/' + featured.revision}>{localText(lang, 'Revisi yang ditinjau', 'Reviewed revision')} <code>{featured.revision.slice(0, 7)}</code></ExternalLink>
        </section>
        <Link className="next-project surface" href={projectPath(lang, next.slug)}>
          <span><small className="mono">{localText(lang, 'PROYEK BERIKUTNYA', 'NEXT PROJECT')}</small><strong>{next.title}</strong></span>
          <ArrowUpRight size={28} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
