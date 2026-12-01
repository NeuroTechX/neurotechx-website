import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import { ArrowRight } from 'lucide-react';
import Link from '@/components/LocaleLink';
import { alternatesFor, pageLocale } from '@/i18n';
import text from '@/i18n/pages/content-lab';

export async function generateMetadata({ params }: PageProps<'/[lang]/content-lab'>): Promise<Metadata> {
    const lang = await pageLocale(params);
    const t = text[lang];
    return { title: t.title, description: t.description, alternates: alternatesFor('/content-lab', lang) };
}

// The Content Lab's own sign-up forms (the targets of bit.ly/NTXWrite and bit.ly/NTXEditDesign).
const PITCH_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSesaFTN9kFRmGoG-7wLDbxin4nm2H5jGJPQ07KarDF2act6uw/viewform';
const EDIT_DESIGN_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSc1zD8QeyXiL7XQwSV5fQ2L5SPvq0j5aaMnR_yLoCCxrxvreA/viewform';

// Sign-up form for each role in the text's `roles` (Write, Edit, Design).
const ROLE_HREFS = [PITCH_FORM, EDIT_DESIGN_FORM, EDIT_DESIGN_FORM];

export default async function ContentLabPage({ params }: PageProps<'/[lang]/content-lab'>) {
    const lang = await pageLocale(params);
    const t = text[lang];

    return (
        <div className="container py-12">
            <PageHeader
                eyebrow={t.eyebrow}
                title={t.heading}
                subtitle={t.subtitle}
            />

            <section id="get-involved" className="scroll-mt-24">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-2xl md:text-3xl font-bold">{t.getInvolved}</h2>
                    <Link href="/blog" className="inline-flex items-center gap-1.5 font-semibold text-neuro-accent hover:underline">
                        {t.browseStories} <ArrowRight aria-hidden="true" width={17} height={17} />
                    </Link>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {t.roles.map((r, i) => (
                        <div key={r.title} className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
                            <h3 className="mb-2 text-lg font-bold">{r.title}</h3>
                            <p className="flex-1 text-sm text-muted-foreground">{r.text}</p>
                            <a href={ROLE_HREFS[i]} target="_blank" rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-neuro-accent hover:underline">
                                {r.cta} <ArrowRight width={15} height={15} />
                            </a>
                        </div>
                    ))}
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-3">
                    {t.goodToKnow.map((g) => (
                        <div key={g.title}>
                            <h3 className="mb-1 font-bold">{g.title}</h3>
                            <p className="text-sm text-muted-foreground">{g.text}</p>
                        </div>
                    ))}
                </div>

                <p className="mt-8 text-muted-foreground">
                    {t.question}{' '}
                    <a className="text-neuro-accent underline" href="mailto:blog@neurotechx.org">blog@neurotechx.org</a>.
                </p>
            </section>

            <section className="mt-16 max-w-3xl">
                <h2 className="mb-4 text-2xl md:text-3xl font-bold">{t.aboutTitle}</h2>
                <p className="text-lg text-muted-foreground">
                    {t.aboutBody}
                </p>
                <p className="mt-4 text-muted-foreground">
                    {t.historyBody}{' '}
                    <Link href="/about#content" className="font-semibold text-neuro-accent hover:underline">{t.historyLink}</Link>
                </p>
            </section>
        </div>
    );
}
