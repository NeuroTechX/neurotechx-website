import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/eeg-foundation-models';

export async function generateMetadata({ params }: PageProps<'/[lang]/eeg-foundation-models'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/eeg-foundation-models', lang) };
}

export default async function EegFoundationModelsPage({ params }: PageProps<'/[lang]/eeg-foundation-models'>) {
    const lang = await pageLocale(params);
    return <TopicPage t={text[lang]} />;
}
