import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/biological-computing';

export async function generateMetadata({ params }: PageProps<'/[lang]/biological-computing'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/biological-computing', lang) };
}

export default async function BiologicalComputingPage({ params }: PageProps<'/[lang]/biological-computing'>) {
    const lang = await pageLocale(params);
    return <TopicPage t={text[lang]} />;
}
