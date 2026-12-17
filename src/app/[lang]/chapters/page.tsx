import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import Link from '@/components/LocaleLink';
import PageHeader from '@/components/PageHeader';
import { CHAPTERS, PAST_CHAPTERS, STATUS_COLOR, cityIn, type Chapter } from '@/lib/chapters';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/chapters';
import community from '@/i18n/pages/community';

export async function generateMetadata({ params }: PageProps<'/[lang]/chapters'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/chapters', lang) };
}

// One entry per chapter in src/lib/chapters.ts, the same list the Community page uses.
export default async function ChaptersPage({ params }: PageProps<'/[lang]/chapters'>) {
    const lang = await pageLocale(params);
    const t = text[lang];
    const status = community[lang].chapters.status;
    const current = CHAPTERS.filter((c) => c.status !== 'inactive');
    const inactive = CHAPTERS.filter((c) => c.status === 'inactive');

    const card = (c: Chapter) => (
        <div key={c.name} className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{cityIn(c.city, lang)}</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <span className="h-2 w-2 rounded-full" style={{ background: STATUS_COLOR[c.status] }} /> {status[c.status]}
                </span>
            </div>
            <h3 className="mb-2 text-lg font-bold leading-snug">{c.name}</h3>
            {c.note && <p className="mb-4 text-sm text-muted-foreground">{(lang === 'fr' && c.fr?.note) || c.note}</p>}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm">
                {c.status === 'inactive' ? (
                    <Link href="/community/start-a-chapter" className="font-semibold text-neuro-accent hover:underline">{t.restart} →</Link>
                ) : (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-neuro-accent hover:underline">
                        {(lang === 'fr' && c.fr?.linkLabel) || c.linkLabel || t.visit} <ArrowUpRight width={15} height={15} />
                    </a>
                )}
                {c.slack && (
                    <span className="rounded bg-[var(--surface-2)] px-2 py-0.5 font-mono text-xs text-muted-foreground">Slack: {c.slack}</span>
                )}
            </div>
        </div>
    );

    return (
        <div className="container py-12">
            <Link href="/community" className="mb-6 inline-block text-sm font-semibold text-neuro-accent hover:underline">{t.back}</Link>
            <PageHeader title={t.title} subtitle={t.subtitle} />

            <section>
                <h2 className="mb-6 text-2xl font-bold">{t.currentTitle}</h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{current.map(card)}</div>
            </section>

            <section className="mt-16">
                <h2 className="mb-2 text-2xl font-bold">{t.pastTitle}</h2>
                <p className="mb-6 max-w-3xl text-muted-foreground">{t.pastLead}</p>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {inactive.map(card)}
                    {PAST_CHAPTERS.map((c) => (
                        <div key={c.name} className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
                            <div className="mb-3 flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{cityIn(c.city, lang)}</span>
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                                    <span className="h-2 w-2 rounded-full" style={{ background: STATUS_COLOR.inactive }} /> {t.past}
                                </span>
                            </div>
                            <h3 className="mb-2 text-lg font-bold leading-snug">{c.name}</h3>
                            {c.note && <p className="text-sm text-muted-foreground">{(lang === 'fr' && c.fr?.note) || c.note}</p>}
                        </div>
                    ))}
                </div>
            </section>

            <section className="mt-16 max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
                <h2 className="mb-2 text-xl font-bold">{t.startTitle}</h2>
                <p className="mb-4 text-muted-foreground">
                    {t.startBody}{' '}
                    <a className="text-neuro-accent underline" href="mailto:chapters@neurotechx.org">chapters@neurotechx.org</a>
                </p>
                <Link href="/community/start-a-chapter" className="font-semibold text-neuro-accent hover:underline">{t.startLink} →</Link>
            </section>
        </div>
    );
}
