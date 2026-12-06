import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Link from '@/components/LocaleLink';
import RoomSchedule from '@/components/RoomSchedule';
import { ROOMS, roomUrl } from '@/data/rooms';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/rooms';

export async function generateMetadata({ params }: PageProps<'/[lang]/rooms'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/rooms', lang) };
}

export default async function RoomsPage({ params }: PageProps<'/[lang]/rooms'>) {
    const lang = await pageLocale(params);
    const t = text[lang];

    return (
        <div className="container py-12">
            <PageHeader eyebrow={t.eyebrow} title={t.heading} subtitle={t.subtitle} />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {ROOMS.map((room) => {
                    const r: { name: string; text: string; when?: string } = t.rooms[room.id];
                    return (
                        <div key={room.id} className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
                            <h2 className="mb-2 text-xl font-bold">{r.name}</h2>
                            <p className="flex-1 text-sm text-muted-foreground">{r.text}</p>
                            <div className="mt-4 min-h-[2.75rem]">
                                {room.weekly && r.when && (
                                    <RoomSchedule slot={room.weekly} lang={lang} fallback={r.when} localLabel={t.yourTime} />
                                )}
                                {room.id === 'asiaPacific' && (
                                    <p className="text-sm font-semibold">{t.timeToCome}</p>
                                )}
                            </div>
                            <a
                                href={roomUrl(room)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-neuro-accent px-5 py-2.5 font-bold text-[var(--background)] shadow-glow transition hover:brightness-110"
                            >
                                {t.enter} <ArrowUpRight width={17} height={17} aria-hidden />
                                <span className="sr-only">: {r.name} ({t.opensNewTab})</span>
                            </a>
                        </div>
                    );
                })}
            </div>

            <section className="mt-16">
                <h2 className="mb-6 text-2xl md:text-3xl font-bold">{t.howTitle}</h2>
                <div className="grid gap-6 md:grid-cols-3">
                    {t.how.map((h) => (
                        <div key={h.title}>
                            <h3 className="mb-1 font-bold">{h.title}</h3>
                            <p className="text-sm text-muted-foreground">{h.text}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-8 text-sm text-muted-foreground">
                    <Link href="/code-of-conduct" className="font-semibold text-neuro-accent hover:underline">{t.conduct}</Link>
                    {' · '}
                    {t.credit}{' '}
                    <a className="text-neuro-accent underline" href="https://brain-web.github.io/" target="_blank" rel="noopener noreferrer">BrainWeb</a>
                    {t.creditAfter}
                </p>
            </section>
        </div>
    );
}
