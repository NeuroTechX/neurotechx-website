import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Link from '@/components/LocaleLink';
import PageHeader from '@/components/PageHeader';
import chapter from '@/content/chapters/salt-lake-city.json';

const title = 'Salt Lake City Chapter';
const description = 'Meet the NeuroTechX community for neurotechnology and neuroengineering in Utah.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/chapters/salt-lake-city', types: { 'application/rss+xml': '/feed.xml' } },
};

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export default function SaltLakeCityPage() {
  return (
    <div className="container py-12">
      <Link href="/community#chapters" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-neuro-accent hover:underline">
        <ArrowLeft size={16} /> All chapters
      </Link>
      <PageHeader eyebrow="NeurotechSLC" title={title} subtitle={description} />

      <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-10">
          <section aria-labelledby="chapter-about">
            <h2 id="chapter-about" className="mb-4 text-2xl font-bold">About the chapter</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {chapter.sections.map(({ title, body }) => (
                <div key={title} className="card p-5">
                  <h3 className="mb-2 text-lg font-bold">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </section>

          {chapter.posts.length > 0 && (
            <section aria-labelledby="chapter-news" className="space-y-4">
              <h2 id="chapter-news" className="text-2xl font-bold">Local news</h2>
              {chapter.posts.map((post) => (
                <article key={`${post.date}-${post.title}`} className="card space-y-3 p-5">
                  <time dateTime={post.date} className="text-sm text-muted-foreground">{dateFormat.format(new Date(post.date))}</time>
                  <h3 className="text-lg font-bold">{post.title}</h3>
                  {post.paragraphs.map((paragraph, index) => <p key={index} className="text-sm leading-relaxed">{paragraph}</p>)}
                </article>
              ))}
            </section>
          )}
        </div>

        <aside className="card space-y-5 p-5">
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
        </aside>
      </div>
    </div>
  );
}
