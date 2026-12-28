import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { notFound, permanentRedirect } from 'next/navigation';
import { GithubIcon } from '@/components/Icons';
import { categories, featuredProjects, projectPath, projectRepository } from '@/data/featured-projects';
import { isLanguage, localText } from '@/data/portfolio';
import { siteMetadata } from '@/lib/site-metadata';
import type { Language } from '@/types';
import { ExternalLink, SplitWords, Tags } from './Primitives';
import { ProjectPreviewDialog } from './ProjectPreviewDialog';
import { Showcase } from './Showcase';

type LocaleParams = { params: Promise<{ lang: string }> };
type DetailParams = { params: Promise<{ lang: string; slug: string }> };

const previousProjectSlugs = new Map([
  ['dashboard-kualitas-air', 'vegiwash'],
  ['peminjaman-mandala-robotics', 'robolab-inventory'],
]);

export async function projectArchiveMetadata({ params }: LocaleParams) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return siteMetadata(lang, { id: projectPath('id'), en: projectPath('en') },
    localText(lang, 'Proyek | Rayhan', 'Projects | Rayhan'),
    localText(lang, 'Studi kasus aplikasi web, game, animasi video, seluler, IoT, dan robotika.', 'Case studies in web apps, games, animation studio tools, mobile apps, IoT, and robotics.'));
}

export async function ProjectArchivePage({ params }: LocaleParams) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return (
    <div className="container subpage">
      <div className="subpage-intro">
        <Link className="text-link back-link" href={'/' + lang + '#projects'}><ArrowLeft size={17} aria-hidden="true" /> {localText(lang, 'Beranda', 'Home')}</Link>
        <h1><SplitWords text={localText(lang, 'Galeri proyek.', 'Project gallery.')} /></h1>
        <p>{localText(lang, 'Studi kasus aplikasi web, game, animasi video, seluler, IoT, dan robotika dengan repositori GitHub.', 'Case studies in web apps, games, animation studio tools, mobile apps, IoT, and robotics with GitHub repositories.')}</p>
      </div>
      <Showcase language={lang} archive />
    </div>
  );
}

export function projectStaticParams() {
  const current = featuredProjects.map(({ slug }) => slug);
  return [...current, ...previousProjectSlugs.keys()].map((slug) => ({ slug }));
}

function findProject(language: Language, slug: string) {
  const replacement = previousProjectSlugs.get(slug);
  if (replacement) permanentRedirect(projectPath(language, replacement));
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function projectDetailMetadata({ params }: DetailParams) {
  const { lang, slug } = await params;
  if (!isLanguage(lang)) notFound();
  const project = findProject(lang, slug);
  const metadata = siteMetadata(lang, { id: projectPath('id', slug), en: projectPath('en', slug) }, project.title + ' | Rayhan', project.summary[lang]);
  const image = project.detailCover ?? project.cover;
  if (image && metadata.openGraph) metadata.openGraph.images = [{ url: image.src, alt: image.alt[lang] }];
  return metadata;
}

function DetailBlock({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return <section className="detail-block" data-spotlight><h2>{title}</h2>{paragraphs.map((text) => <p key={text}>{text}</p>)}</section>;
}

function BackToProjects({ language }: { language: Language }) {
  return <Link href={projectPath(language)} className="text-link back-link"><ArrowLeft size={18} aria-hidden="true" />{localText(language, 'Galeri proyek', 'Project gallery')}</Link>;
}

export async function ProjectDetailPage({ params }: DetailParams) {
  const { lang, slug } = await params;
  if (!isLanguage(lang)) notFound();
  const featured = findProject(lang, slug);
  const repo = projectRepository(featured);
  const next = featuredProjects[(featuredProjects.indexOf(featured) + 1) % featuredProjects.length];

  return (
    <article className="container subpage detail">
      <BackToProjects language={lang} />
      <header className="subpage-intro">
        <div className="detail-eyebrow-row">
          <p className="eyebrow">{categories[featured.category][lang]}</p>
          {featured.inDevelopment && (
            <span className="status-pill mono">
              <i aria-hidden="true" />
              {localText(lang, 'Tahap Pengembangan', 'In Development')}
            </span>
          )}
        </div>
        <h1><SplitWords text={featured.title} /></h1>
        <p>{featured.summary[lang]}</p>
        <Tags items={featured.stack} />
        <div className="detail-actions">
          <ExternalLink href={repo} className="button button-secondary"><GithubIcon />{localText(lang, 'Repositori GitHub', 'GitHub repository')}</ExternalLink>
          {featured.demoUrl && (
            <ExternalLink href={featured.demoUrl} className="button button-primary">{localText(lang, 'Buka aplikasi', 'Open application')}</ExternalLink>
          )}
          {featured.slug === 'portfolio-rayhan' && <Link href={'/' + lang} className="button button-primary">{localText(lang, 'Lihat portofolio', 'View portfolio')}<ArrowUpRight size={17} aria-hidden="true" /></Link>}
          {featured.accessRequired && <span className="muted">{localText(lang, 'Akses GitHub mungkin diperlukan.', 'GitHub access may be required.')}</span>}
        </div>
      </header>
      <ProjectPreviewDialog project={{ ...featured, cover: featured.detailCover ?? featured.cover }} language={lang} />
      <div className="detail-content" data-stagger-group>
        <DetailBlock title={localText(lang, 'Latar belakang', 'Background')} paragraphs={[featured.problem[lang]]} />
        <DetailBlock title={localText(lang, 'Solusi', 'Solution')} paragraphs={[featured.solution[lang]]} />
        <section className="detail-block" data-spotlight>
          <h2>{localText(lang, 'Fitur utama', 'Main features')}</h2>
          <ul className="detail-features">
            {featured.features.map((feature) => <li key={feature.en}><Check size={17} aria-hidden="true" />{feature[lang]}</li>)}
          </ul>
        </section>
        <section className="detail-block" data-spotlight>
          <h2>{localText(lang, 'Arsitektur sistem', 'System architecture')}</h2>
          <ol className="architecture-flow">
            {featured.architecture.map((layer, index) => <li key={layer}>{layer}{index < featured.architecture.length - 1 && <ArrowRight size={18} aria-hidden="true" />}</li>)}
          </ol>
        </section>
        <DetailBlock title={localText(lang, 'Tantangan teknis', 'Engineering challenge')} paragraphs={[featured.challenge[lang]]} />
        <section className="detail-block" data-spotlight>
          <h2>{localText(lang, 'Status proyek', 'Project status')}</h2>
          <p>{featured.status[lang]}</p>
          <ExternalLink href={repo + '/tree/' + featured.revision}>{localText(lang, 'Revisi yang ditinjau', 'Reviewed revision')} <code>{featured.revision.slice(0, 7)}</code></ExternalLink>
        </section>
        <Link className="next-project surface" data-spotlight href={projectPath(lang, next.slug)}>
          <span><small className="mono">{localText(lang, 'PROYEK BERIKUTNYA', 'NEXT PROJECT')}</small><strong>{next.title}</strong></span>
          <ArrowUpRight size={28} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
