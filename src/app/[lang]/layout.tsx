import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { portfolioFonts } from '@/app/fonts';
import { SiteHeader } from '@/components/portfolio/SiteHeader';
import { SiteFooter } from '@/components/portfolio/Sections';
import { PortfolioMotion } from '@/components/portfolio/PortfolioMotion';
import { isLanguage, languages, profile } from '@/data/portfolio';
import { siteMetadata } from '@/lib/site-metadata';
import '../portfolio.css';

const bootTheme = "try { const theme = localStorage.getItem('rayhan_portfolio_theme'); if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme; } catch {}";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return siteMetadata(lang, { id: '/id', en: '/en' }, profile.name + ' | Portfolio', profile.description[lang]);
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <html lang={lang} data-theme="dark" className={portfolioFonts} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: bootTheme }} /></head>
      <body id="top">
        <SiteHeader language={lang} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter language={lang} />
        <PortfolioMotion />
      </body>
    </html>
  );
}
