import type { Metadata } from 'next';
import { profile } from '@/data/portfolio';
import type { Language } from '@/types';

const fallback = 'https://portofoliorayhan-two.vercel.app';

export function siteUrl() {
  const configured = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : fallback);
  try {
    const url = new URL(configured);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.origin : fallback;
  } catch {
    return fallback;
  }
}

export function siteMetadata(language: Language, paths: Record<Language, string>, title: string, description: string): Metadata {
  const locale = language === 'id' ? 'id_ID' : 'en_US';
  return {
    metadataBase: new URL(siteUrl()),
    title,
    description,
    alternates: { canonical: paths[language], languages: { id: paths.id, en: paths.en, 'x-default': paths.id } },
    openGraph: {
      title,
      description,
      url: paths[language],
      type: 'website',
      locale,
      alternateLocale: language === 'id' ? 'en_US' : 'id_ID',
      siteName: profile.name + ' | Portfolio',
      images: [{ url: '/images/og-portfolio.jpg', width: 1200, height: 630, alt: 'Muhammad Rayhan Ramadhan · Portfolio' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/og-portfolio.jpg'] },
  };
}
