import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { services, workflowSteps } from '@/data/services';
import { isLanguage, localText } from '@/data/portfolio';
import { siteMetadata } from '@/lib/site-metadata';
import { SplitWords, Tags } from './Primitives';

type Params = { params: Promise<{ lang: string }> };

export async function servicesMetadata({ params }: Params) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return siteMetadata(lang, { id: '/id/layanan', en: '/en/services' },
    localText(lang, 'Layanan | Rayhan', 'Services | Rayhan'), localText(lang, 'Kolaborasi pengembangan web dan sistem IoT.', 'Web development and IoT collaboration.'));
}

export async function ServicesPage({ params }: Params) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return (
    <div className="container subpage">
      <div className="subpage-intro">
        <Link className="text-link back-link" href={'/' + lang}><ArrowLeft size={17} aria-hidden="true" />{localText(lang, 'Beranda', 'Home')}</Link>
        <h1><SplitWords text={localText(lang, 'Ruang kolaborasi.', 'Work together.')} /></h1>
        <p>{localText(lang, 'Pengembangan aplikasi web, integrasi sistem IoT, dan mentoring robotika.', 'Web development, IoT systems integration, and robotics mentoring.')}</p>
      </div>
      <div className="services-list" data-stagger-group>
        {services.map((service) => <article key={service.id} className="surface service-card" data-spotlight>
          <h2>{service.title[lang]}</h2>
          <p>{service.description[lang]}</p>
          <ul className="service-deliverables">{service.deliverables[lang].map((item) => <li key={item}>{item}</li>)}</ul>
          <Tags items={service.techStack} />
        </article>)}
      </div>
      <section className="detail-block services-steps" data-reveal>
        <h2>{localText(lang, 'Alur kerja', 'Workflow')}</h2>
        <ol>{workflowSteps.map((step) => <li key={step.step}><h3>{step.title[lang]}</h3><p>{step.description[lang]}</p></li>)}</ol>
      </section>
      <Link href={'/' + lang + '#contact'} className="button button-primary" data-magnet>{localText(lang, 'Diskusikan ide', 'Discuss an idea')}<ArrowUpRight size={17} aria-hidden="true" /></Link>
    </div>
  );
}
