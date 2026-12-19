import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/neurorights';

export async function generateMetadata({ params }: PageProps<'/[lang]/neurorights'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/neurorights', lang) };
}

export default async function NeurorightsPage({ params }: PageProps<'/[lang]/neurorights'>) {
    const lang = await pageLocale(params);
    return <TopicPage t={text[lang]} />;
}
