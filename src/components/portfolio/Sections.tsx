import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUp, ArrowUpRight, BadgeCheck, CircuitBoard, GraduationCap, Mail, MapPin, Medal, Trophy, UsersRound } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/Icons';
import { certifications } from '@/data/certifications';
import { timelineItems } from '@/data/experience';
import { localText, profile } from '@/data/portfolio';
import type { Language } from '@/types';
import { ContactForm } from './ContactForm';
import { ExternalLink, Monogram, SectionHeading, Tags } from './Primitives';

export function About({ language }: { language: Language }) {
  return (
    <section id="about" className="section container" aria-label={localText(language, 'Tentang saya', 'About me')}>
      <SectionHeading label={localText(language, 'TENTANG SAYA', 'ABOUT ME')} title={localText(language, 'Dari sensor ke antarmuka.', 'From sensors to interfaces.')} />
      <div className="about-grid" data-stagger-group>
        <article className="surface about-intro" data-spotlight>
          <div className="panel-icon"><CircuitBoard size={24} aria-hidden="true" /></div>
          <h3>{localText(language, 'Saya suka mengikuti data dari sumbernya.', 'I like following data to its source.')}</h3>
          <p>{localText(language,
            'Saya mahasiswa Teknik Informatika yang tertarik pada seluruh alur sebuah sistem, mulai dari perakitan perangkat hingga antarmuka yang dipakai orang. Saya juga mengajar robotika dan pernah memimpin klub robotik.',
            'I’m an Informatics Engineering student interested in the entire path through a system, from assembling a device to designing the interface people use. I also mentor students in robotics and have led a robotics club.')}</p>
          <Tags items={['Full Stack', 'IoT', localText(language, 'Robotika', 'Robotics')]} />
        </article>
        <figure className="surface about-photo">
          <Image src={profile.photo} alt={localText(language, 'Potret Muhammad Rayhan Ramadhan', 'Portrait of Muhammad Rayhan Ramadhan')} fill sizes="(max-width: 650px) 92vw, (max-width: 950px) 46vw, 330px" />
          <figcaption><strong>Muhammad Rayhan</strong><span>{localText(language, 'Mahasiswa Teknik Informatika', 'Informatics Engineering student')}</span></figcaption>
        </figure>
        <article className="surface about-school" data-spotlight>
          <GraduationCap size={23} aria-hidden="true" />
          <div><p className="mono">{localText(language, 'PENDIDIKAN', 'EDUCATION')}</p><h3>{profile.school}</h3></div>
        </article>
        <article className="surface about-location" data-spotlight>
          <MapPin size={23} aria-hidden="true" />
          <div><p className="mono">{localText(language, 'BERBASIS DI', 'BASED IN')}</p><h3>{profile.location}</h3></div>
        </article>
      </div>
    </section>
  );
}

const experienceOrder = ['scitech-mentor', 'himti-uin', 'imala', 'uin-jakarta', 'mandala-robotics'];

export function Experience({ language }: { language: Language }) {
  const experiences = experienceOrder.flatMap((id) => timelineItems.filter((item) => item.id === id));

  return (
    <section className="section container" id="experience" aria-label={localText(language, 'Pengalaman', 'Experience')}>
      <SectionHeading
        label={localText(language, 'PENGALAMAN', 'EXPERIENCE')}
        title={localText(language, 'Mengajar, memimpin, membangun.', 'Teaching, leading, building.')}
        description={localText(language, 'Dari laboratorium robotika hingga organisasi kampus.', 'From the robotics lab to campus organizations.')}
      />
      <div className="timeline-shell">
        <span className="timeline-progress" aria-hidden="true" />
        <ol className="timeline">
          {experiences.map((entry) => (
            <li key={entry.id} data-reveal>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-date mono">{entry.period[language]}</div>
              <article className="timeline-entry" data-spotlight>
                <h3>{entry.role[language]}</h3>
                <p className="timeline-institution">{entry.institution}</p>
                <p>{entry.description[language]}</p>
                <Tags items={entry.tags ?? []} />
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Achievements({ language }: { language: Language }) {
  const records = timelineItems.filter((item) => item.type === 'certificate');
  const ordered = [...records.filter((item) => item.id.startsWith('comp-')), ...records.filter((item) => item.id.startsWith('cert-'))];
  return (
    <section className="section section-compact container" id="achievements" aria-label={localText(language, 'Pencapaian', 'Achievements')}>
      <SectionHeading title={localText(language, 'Pencapaian & pelatihan.', 'Achievements & training.')} />
      <ul className="achievement-grid" data-stagger-group>
        {ordered.map((entry) => {
          const Icon = entry.id === 'comp-arck' ? Medal : entry.id.startsWith('comp-') ? Trophy : UsersRound;
          return (
            <li className="surface achievement" key={entry.id} data-spotlight>
              <div><span className="panel-icon"><Icon size={21} aria-hidden="true" /></span><span className="mono">{entry.period[language]}</span></div>
              <h3>{entry.role[language]}</h3>
              <p>{entry.institution}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Certifications({ language }: { language: Language }) {
  const title = localText(language, 'Lisensi dan sertifikasi', 'Licenses and certifications');
  const formatter = new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const formatMonth = (date: string) => formatter.format(new Date(date + '-01T00:00:00Z'));

  return (
    <section className="section section-compact container" id="certifications" aria-label={title}>
      <div className="section-heading-row">
        <SectionHeading title={title} />
        <ExternalLink href={profile.linkedin} className="button button-secondary">
          <LinkedinIcon />{localText(language, 'Lihat di LinkedIn', 'View on LinkedIn')}
        </ExternalLink>
      </div>
      <ul className="certification-grid" data-stagger-group>
        {certifications.map(({ title, issuer, topic, issued, expires, credentialUrl }) => (
          <li className="surface certification" key={title} data-spotlight>
            <div className="certification-meta">
              <span className="panel-icon"><BadgeCheck size={21} aria-hidden="true" /></span>
              <span className="mono">{topic[language]}</span>
            </div>
            <h3>{title}</h3>
            <p className="certification-issuer">{issuer}</p>
            <p className="certification-dates">
              {localText(language, 'Diterbitkan', 'Issued')} <time dateTime={issued}>{formatMonth(issued)}</time>
              {expires && (
                <span>{localText(language, 'Berlaku hingga', 'Valid until')} <time dateTime={expires}>{formatMonth(expires)}</time></span>
              )}
            </p>
            {credentialUrl && (
              <ExternalLink href={credentialUrl}>
                <span>{localText(language, 'Lihat kredensial', 'View credential')}<span className="sr-only">: {title}</span></span>
              </ExternalLink>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Contact({ language, canSend, email, whatsapp }: { language: Language; canSend: boolean; email: string; whatsapp: string }) {
  return (
    <section className="section contact-section" aria-labelledby="contact-title" id="contact">
      <div className="container">
        <div className={'contact-panel' + (canSend ? ' contact-panel-form' : '')} data-reveal>
          <div className="contact-copy">
            <p className="eyebrow">{localText(language, 'KONTAK', 'CONTACT')}</p>
            <h2 id="contact-title">{localText(language, 'Mari membangun sesuatu yang berarti.', 'Let’s build something meaningful.')}</h2>
            <p>{localText(language, 'Punya proyek, pertanyaan, atau ide kolaborasi? Ceritakan lewat email.', 'Have a project, question, or idea for a collaboration? Tell me about it by email.')}</p>
            <div className="contact-actions">
              <a href={'mailto:' + email} className="button button-primary" data-magnet><Mail size={18} aria-hidden="true" />{localText(language, 'Kirim email', 'Send an email')}<ArrowUpRight size={17} aria-hidden="true" /></a>
              <a href={profile.github} className="button button-secondary" target="_blank" rel="noopener noreferrer" data-magnet><GithubIcon />GitHub</a>
              <a href={profile.linkedin} className="button button-secondary" target="_blank" rel="noopener noreferrer" data-magnet><LinkedinIcon />LinkedIn</a>
              <a href={whatsapp} className="button button-secondary" target="_blank" rel="noopener noreferrer" data-magnet><WhatsAppIcon />WhatsApp</a>
            </div>
            <a className="contact-email" href={'mailto:' + email}>{email}</a>
          </div>
          {canSend && <ContactForm language={language} />}
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ language }: { language: Language }) {
  const home = '/' + language;
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <Link className="brand footer-brand" href={home + '#home'}><Monogram /><span>Rayhan<span className="brand-dot">.</span></span></Link>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <nav aria-label={localText(language, 'Tautan footer', 'Footer links')}>
          <Link href={home + '#projects'}>{localText(language, 'Proyek', 'Projects')}</Link>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
        <a href="#top" className="back-to-top" data-magnet aria-label={localText(language, 'Kembali ke atas', 'Back to top')} title={localText(language, 'Kembali ke atas', 'Back to top')}><ArrowUp aria-hidden="true" size={18} /></a>
      </div>
    </footer>
  );
}

export function MoreProjectsLink({ href, language }: { href: string; language: Language }) {
  return <Link href={href} className="button button-secondary" data-magnet>{localText(language, 'Lihat galeri proyek', 'View project gallery')}<ArrowRight size={18} aria-hidden="true" /></Link>;
}
