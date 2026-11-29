import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import ChapterPage from '@/components/ChapterPage';
import chapter from '@/content/chapters/salt-lake-city.json';

const title = 'Salt Lake City Chapter';
const description = 'Meet the NeuroTechX community for neurotechnology and neuroengineering in Utah.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/chapters/salt-lake-city', types: { 'application/rss+xml': '/feed.xml' } },
};

export default function SaltLakeCityPage() {
  return (
    <ChapterPage name="NeurotechSLC" title={title} description={description} chapter={chapter}>
      <div>
        <h2 className="mb-2 text-xl font-bold">Join NeurotechSLC</h2>
        <p className="text-sm text-muted-foreground">Get local event updates in the chapter newsletter or join the NeuroTechX Slack to meet other members.</p>
      </div>
      <div className="flex flex-col items-start gap-3 text-sm font-semibold text-neuro-accent">
        <a className="inline-flex items-center gap-1 hover:underline" href={chapter.newsletter}>Sign up for the local newsletter <ArrowUpRight size={15} /></a>
        <a className="inline-flex items-center gap-1 hover:underline" href={chapter.slack}>Join the NeuroTechX Slack <ArrowUpRight size={15} /></a>
      </div>
      <div className="border-t border-[var(--border)] pt-4">
        <h2 className="mb-2 font-bold">Contact the chapter</h2>
        <a className="break-words text-sm text-neuro-accent hover:underline" href={`mailto:${chapter.contact}`}>{chapter.contact}</a>
      </div>
    </ChapterPage>
  );
}
