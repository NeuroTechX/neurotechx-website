import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Link from '@/components/LocaleLink';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/neuroai';

export async function generateMetadata({ params }: PageProps<'/[lang]/neuroai'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/neuroai', lang) };
}

type Item = { name: string; href: string; text: string };

const linkClass = 'inline-flex items-center gap-1 text-sm font-semibold text-neuro-accent hover:underline';

function External({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {children} <ArrowUpRight width={14} height={14} aria-hidden />
        </a>
    );
}

// A card whose title links out, or to a page of this site when the address starts with "/".
function Card({ item }: { item: Item }) {
    const title = <h3 className="mb-2 font-bold group-hover:text-neuro-accent">{item.name}</h3>;
    const body = <p className="text-sm text-muted-foreground">{item.text}</p>;
    const className = 'group block rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-5 transition hover:border-neuro-accent';
    return item.href.startsWith('/') ? (
        <Link href={item.href} className={className}>{title}{body}</Link>
    ) : (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>{title}{body}</a>
    );
}

function Grid({ title, intro, items }: { title: string; intro?: string; items: Item[] }) {
    return (
        <section className="mt-16">
            <h2 className={`${intro ? 'mb-3' : 'mb-6'} text-2xl md:text-3xl font-bold`}>{title}</h2>
            {intro && <p className="mb-6 max-w-3xl text-muted-foreground">{intro}</p>}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => <Card key={item.name} item={item} />)}
            </div>
        </section>
    );
}

export default async function NeuroAIPage({ params }: PageProps<'/[lang]/neuroai'>) {
    const lang = await pageLocale(params);
    const t = text[lang];

    return (
        <div className="container py-12">
            <PageHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

            <section className="max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
                <h2 className="mb-3 text-2xl font-bold">{t.mainTitle}</h2>
                <p className="mb-4 text-muted-foreground">{t.mainBody}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {t.mainLinks.map((l) => <External key={l.href} href={l.href}>{l.label}</External>)}
                </div>
            </section>

            <section className="mt-16">
                <h2 className="mb-6 text-2xl md:text-3xl font-bold">{t.roadmapsTitle}</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {t.roadmaps.map((r) => (
                        <article key={r.name} className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
                            <h3 className="text-xl font-bold" lang="en">{r.name}</h3>
                            <p className="mb-3 text-sm text-muted-foreground">{r.by}</p>
                            <p className="mb-4 flex-1 text-muted-foreground">{r.text}</p>
                            <div className="flex flex-wrap gap-x-5 gap-y-2">
                                {r.links.map((l) => <External key={l.href} href={l.href}>{l.label}</External>)}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="mt-16">
                <h2 className="mb-6 text-2xl md:text-3xl font-bold">{t.talksTitle}</h2>
                <div className="grid gap-6 md:grid-cols-2">
                    {t.talks.map((r) => (
                        <article key={r.name} className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
                            <h3 className="text-xl font-bold">{r.name}</h3>
                            <p className="mb-3 text-sm text-muted-foreground">{r.by}</p>
                            <p className="mb-4 flex-1 text-muted-foreground">{r.text}</p>
                            <div className="flex flex-wrap gap-x-5 gap-y-2">
                                {r.links.map((l) => <External key={l.href} href={l.href}>{l.label}</External>)}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <Grid title={t.labTitle} intro={t.labIntro} items={t.lab} />
            <Grid title={t.toolsTitle} items={t.tools} />
            <Grid title={t.dataTitle} items={t.data} />
            <Grid title={t.oursTitle} items={t.ours} />

            <p className="mt-12 text-muted-foreground">
                {t.missing}{' '}
                <a className="text-neuro-accent underline" href="mailto:info@neurotechx.org">info@neurotechx.org</a>.
            </p>
        </div>
    );
}
