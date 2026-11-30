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
            <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-neuro-accent">
                <a className="hover:underline" href="https://github.com/NeuroTechX/chapters">
                    {lang === 'fr' ? 'Éditer votre page de section dans NeuroTechX/chapters' : 'Edit your chapter page in NeuroTechX/chapters'}
                </a>
                <a className="hover:underline" href="https://github.com/NeuroTechX/ntx-chapter-site-template">
                    {lang === 'fr' ? 'Utiliser le modèle de site autonome (optionnel)' : 'Use the standalone chapter website template (optional)'}
                </a>
            </div>
        </DockitPage>
    );
}
