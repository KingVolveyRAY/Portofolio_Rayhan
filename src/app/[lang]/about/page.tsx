import { notFound, redirect } from 'next/navigation';
import { isLanguage } from '@/data/portfolio';

export default async function AboutRoute({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  redirect('/' + lang + '#about');
}
