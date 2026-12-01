import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { fetchFeeds } from '@/lib/rss';
import { formatDistanceToNow } from 'date-fns';
import { fr as frLocale } from 'date-fns/locale';
import { ArrowRight } from 'lucide-react';
import Link from '@/components/LocaleLink';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/content-lab';

export async function generateMetadata({ params }: PageProps<'/[lang]/blog'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.blogTitle, description: t.blogSubtitle, alternates: alternatesFor('/blog', lang) };
}

export const revalidate = 3600; // refresh hourly

const CONTENT_LAB_FEED = [
    { name: 'NeuroTechX Content Lab', type: 'blog' as const, url: 'https://medium.com/feed/neurotechx' },
];

export default async function BlogPage({ params }: PageProps<'/[lang]/blog'>) {
    const lang = await pageLocale(params);
    const t = text[lang];
    const fr = lang === 'fr';
    const articles = (await fetchFeeds(CONTENT_LAB_FEED))
        .filter((a) => a?.title && a.pubDate && a.link !== '#')
        .slice(0, 12);

    return (
        <div className="container py-12">
            <PageHeader title={t.blogTitle} subtitle={t.blogSubtitle} />

            <Link href="/content-lab#get-involved" className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-neuro-accent hover:underline">
                {t.blogContribute} <ArrowRight aria-hidden="true" width={15} height={15} />
            </Link>

            {articles.length === 0 ? (
                <p className="text-muted-foreground">
                    {t.blogEmpty}
                </p>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((a) => (
                        <a
                            key={a.id}
                            href={a.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-1)] transition hover:border-neuro-accent hover:-translate-y-0.5"
                        >
                            <div className="aspect-[16/9] overflow-hidden border-b border-[var(--border)] bg-[var(--surface-2)]">
                                {a.image ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={a.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_70%_30%,rgba(34,211,238,0.18),transparent_60%)]">
                                        <span className="font-display text-2xl text-[var(--border-strong)]">NTX</span>
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-1 flex-col p-6">
                                <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                                    {a.author && <span className="font-medium text-foreground/80">{a.author}</span>}
                                    {a.author && <span>·</span>}
                                    <time dateTime={a.pubDate}>{formatDistanceToNow(new Date(a.pubDate), { addSuffix: true, locale: fr ? frLocale : undefined })}</time>
                                </div>
                                <h2 lang={fr ? 'en' : undefined} className="mb-2 line-clamp-2 text-lg font-bold leading-snug group-hover:text-neuro-accent transition-colors">
                                    {a.title}
                                </h2>
                                {a.contentSnippet && (
                                    <p lang={fr ? 'en' : undefined} className="line-clamp-3 flex-1 text-sm text-muted-foreground">
                                        {a.contentSnippet.replace(/<[^>]*>?/gm, '').trim()}
                                    </p>
                                )}
                                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-neuro-accent">
                                    {t.readOnMedium} <ArrowRight aria-hidden="true" width={15} height={15} />
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            )}

            <div className="mt-10">
                <a href="https://medium.com/neurotechx" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-neuro-accent px-6 py-3 font-bold text-[var(--background)] shadow-glow transition hover:brightness-110">
                    {t.readAllOnMedium} <ArrowRight aria-hidden="true" width={17} height={17} />
                </a>
            </div>
        </div>
    );
}
