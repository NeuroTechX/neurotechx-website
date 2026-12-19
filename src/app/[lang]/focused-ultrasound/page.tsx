import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/focused-ultrasound';

export async function generateMetadata({ params }: PageProps<'/[lang]/focused-ultrasound'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/focused-ultrasound', lang) };
}

export default async function FocusedUltrasoundPage({ params }: PageProps<'/[lang]/focused-ultrasound'>) {
    const lang = await pageLocale(params);
    return <TopicPage t={text[lang]} />;
}
