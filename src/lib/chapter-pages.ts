import fs from 'fs';
import path from 'path';
import type { Locale } from '@/i18n/routes';

export type ChapterSection = {
  title: string;
  body: string;
};

export type ChapterLinkItem = {
  label: string;
  href: string;
};

export type ChapterPost = {
  date: string;
  title: string;
  paragraphs: string[];
};

type RawChapterFile = {
  kind: 'chapter';
  slug: string;
  name: string;
  location: string;
  description: string;
  sections: ChapterSection[];
  links: ChapterLinkItem[];
  posts: ChapterPost[];
  fr?: {
    location?: string;
    description?: string;
    sections?: ChapterSection[];
    links?: ChapterLinkItem[];
    posts?: ChapterPost[];
  };
};

export type LocalizedChapterPage = {
  slug: string;
  name: string;
  location: string;
  description: string;
  sections: ChapterSection[];
  links: ChapterLinkItem[];
  posts: ChapterPost[];
  hasFrench: boolean;
};

const CHAPTERS_DIR = path.join(process.cwd(), 'src/content/chapters');

export function getChapterSlugs(): string[] {
  return fs
    .readdirSync(CHAPTERS_DIR)
    .filter((file) => file.endsWith('.json') && !file.startsWith('_'))
    .map((file) => file.slice(0, -'.json'.length))
    .sort();
}

export function getChapterPage(slug: string, lang: Locale): LocalizedChapterPage | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const filePath = path.join(CHAPTERS_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;

  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8')) as RawChapterFile;
  const hasFrench = Boolean(raw.fr?.sections?.length);
  const useFr = lang === 'fr' && raw.fr;

  return {
    slug: raw.slug,
    name: raw.name,
    location: (useFr && raw.fr?.location) || raw.location,
    description: (useFr && raw.fr?.description) || raw.description,
    sections: (useFr && raw.fr?.sections) || raw.sections,
    links: (useFr && raw.fr?.links) || raw.links,
    posts: (useFr && raw.fr?.posts) || raw.posts,
    hasFrench,
  };
}
