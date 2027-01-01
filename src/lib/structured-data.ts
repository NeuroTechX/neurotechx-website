import { localizePath, type Locale } from '@/i18n/routes';
import type { NtxEvent } from '@/lib/events';
import type { PostedJob } from '@/lib/jobs';
import type { LessonSummary } from '@/lib/lessons';

// schema.org data for single pages. The organization itself is described in app/[lang]/layout.tsx.
export const SITE = 'https://neurotechx.org';
const ORGANIZATION = { '@id': `${SITE}/#organization` };

/** Public address of a site path in the given language. */
export const absoluteUrl = (enPath: string, lang: Locale = 'en') => `${SITE}${localizePath(enPath, lang)}`;

/** An event from src/lib/events.ts. Null without a `start` date, so undated events are left out. */
export function eventJsonLd(event: NtxEvent, lang: Locale, extra: Record<string, unknown> = {}) {
  if (!event.start) return null;
  const french = lang === 'fr' ? event.fr : undefined;
  const online = event.location === 'Online';
  const url = event.url.startsWith('/') ? absoluteUrl(event.url, lang) : event.url;
  const place = french?.location ?? event.location;
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: french?.desc ?? event.desc,
    startDate: event.start,
    endDate: event.end,
    eventAttendanceMode: `https://schema.org/${online ? 'Online' : 'Offline'}EventAttendanceMode`,
    location: online ? { '@type': 'VirtualLocation', url } : { '@type': 'Place', name: place, address: place },
    url,
    // The list only carries events that are going ahead; a cancelled one is removed, not flagged.
    eventStatus: 'https://schema.org/EventScheduled',
    // Our own preview image, and only for events with a page on this site: it should not stand
    // in for another organization's event.
    ...(event.url.startsWith('/') ? { image: `${SITE}/opengraph-image` } : {}),
    ...(event.organizer
      ? { organizer: { '@type': 'Organization', name: event.organizer.name, ...(event.organizer.url ? { url: event.organizer.url } : {}) } }
      : {}),
    ...(event.free ? { isAccessibleForFree: true } : {}),
    // An offer only when we know when registration opens, so it can carry the `validFrom` and
    // `availability` fields that Google expects with it.
    ...(event.free && event.registrationOpens
      ? {
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            url,
            validFrom: event.registrationOpens,
            availability: `https://schema.org/${new Date(event.registrationOpens) <= new Date() ? 'InStock' : 'PreOrder'}`,
          },
        }
      : {}),
    ...extra,
  };
}

// Only the plain labels used in src/data/posted-jobs.json. Other wording gets no employmentType.
const EMPLOYMENT_TYPES: [RegExp, string][] = [
  [/^full-time\b/i, 'FULL_TIME'],
  [/^part-time\b/i, 'PART_TIME'],
  [/^contract\b/i, 'CONTRACTOR'],
  [/^internship\b/i, 'INTERN'],
];

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Structured addresses where the data has them, otherwise the location as written. Street address
// and postal code are left out: postings do not give them.
function jobLocation(job: PostedJob) {
  if (!job.addresses?.length) return { '@type': 'Place', address: job.location };
  const places = job.addresses.map((a) => ({
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: a.locality,
      ...(a.region ? { addressRegion: a.region } : {}),
      addressCountry: a.country,
    },
  }));
  return places.length === 1 ? places[0] : places;
}

/** A role from src/data/posted-jobs.json. Job text is written in English. */
export function jobPostingJsonLd(job: PostedJob, lang: Locale) {
  const requirements = job.requirements?.length
    ? `<ul>${job.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>`
    : '';
  const employmentType = EMPLOYMENT_TYPES.find(([pattern]) => pattern.test(job.employment ?? ''))?.[1];
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: `<p>${escapeHtml(job.summary)}</p>${requirements}`,
    datePosted: job.postedAt,
    validThrough: job.expires,
    inLanguage: 'en',
    url: absoluteUrl(`/jobs/posted/${job.id}`, lang),
    hiringOrganization: { '@type': 'Organization', name: job.company, ...(job.site ? { sameAs: job.site } : {}) },
    ...(job.remote ? { jobLocationType: 'TELECOMMUTE' } : { jobLocation: jobLocation(job) }),
    ...(employmentType ? { employmentType } : {}),
    ...(job.salary
      ? {
          baseSalary: {
            '@type': 'MonetaryAmount',
            currency: job.salary.currency,
            value: { '@type': 'QuantitativeValue', minValue: job.salary.min, maxValue: job.salary.max, unitText: job.salary.unit },
          },
        }
      : {}),
  };
}

/** A lesson under /learn. `lesson.lang` is the language of the text shown, which can be English on a French address. */
export function lessonJsonLd(lesson: LessonSummary, moduleName: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: lesson.title,
    description: lesson.description,
    inLanguage: lesson.lang,
    url: absoluteUrl(`/learn/${lesson.slug}`, lesson.lang),
    isAccessibleForFree: true,
    provider: ORGANIZATION,
    isPartOf: {
      '@type': 'Course',
      name: moduleName,
      url: absoluteUrl('/learn', lesson.lang),
      provider: ORGANIZATION,
    },
  };
}
