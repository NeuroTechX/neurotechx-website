import type { Metadata } from 'next';
import DockitPage, { dockitMetadata } from '@/components/DockitPage';
import { pageLocale } from '@/i18n';

export async function generateMetadata({ params }: PageProps<'/[lang]/community/start-a-chapter'>): Promise<Metadata> {
    return dockitMetadata('chapter-onboarding', '/community/start-a-chapter', await pageLocale(params));
}

export default async function StartAChapterPage({ params }: PageProps<'/[lang]/community/start-a-chapter'>) {
    const lang = await pageLocale(params);
    return (
        <DockitPage slug="chapter-onboarding" lang={lang}>
            <a className="mb-5 inline-block font-semibold text-neuro-accent hover:underline" href="https://github.com/NeuroTechX/ntx-chapter-site-template">
                {lang === 'fr' ? 'Utiliser le modèle de site pour une section' : 'Use the chapter website template'}
            </a>
        </DockitPage>
    );
}
