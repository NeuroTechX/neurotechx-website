import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/opm-meg';

export async function generateMetadata({ params }: PageProps<'/[lang]/opm-meg'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/opm-meg', lang) };
}

export default async function OpmMegPage({ params }: PageProps<'/[lang]/opm-meg'>) {
    const lang = await pageLocale(params);
    return <TopicPage t={text[lang]} />;
}
