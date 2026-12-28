import { notFound } from 'next/navigation';
import { GitHubPanel } from '@/components/portfolio/GitHubPanel';
import { Hero } from '@/components/portfolio/Hero';
import { SectionHeading } from '@/components/portfolio/Primitives';
import { About, Achievements, Certifications, Contact, Experience, MoreProjectsLink } from '@/components/portfolio/Sections';
import { Showcase } from '@/components/portfolio/Showcase';
import { Skills } from '@/components/portfolio/Skills';
import { projectPath } from '@/data/featured-projects';
import { isLanguage, localText, profile } from '@/data/portfolio';
import { getContactSettings } from '@/lib/contact-settings';
import { siteUrl } from '@/lib/site-metadata';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const { email, smtp, whatsapp } = getContactSettings();
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: siteUrl() + '/' + lang,
    image: siteUrl() + profile.photo,
    sameAs: [profile.github, profile.linkedin],
    affiliation: { '@type': 'CollegeOrUniversity', name: profile.school },
    knowsAbout: ['Web Development', 'Game Development', 'Motion Video Automation', 'Internet of Things', 'Robotics'],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
      <Hero language={lang} />
      <About language={lang} />
      <section className="section projects-section" id="projects" aria-label={localText(lang, 'Proyek pilihan', 'Selected projects')}>
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading label={localText(lang, 'PROYEK PILIHAN', 'SELECTED WORK')} title={localText(lang, 'Dari ide ke sistem.', 'From ideas to systems.')} description={localText(lang, 'Studi kasus aplikasi web, game, animasi video, seluler, IoT, dan robotika.', 'Case studies in web apps, games, animation studio tools, mobile apps, IoT, and robotics.')} />
            <MoreProjectsLink href={projectPath(lang)} language={lang} />
          </div>
          <Showcase language={lang} />
        </div>
      </section>
      <section className="section container" id="skills" aria-label={localText(lang, 'Keahlian teknis', 'Technical skills')}>
        <SectionHeading label={localText(lang, 'KEAHLIAN', 'TOOLKIT')} title={localText(lang, 'Ekosistem teknologi.', 'A connected toolkit.')} description={localText(lang, 'Teknologi yang saya gunakan untuk membangun antarmuka, layanan, dan perangkat.', 'Technologies I use to build interfaces, services, and devices.')} />
        <Skills language={lang} />
      </section>
      <section className="section section-compact container" id="github" aria-label={localText(lang, 'Aktivitas GitHub', 'GitHub activity')}>
        <SectionHeading title={localText(lang, 'Aktivitas GitHub.', 'GitHub activity.')} />
        <GitHubPanel language={lang} />
      </section>
      <Experience language={lang} />
      <Achievements language={lang} />
      <Certifications language={lang} />
      <Contact language={lang} canSend={Boolean(smtp)} email={email} whatsapp={whatsapp} />
    </>
  );
}
