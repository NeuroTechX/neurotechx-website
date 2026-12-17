import type { Metadata } from 'next';
import FlagshipEventPage from '@/components/FlagshipEventPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text, { CNTC_PATH } from '@/i18n/pages/flagship';

type Props = PageProps<'/[lang]/events/california-neurotechnology-conference'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang].cntc;
    return { title: t.title, description: t.description, alternates: alternatesFor(CNTC_PATH, lang) };
}

export default async function CaliforniaConferencePage({ params }: Props) {
    const lang = await pageLocale(params);
    return <FlagshipEventPage lang={lang} event="cntc" />;
}
