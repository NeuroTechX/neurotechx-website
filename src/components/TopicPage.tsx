import { ArrowUpRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Link from '@/components/LocaleLink';

// One layout for the topic pages (focused ultrasound and those that follow): a header, an
// overview box, sections of longer entries with several links, then grids of short cards.

type TopicLink = { label: string; href: string };
type Entry = { name: string; by: string; text: string; links: TopicLink[] };
type Card = { name: string; href: string; text: string };

export type TopicText = {
    title: string;
    description: string;
    eyebrow: string;
    subtitle: string;
    overview: { title: string; body: string[]; links: TopicLink[] };
    // An empty `intro` shows no paragraph under the section title.
    entrySections: { title: string; intro: string; items: Entry[] }[];
    cardSections: { title: string; intro: string; items: Card[] }[];
    missing: string;
};

const linkClass = 'inline-flex items-center gap-1 text-sm font-semibold text-neuro-accent hover:underline';

// A link out, or to a page of this site when the address starts with "/".
function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
    return href.startsWith('/') ? (
        <Link href={href} className={linkClass}>{children}</Link>
    ) : (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {children} <ArrowUpRight width={14} height={14} aria-hidden />
        </a>
    );
}

function Links({ links }: { links: TopicLink[] }) {
    return (
        <div className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((l) => <TextLink key={l.href} href={l.href}>{l.label}</TextLink>)}
        </div>
    );
}

function SectionHeading({ title, intro }: { title: string; intro: string }) {
    return (
        <>
            <h2 className={`${intro ? 'mb-3' : 'mb-6'} text-2xl md:text-3xl font-bold`}>{title}</h2>
            {intro && <p className="mb-6 max-w-3xl text-muted-foreground">{intro}</p>}
        </>
    );
}

function CardLink({ item }: { item: Card }) {
    const title = <h3 className="mb-2 font-bold group-hover:text-neuro-accent">{item.name}</h3>;
    const body = <p className="text-sm text-muted-foreground">{item.text}</p>;
    const className = 'group block rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-5 transition hover:border-neuro-accent';
    return item.href.startsWith('/') ? (
        <Link href={item.href} className={className}>{title}{body}</Link>
    ) : (
        <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>{title}{body}</a>
    );
}

export default function TopicPage({ t }: { t: TopicText }) {
    return (
        <div className="container py-12">
            <PageHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

            <section className="max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
                <h2 className="mb-3 text-2xl font-bold">{t.overview.title}</h2>
                {t.overview.body.map((p) => <p key={p} className="mb-4 text-muted-foreground">{p}</p>)}
                <Links links={t.overview.links} />
            </section>

            {t.entrySections.map((s) => (
                <section key={s.title} className="mt-16">
                    <SectionHeading title={s.title} intro={s.intro} />
                    <div className="grid gap-6 md:grid-cols-2">
                        {s.items.map((r) => (
                            <article key={r.name} className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
                                <h3 className="text-xl font-bold">{r.name}</h3>
                                <p className="mb-3 text-sm text-muted-foreground">{r.by}</p>
                                <p className="mb-4 flex-1 text-muted-foreground">{r.text}</p>
                                <Links links={r.links} />
                            </article>
                        ))}
                    </div>
                </section>
            ))}

            {t.cardSections.map((s) => (
                <section key={s.title} className="mt-16">
                    <SectionHeading title={s.title} intro={s.intro} />
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {s.items.map((item) => <CardLink key={item.name} item={item} />)}
                    </div>
                </section>
            ))}

            <p className="mt-12 text-muted-foreground">
                {t.missing}{' '}
                <a className="text-neuro-accent underline" href="mailto:info@neurotechx.org">info@neurotechx.org</a>.
            </p>
        </div>
    );
}
