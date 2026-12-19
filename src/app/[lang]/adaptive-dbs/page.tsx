import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/adaptive-dbs';

export async function generateMetadata({ params }: PageProps<'/[lang]/adaptive-dbs'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/adaptive-dbs', lang) };
}

export default async function AdaptiveDbsPage({ params }: PageProps<'/[lang]/adaptive-dbs'>) {
    const lang = await pageLocale(params);
    return <TopicPage t={text[lang]} />;
}
