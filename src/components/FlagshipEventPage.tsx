import PageHeader from '@/components/PageHeader';
import Link from '@/components/LocaleLink';
import text from '@/i18n/pages/flagship';
import type { Locale } from '@/i18n';

function Out({ href, children }: { href: string; children: React.ReactNode }) {
    const cls = 'font-semibold text-neuro-accent hover:underline';
    return href.startsWith('/')
        ? <Link href={href} className={cls}>{children}</Link>
        : <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>;
}

// Landing page for a recurring event: what's next, then each past edition with its sources.
export default function FlagshipEventPage({ lang, event }: { lang: Locale; event: 'neurohack' | 'cntc' }) {
    const t = text[lang];
    const e = t[event];
    type Edition = (typeof e.editions)[number] & { earlier?: boolean };
    const editions: Edition[] = e.editions;
    const groups = [
        { title: t.pastTitle, list: editions.filter((ed) => !ed.earlier) },
        { title: t.earlierTitle, list: editions.filter((ed) => ed.earlier) },
    ].filter((g) => g.list.length > 0);
    return (
        <div className="container py-12">
            <p className="mb-6 text-sm"><Link href="/events" className="text-neuro-accent hover:underline">← {t.back}</Link></p>
            <PageHeader title={e.title} subtitle={e.intro} />

            <section className="mb-14 max-w-3xl rounded-xl border border-neuro-accent bg-[var(--surface-1)] p-6 md:p-8">
                <p className="mb-2 text-sm font-semibold text-neuro-accent">{e.badge}</p>
                <h2 className="mb-3 text-2xl font-bold md:text-3xl">{e.nextTitle}</h2>
                <p className="mb-5 text-muted-foreground">{e.nextBody}</p>
                {e.nextDetails.length > 0 && (
                    <ul className="mb-5 grid list-disc gap-1.5 pl-5 text-muted-foreground">
                        {e.nextDetails.map((d) => <li key={d}>{d}</li>)}
                    </ul>
                )}
                <h3 className="mb-2 text-base font-semibold">{t.followTitle}</h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    {e.follow.map((l) => <li key={l.href}><Out href={l.href}>{l.label}</Out></li>)}
                </ul>
            </section>

            {groups.map((group) => (
                <section key={group.title} className="mb-12 max-w-3xl">
                    <h2 className="mb-6 text-2xl font-bold md:text-3xl">{group.title}</h2>
                    <ol className="flex flex-col gap-8">
                        {group.list.map((ed) => (
                            <li key={ed.title} className="border-t border-[var(--border)] pt-6">
                                <h3 className="mb-1 text-xl font-bold">{ed.title}</h3>
                                <p className="mb-3 text-sm text-muted-foreground">{ed.when}</p>
                                {ed.body.map((p) => <p key={p} className="mb-3">{p}</p>)}
                                <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                                    <span className="text-muted-foreground">{t.sources}:</span>
                                    {ed.links.map((l) => <Out key={l.href} href={l.href}>{l.label}</Out>)}
                                </p>
                            </li>
                        ))}
                    </ol>
                </section>
            ))}
        </div>
    );
}
