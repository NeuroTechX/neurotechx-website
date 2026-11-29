import type { Metadata } from 'next';
import DockitPage, { dockitMetadata } from '@/components/DockitPage';
import { pageLocale } from '@/i18n';

export async function generateMetadata({ params }: PageProps<'/[lang]/students/start-a-club'>): Promise<Metadata> {
    return dockitMetadata('student-club-onboarding', '/students/start-a-club', await pageLocale(params));
}

export default async function StartAClubPage({ params }: PageProps<'/[lang]/students/start-a-club'>) {
    const lang = await pageLocale(params);
    return (
        <DockitPage slug="student-club-onboarding" lang={lang}>
            <a className="mb-5 inline-block font-semibold text-neuro-accent hover:underline" href="https://github.com/NeuroTechX/ntx-student-club-site-template">
                {lang === 'fr' ? 'Utiliser le modèle de site pour un club étudiant' : 'Use the student club website template'}
            </a>
        </DockitPage>
    );
}
