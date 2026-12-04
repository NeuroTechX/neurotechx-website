import type { Metadata } from 'next';
import FlagshipEventPage from '@/components/FlagshipEventPage';
import JsonLd from '@/components/JsonLd';
import { alternatesFor, pageLocale } from '@/i18n';
import { sortedEvents } from '@/lib/events';
import { eventJsonLd } from '@/lib/structured-data';
import text, { NEUROHACK_PATH } from '@/i18n/pages/flagship';

type Props = PageProps<'/[lang]/events/neurohack'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang].neurohack;
    return { title: t.title, description: t.description, alternates: alternatesFor(NEUROHACK_PATH, lang) };
}

export default async function NeuroHackPage({ params }: Props) {
    const lang = await pageLocale(params);
    // The next edition, from the events list: the entry that links to this page and is still ahead.
    const next = sortedEvents().find((e) => e.url === NEUROHACK_PATH && !e.past);
    const data = next && eventJsonLd(next, lang, { isAccessibleForFree: true });
    return (
        <>
            {data && <JsonLd data={data} />}
            <FlagshipEventPage lang={lang} event="neurohack" />
        </>
    );
}
