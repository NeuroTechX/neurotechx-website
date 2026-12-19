import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/implanted-bci';

export async function generateMetadata({ params }: PageProps<'/[lang]/implanted-bci'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/implanted-bci', lang) };
}

export default async function ImplantedBciPage({ params }: PageProps<'/[lang]/implanted-bci'>) {
    const lang = await pageLocale(params);
    return <TopicPage t={text[lang]} />;
}
