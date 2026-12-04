import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import EventsList from '@/components/EventsList';
import FlagshipEvents from '@/components/FlagshipEvents';
import Link from '@/components/LocaleLink';
import { ArrowRight, Calendar } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import { alternatesFor, pageLocale } from '@/i18n';
import { sortedEvents } from '@/lib/events';
import { eventJsonLd } from '@/lib/structured-data';
import text from '@/i18n/pages/events';

export async function generateMetadata({ params }: PageProps<'/[lang]/events'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/events', lang) };
}

const LUMA = 'https://luma.com/neurotechx';

export default async function EventsPage({ params }: PageProps<'/[lang]/events'>) {
    const lang = await pageLocale(params);
    const t = text[lang];
    // schema.org Event data for upcoming events that have a start date
    const upcoming = sortedEvents()
        .filter((e) => !e.past)
        .flatMap((e) => eventJsonLd(e, lang) ?? []);
    return (
        <div className="container py-12">
            {upcoming.map((data) => <JsonLd key={data.name} data={data} />)}
            <PageHeader eyebrow={t.title} title={t.title} subtitle={t.subtitle} />

            <section className="mb-14">
                <FlagshipEvents lang={lang} />
            </section>

            {/* Prominent Luma calendar CTA */}
            <a
                href={LUMA}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative mb-14 block overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 md:p-10 transition hover:border-neuro-accent"
            >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_50%,rgba(34,211,238,0.16),transparent_60%)]" />
                <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="eyebrow mb-2 flex items-center gap-2">
                            <Calendar className="h-4 w-4" /> {t.lumaEyebrow}
                        </p>
                        <h2 className="mb-2 text-2xl md:text-3xl font-bold group-hover:text-neuro-accent transition-colors">
                            {t.lumaTitle}
                        </h2>
                        <p className="max-w-xl text-muted-foreground">{t.lumaBody}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-neuro-accent px-7 py-4 text-lg font-bold text-[var(--background)] shadow-glow transition group-hover:brightness-110">
                        {t.lumaCta} <ArrowRight width={20} height={20} />
                    </span>
                </div>
            </a>

            {/* Conferences & hackathons calendar */}
            <h2 className="mb-2 text-2xl md:text-3xl font-bold">{t.conferencesTitle}</h2>
            <p className="mb-8 max-w-2xl text-muted-foreground">{t.conferencesBody}</p>
            <EventsList lang={lang} />

            {/* Past NeuroTechX hackathons */}
            <section className="mt-14 max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
                <h2 className="mb-2 text-xl font-bold">{t.pastTitle}</h2>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{t.pastBody}</p>
                <Link href="/about#hackathons" className="inline-flex items-center gap-1.5 text-sm font-semibold text-neuro-accent hover:underline">
                    {t.pastLink} <ArrowRight width={15} height={15} />
                </Link>
            </section>
        </div>
    );
}
