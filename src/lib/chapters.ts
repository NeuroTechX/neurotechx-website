import { studentClubs } from '@/data/clubs';
import { CHAPTERS, type ChapterStatus } from '@/data/chapters';

// Chapter data lives in src/data/chapters.ts. This file adds what the pages derive from it.
export { CHAPTERS, PAST_CHAPTERS, type Chapter, type ChapterStatus, type PastChapter } from '@/data/chapters';

// University / student clubs — shown with a distinct (violet) dot in their own
// section. `school` is the institution; `url` is optional
// (omit when we don't have a verified current link).
export type StudentClub = {
  name: string;
  school: string;
  country?: string;
  url?: string;
};

export const STUDENT_CLUBS: StudentClub[] = [
  ...studentClubs.map(({ name, university, website }) => ({ name, school: university, url: website })),
  // Additional groups from the Global NeuroHack roster without directory profiles.
  { name: 'Neurotech@Davis', school: 'UC Davis', country: 'USA' },
  { name: 'McGill NeuroTech', school: 'McGill University', country: 'Canada', url: 'https://www.facebook.com/McGillNeurotech' },
  { name: 'Neurotech UCB', school: 'Universidad Católica Boliviana', country: 'Bolivia', url: 'https://ntxucb.github.io/' },
];

export const FEATURED_CHAPTERS = CHAPTERS.filter((c) => c.featured);
export const OTHER_CHAPTERS = CHAPTERS.filter((c) => !c.featured);

// City and country names in French where they differ ('London · UK' → 'Londres · R.-U.').
const FR_PLACES: [string, string][] = [
  ['London · UK', 'Londres · R.-U.'],
  ['Montreal', 'Montréal'],
  ['Washington DC', 'Washington (D.C.)'],
  ['Barcelona', 'Barcelone'],
  ['Tokyo, Japan', 'Tokyo, Japon'],
  ['Shanghai, China', 'Shanghai, Chine'],
  [', Bolivia', ', Bolivie'],
  [', Brazil', ', Brésil'],
  [', Argentina', ', Argentine'],
  [', Nigeria', ', Nigéria'],
  [', India', ', Inde'],
  [', Australia', ', Australie'],
  [', Netherlands', ', Pays-Bas'],
  [', Germany', ', Allemagne'],
  ['Singapore', 'Singapour'],
  [', Saudi Arabia', ', Arabie saoudite'],
  ['Jeddah', 'Djeddah'],
  [', Taiwan', ', Taïwan'],
];

export function cityIn(city: string, lang: 'en' | 'fr'): string {
  if (lang === 'en') return city;
  return FR_PLACES.reduce((name, [en, fr]) => name.replace(en, fr), city);
}

// Dot / badge colors per status (shared by the legend, chips and cards).
export const STATUS_COLOR: Record<ChapterStatus, string> = {
  active: 'var(--neuro-accent)',
  restarting: '#fbbf24',
  soon: '#4ade80',
  inactive: '#6b7280',
  new: '#4ade80',
};
