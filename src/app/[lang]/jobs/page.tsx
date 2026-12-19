import type { Metadata } from 'next';
import Link from '@/components/LocaleLink';
import { ArrowUpRight, BadgeCheck, Briefcase, Building2, Compass, Mail, Users } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import JobsBrowser from '@/components/JobsBrowser';
import JobCategoryLinks from '@/components/JobCategoryLinks';
import { loadJobs } from '@/lib/jobs';
import { loadOpenToWork } from '@/lib/openToWork';
import { alternatesFor, format, pageLocale, type Locale } from '@/i18n';
import text from '@/i18n/pages/jobs';

export async function generateMetadata({ params }: PageProps<'/[lang]/jobs'>): Promise<Metadata> {
  const lang = await pageLocale(params);
  const t = text[lang];
  return { title: t.title, description: t.description, alternates: alternatesFor('/jobs', lang) };
}

// The boards are read again at most every four hours.
export const revalidate = 14400;

// Where employers send job postings. Listing is free and at NeuroTechX's discretion (ED, 2026-11-20).
const EMPLOYER_CONTACT = 'info@neurotechx.org';

// Where members send an open-to-work profile. Profiles are added by hand to src/data/open-to-work.json.
const CANDIDATE_CONTACT = 'jobs@neurotechx.com';

const OTHER_BOARDS = [
  { key: 'futures', name: 'NeuroTech Futures', href: 'https://neurotechjobs.io' },
  { key: 'reccy', name: 'reccy neuro', href: 'https://neuro.reccy.dev/' },
  { key: 'bernstein', name: 'Bernstein Network job pool', href: 'https://bernstein-network.de/en/career/job-pool/' },
] as const;

const DATE_LOCALE: Record<Locale, string> = { en: 'en-US', fr: 'fr-CA' };

export default async function JobsPage({ params }: PageProps<'/[lang]/jobs'>) {
  const lang = await pageLocale(params);
  const t = text[lang];
  const { jobs, employers, linked, checkedAt } = await loadJobs();
  const hiring = employers.filter((e) => e.openRoles > 0);
  const openToWork = loadOpenToWork();
  const checked = new Intl.DateTimeFormat(DATE_LOCALE[lang], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  });
  const about = (e: { about?: string; fr?: { about: string } }) => (lang === 'fr' && e.fr ? e.fr.about : e.about);

  return (
    <div className="container py-12">
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.heading}
        subtitle={format(t.subtitle, { jobs: jobs.length, companies: hiring.length })}
      />

      <section className="mb-10" aria-label={t.browseLabel}>
        <JobCategoryLinks jobs={jobs} lang={lang} />
      </section>

      <JobsBrowser jobs={jobs} lang={lang} t={t} />

      <p className="mt-4 text-sm text-muted-foreground">
        {format(t.checked, { date: checked.format(new Date(checkedAt)) })}
      </p>

      <section id="open-to-work" className="mt-20 scroll-mt-24">
        <h2 className="mb-2 flex items-center gap-2 text-2xl font-serif font-bold">
          <Briefcase className="h-6 w-6 text-neuro-accent" /> {t.openHeading}
        </h2>
        <p className="mb-6 max-w-3xl text-muted-foreground">{t.openBody}</p>
        {openToWork.length === 0 ? (
          <p className="mb-6 text-sm text-muted-foreground">{t.openEmpty}</p>
        ) : (
          <ul className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {openToWork.map((p) => (
              <li key={p.id} className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-5">
                <h3 className="font-bold">{p.name}</h3>
                <p className="mt-1 text-sm">{p.seeking}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {p.location}
                  {p.remote ? ` · ${t.openRemote}` : ''}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {p.skills.map((skill) => (
                    <li key={skill} className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-xs text-muted-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
                {p.built && (
                  <p className="mt-3 flex-1 text-sm">
                    <span className="text-muted-foreground">{t.openBuilt}: </span>
                    {p.built.href ? (
                      <a href={p.built.href} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-neuro-accent">
                        {p.built.title}
                      </a>
                    ) : (
                      <span className="font-semibold">{p.built.title}</span>
                    )}
                    {p.built.context && (
                      <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-neuro-accent">
                        <BadgeCheck className="h-3.5 w-3.5" /> {t.openContext[p.built.context]}
                      </span>
                    )}
                  </p>
                )}
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-neuro-accent hover:underline"
                >
                  {t.openContact} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        )}
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-neuro-accent/20 bg-neuro-accent/5 p-8">
            <h3 className="mb-3 text-xl font-bold">{t.openAddHeading}</h3>
            <p className="mb-6 text-muted-foreground">{t.openAddBody}</p>
            <a
              href={`mailto:${CANDIDATE_CONTACT}?subject=${encodeURIComponent(t.openAddSubject)}&body=${encodeURIComponent(t.openAddTemplate)}`}
              className="inline-flex items-center gap-2 rounded-full bg-neuro-accent px-7 py-3 font-bold text-[var(--background)] transition hover:brightness-110"
            >
              {t.openAddCta}
            </a>
          </div>
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8">
            <h3 className="mb-3 text-xl font-bold">{t.resumeHeading}</h3>
            <p className="mb-4 text-muted-foreground">{t.resumeBody}</p>
            <ul className="space-y-2 text-sm">
              {t.resumeSteps.map((step) => (
                <li key={step.label}>
                  {'href' in step && step.href ? (
                    <Link href={step.href} className="font-semibold text-neuro-accent hover:underline">
                      {step.label}
                    </Link>
                  ) : (
                    <span className="font-semibold">{step.label}</span>
                  )}{' '}
                  <span className="text-muted-foreground">{step.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="mb-2 flex items-center gap-2 text-2xl font-serif font-bold">
          <Building2 className="h-6 w-6 text-neuro-accent" /> {t.companiesHeading}
        </h2>
        <p className="mb-6 text-muted-foreground">{t.companiesBody}</p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {employers.map((e) => (
            <li key={e.company}>
              <a
                href={e.careers}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <span>
                  <span className="block font-bold group-hover:text-neuro-accent">{e.company}</span>
                  {about(e) && <span className="mt-1 block text-sm text-muted-foreground">{about(e)}</span>}
                </span>
                <span className="shrink-0 whitespace-nowrap text-sm text-muted-foreground">
                  {e.openRoles === 0 ? t.rolesNone : e.openRoles === 1 ? t.rolesOne : format(t.rolesMany, { n: e.openRoles })}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {linked.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-2 text-2xl font-serif font-bold">{t.moreHeading}</h2>
          <p className="mb-6 text-muted-foreground">{t.moreBody}</p>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {linked.map((e) => (
              <li key={e.company}>
                <a href={e.careers} target="_blank" rel="noopener noreferrer" className="group inline-flex items-baseline gap-1">
                  <span className="font-semibold group-hover:text-neuro-accent">{e.company}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 self-center text-muted-foreground group-hover:text-neuro-accent" />
                </a>
                {about(e) && <p className="text-sm text-muted-foreground">{about(e)}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-16">
        <h2 className="mb-2 text-2xl font-serif font-bold">{t.pathsHeading}</h2>
        <p className="mb-6 max-w-3xl text-muted-foreground">{t.pathsLead}</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.paths.map((path) => (
            <article key={path.href} className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-6">
              <h3 className="mb-2 text-lg font-bold">{path.title}</h3>
              <p className="mb-4 flex-1 text-sm text-muted-foreground">{path.body}</p>
              <Link href={path.href} className="inline-flex items-center gap-1 text-sm font-semibold text-neuro-accent hover:underline">
                {path.cta} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          {t.pathsLearnBefore}
          <Link href="/learn" className="font-semibold text-neuro-accent hover:underline">
            {t.pathsLearnLink}
          </Link>
          {t.pathsLearnMiddle}
          <Link href="/glossary" className="font-semibold text-neuro-accent hover:underline">
            {t.pathsGlossaryLink}
          </Link>
          .
        </p>
      </section>

      <p className="mt-12 text-muted-foreground">
        {t.fundingBefore}
        <Link href="/funding" className="font-semibold text-neuro-accent hover:underline">
          {t.fundingLink}
        </Link>
        .
      </p>

      <section className="mt-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8">
        <h2 className="mb-3 flex items-center gap-2 text-xl font-bold">
          <Users className="h-5 w-5 text-neuro-accent" /> {t.teamHeading}
        </h2>
        <p className="mb-5 text-muted-foreground">{t.teamBody}</p>
        <Link href="/join-the-team" className="inline-flex items-center gap-1 font-semibold text-neuro-accent hover:underline">
          {t.teamLink} <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </section>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <section className="rounded-2xl border border-neuro-accent/20 bg-neuro-accent/5 p-8">
          <h2 className="mb-3 flex items-center gap-2 text-xl font-bold">
            <Mail className="h-5 w-5 text-neuro-accent" /> {t.hiringHeading}
          </h2>
          <p className="mb-6 text-muted-foreground">{t.hiringBody}</p>
          <a
            href={`mailto:${EMPLOYER_CONTACT}?subject=${encodeURIComponent(t.hiringSubject)}`}
            className="inline-flex items-center gap-2 rounded-full bg-neuro-accent px-7 py-3 font-bold text-[var(--background)] transition hover:brightness-110"
          >
            {format(t.hiringEmail, { email: EMPLOYER_CONTACT })}
          </a>
          <p className="mt-5">
            <a href="#open-to-work" className="font-semibold text-neuro-accent hover:underline">
              {t.hiringCandidates}
            </a>
          </p>
        </section>

        <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-8">
          <h2 className="mb-3 flex items-center gap-2 text-xl font-bold">
            <Compass className="h-5 w-5 text-neuro-accent" /> {t.otherHeading}
          </h2>
          <ul className="space-y-4">
            {OTHER_BOARDS.map((board) => (
              <li key={board.href}>
                <a
                  href={board.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold hover:text-neuro-accent"
                >
                  {board.name} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <p className="text-sm text-muted-foreground">{t.boards[board.key]}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
