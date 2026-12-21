import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Link from '@/components/LocaleLink';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/topics';
import neuroai from '@/i18n/pages/neuroai';
import tms from '@/i18n/pages/tms';
import focusedUltrasound from '@/i18n/pages/focused-ultrasound';
import adaptiveDbs from '@/i18n/pages/adaptive-dbs';
import temporalInterference from '@/i18n/pages/temporal-interference';
import implantedBci from '@/i18n/pages/implanted-bci';
import opmMeg from '@/i18n/pages/opm-meg';
import neurorights from '@/i18n/pages/neurorights';
import eegFoundationModels from '@/i18n/pages/eeg-foundation-models';
import biologicalComputing from '@/i18n/pages/biological-computing';

// Every topic page, in the order shown. A new topic page is added here and nowhere in the footer.
const TOPICS = [
    { href: '/neuroai', text: neuroai },
    { href: '/eeg-foundation-models', text: eegFoundationModels },
    { href: '/biological-computing', text: biologicalComputing },
    { href: '/implanted-bci', text: implantedBci },
    { href: '/opm-meg', text: opmMeg },
    { href: '/tms', text: tms },
    { href: '/focused-ultrasound', text: focusedUltrasound },
    { href: '/adaptive-dbs', text: adaptiveDbs },
    { href: '/temporal-interference', text: temporalInterference },
    { href: '/neurorights', text: neurorights },
];

export async function generateMetadata({ params }: PageProps<'/[lang]/topics'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/topics', lang) };
}

export default async function TopicsPage({ params }: PageProps<'/[lang]/topics'>) {
    const lang = await pageLocale(params);
    const t = text[lang];
    return (
        <div className="container py-12">
            <PageHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {TOPICS.map(({ href, text: topic }) => (
                    <Link
                        key={href}
                        href={href}
                        className="group block rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-5 transition hover:border-neuro-accent"
                    >
                        <h2 className="mb-2 text-lg font-bold group-hover:text-neuro-accent">{topic[lang].title}</h2>
                        <p className="text-sm text-muted-foreground">{topic[lang].description}</p>
                    </Link>
                ))}
            </div>

            <p className="mt-12 text-muted-foreground">
                {t.primer}{' '}
                <Link href="/learn" className="text-neuro-accent underline">{t.primerLink}</Link>.
            </p>
            <p className="mt-4 text-muted-foreground">
                {t.missing}{' '}
                <a className="text-neuro-accent underline" href="mailto:info@neurotechx.org">info@neurotechx.org</a>.
            </p>
        </div>
    );
}
