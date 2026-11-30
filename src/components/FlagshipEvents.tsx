import Link from '@/components/LocaleLink';
import text, { CNTC_PATH, NEUROHACK_PATH } from '@/i18n/pages/flagship';
import type { Locale } from '@/i18n';

// The two flagship events, shown on the home page and at the top of /events.
export default function FlagshipEvents({ lang }: { lang: Locale }) {
    const t = text[lang];
    const cards = [
        { key: 'neurohack', href: NEUROHACK_PATH, e: t.neurohack },
        { key: 'cntc', href: CNTC_PATH, e: t.cntc },
    ];
    return (
        <div>
            <h2 className="mb-6 text-2xl font-bold md:text-3xl">{t.featuredTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2">
                {cards.map(({ key, href, e }) => (
                    <Link key={href} href={href} className="group flex flex-col rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-7 transition hover:border-neuro-accent hover:-translate-y-0.5">
                        <p className="mb-2 text-sm font-semibold text-neuro-accent">{key === 'neurohack' ? e.badge : `2027 · ${e.badge}`}</p>
                        <h3 className="mb-2 text-xl font-bold group-hover:text-neuro-accent transition-colors">{e.name}</h3>
                        <p className="mb-5 flex-1 text-muted-foreground">{e.intro}</p>
                        <span className="text-sm font-semibold text-neuro-accent">{t.learnMore}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
