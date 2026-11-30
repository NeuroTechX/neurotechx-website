import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Link from '@/components/LocaleLink';
import PageHeader from '@/components/PageHeader';
import type { Locale } from '@/i18n/routes';
import type { LocalizedChapterPage } from '@/lib/chapter-pages';

const DATE_FORMAT: Record<Locale, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }),
  fr: new Intl.DateTimeFormat('fr-CA', { dateStyle: 'long', timeZone: 'UTC' }),
};

const LABELS: Record<
  Locale,
  { allChapters: string; about: string; news: string; getInvolved: string }
> = {
  en: {
    allChapters: 'All chapters',
    about: 'About the chapter',
    news: 'Local news',
    getInvolved: 'Get involved',
  },
  fr: {
    allChapters: 'Toutes les sections',
    about: 'À propos de la section',
    news: 'Actualités locales',
    getInvolved: 'Participer',
  },
};

export default function ChapterPage({
  lang,
  chapter,
}: {
  lang: Locale;
  chapter: LocalizedChapterPage;
}) {
  const ui = LABELS[lang];
  const dateFmt = DATE_FORMAT[lang];

  return (
    <div className="container py-12">
      <Link
        href="/community#chapters"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-neuro-accent hover:underline"
      >
        <ArrowLeft size={16} /> {ui.allChapters}
      </Link>
      <PageHeader
        eyebrow={chapter.location}
        title={chapter.name}
        subtitle={chapter.description}
      />

      <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-10">
          <section aria-labelledby="chapter-about">
            <h2 id="chapter-about" className="mb-4 text-2xl font-bold">
              {ui.about}
            </h2>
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
              <h2 id="chapter-news" className="text-2xl font-bold">
                {ui.news}
              </h2>
              {chapter.posts.map((post) => (
                <article key={`${post.date}-${post.title}`} className="card space-y-3 p-5">
                  <time dateTime={post.date} className="text-sm text-muted-foreground">
                    {dateFmt.format(new Date(post.date))}
                  </time>
                  <h3 className="text-lg font-bold">{post.title}</h3>
                  {post.paragraphs.map((paragraph, index) => (
                    <p key={index} className="text-sm leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </section>
          )}
        </div>

        <aside className="card space-y-5 p-5">
          <h2 className="text-xl font-bold">{ui.getInvolved}</h2>
          <ul className="space-y-3 text-sm font-semibold text-neuro-accent">
            {chapter.links.map(({ href, label }) => (
              <li key={`${href}-${label}`}>
                <a
                  className="inline-flex items-center gap-1 hover:underline"
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                >
                  {label} <ArrowUpRight size={15} />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
