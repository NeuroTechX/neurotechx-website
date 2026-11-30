import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ChapterPage from '@/components/ChapterPage';
import { alternatesFor, LOCALES, pageLocale, RSS_ALTERNATE } from '@/i18n';
import { getChapterPage, getChapterSlugs } from '@/lib/chapter-pages';

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getChapterSlugs();
  return LOCALES.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pageLocale(params);
  const { slug } = await params;
  const chapter = getChapterPage(slug, lang);
  if (!chapter) return {};
  const enPath = `/chapters/${slug}`;
  return {
    title: chapter.name,
    description: chapter.description,
    alternates: chapter.hasFrench
      ? alternatesFor(enPath, lang)
      : { canonical: enPath, types: RSS_ALTERNATE },
  };
}

export default async function ChapterSlugPage({ params }: Props) {
  const lang = await pageLocale(params);
  const { slug } = await params;
  const chapter = getChapterPage(slug, lang);
  if (!chapter) notFound();
  return <ChapterPage lang={lang} chapter={chapter} />;
}
