import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import glossary from '@/i18n/pages/glossary';
import { getSections, type Collection } from '@/lib/dockit';
import { getLesson, getModules } from '@/lib/lessons';
import { SITE } from '@/lib/structured-data';

// Full English text of the site's long-form content in one plain-text file, for AI assistants:
// the llms.txt overview, then the lessons, the glossary, the chapter and club guide and the
// volunteer handbook. Built once per deployment, since all of it comes from files in the repository.
export const dynamic = 'force-static';

// Each document becomes a section under its own heading, so its headings move down two levels.
const demote = (markdown: string) =>
  markdown
    .split(/^(```[\s\S]*?^```\s*$)/m)
    .map((part) => (part.startsWith('```') ? part : part.replace(/^(#{1,4}) /gm, '##$1 ')))
    .join('');

const section = (title: string, sitePath: string, body: string, lead?: string) =>
  [`### ${title}`, `URL: ${SITE}${sitePath}`, ...(lead ? [lead] : []), demote(body).trim()].join('\n\n');

function lessons(): string[] {
  return Object.values(getModules())
    .flat()
    .map(({ slug }) => {
      const lesson = getLesson(slug)!;
      return section(lesson.title, `/learn/${slug}`, lesson.content, lesson.description);
    });
}

function glossaryText(): string {
  return glossary.en.sections
    .map((group) => `### ${group.title}\n\n${group.terms.map((item) => `- ${item.term}: ${item.summary}`).join('\n')}`)
    .join('\n\n');
}

// Pages in the order of the collection's table of contents, each at the address the site gives it.
function collection(name: Collection): string[] {
  const dir = path.join(process.cwd(), 'src/content', name);
  return getSections(name)
    .flatMap((group) => group.pages)
    .flatMap((page) => {
      const file = path.join(dir, `${page.slug}.mdx`);
      if (!fs.existsSync(file)) return [];
      const { data, content } = matter(fs.readFileSync(file, 'utf-8'));
      // The page text opens with its own title, which the section heading already gives.
      return [section(data.title ?? page.title, page.href, content.replace(/^\s*# .*\n/, ''))];
    });
}

export function GET() {
  const overview = fs.readFileSync(path.join(process.cwd(), 'public/llms.txt'), 'utf-8').trim();
  const text = [
    overview,
    `## Lessons\n\nURL: ${SITE}/learn`,
    ...lessons(),
    `## Glossary\n\nURL: ${SITE}/glossary`,
    glossaryText(),
    `## Chapter and club guide\n\nURL: ${SITE}/guide`,
    ...collection('dockit'),
    `## Volunteer handbook\n\nURL: ${SITE}/handbook`,
    ...collection('handbook'),
  ].join('\n\n');

  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
