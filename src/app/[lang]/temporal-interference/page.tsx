import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/temporal-interference';

export async function generateMetadata({ params }: PageProps<'/[lang]/temporal-interference'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/temporal-interference', lang) };
}

export default async function TemporalInterferencePage({ params }: PageProps<'/[lang]/temporal-interference'>) {
    const lang = await pageLocale(params);
    return <TopicPage t={text[lang]} />;
}
