import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import ChapterPage from '@/components/ChapterPage';
import chapter from '@/content/chapters/san-francisco.json';
import { RSS_ALTERNATE } from '@/i18n';

export const metadata: Metadata = {
  title: chapter.name,
  description: chapter.description,
  alternates: { canonical: '/chapters/san-francisco', types: RSS_ALTERNATE },
};

export default function SanFranciscoPage() {
  return (
    <ChapterPage name={chapter.location} title={chapter.name} description={chapter.description} chapter={chapter}>
      <h2 className="text-xl font-bold">Get involved</h2>
      <ul className="space-y-3 text-sm font-semibold text-neuro-accent">
        {chapter.links.map(({ href, label }) => (
          <li key={href}>
            <a className="inline-flex items-center gap-1 hover:underline" href={href}>{label} <ArrowUpRight size={15} /></a>
          </li>
        ))}
      </ul>
    </ChapterPage>
  );
}
