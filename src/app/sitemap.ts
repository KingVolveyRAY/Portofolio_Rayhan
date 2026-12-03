import type { MetadataRoute } from 'next';
import { featuredProjects, projectPath } from '@/data/featured-projects';
import { languages } from '@/data/portfolio';
import { siteUrl } from '@/lib/site-metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const localized = (id: string, en: string) =>
    languages.map((language) => ({
      url: base + (language === 'id' ? id : en),
      alternates: { languages: { id: base + id, en: base + en } },
    }));

  return [
    ...localized('/id', '/en'),
    ...localized(projectPath('id'), projectPath('en')),
    ...localized('/id/layanan', '/en/services'),
    ...localized('/id/cv', '/en/cv'),
    ...featuredProjects.flatMap(({ slug }) => localized(projectPath('id', slug), projectPath('en', slug))),
  ];
}
