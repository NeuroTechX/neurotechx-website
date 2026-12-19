import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/tms';

export async function generateMetadata({ params }: PageProps<'/[lang]/tms'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/tms', lang) };
}

export default async function TmsPage({ params }: PageProps<'/[lang]/tms'>) {
    const lang = await pageLocale(params);
    return <TopicPage t={text[lang]} />;
}
