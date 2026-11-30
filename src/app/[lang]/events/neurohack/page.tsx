import type { Metadata } from 'next';
import FlagshipEventPage from '@/components/FlagshipEventPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text, { NEUROHACK_PATH } from '@/i18n/pages/flagship';

type Props = PageProps<'/[lang]/events/neurohack'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang].neurohack;
    return { title: t.title, description: t.description, alternates: alternatesFor(NEUROHACK_PATH, lang) };
}

export default async function NeuroHackPage({ params }: Props) {
    const lang = await pageLocale(params);
    return <FlagshipEventPage lang={lang} event="neurohack" />;
}
