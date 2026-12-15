import fs from 'node:fs';
import path from 'node:path';

export interface PromptSection {
  title: string;
  slug: string;
  body: string;
  raw: string;
  githubRef: string;
  rawUrl: string;
}

export interface PromptDoc {
  slug: string;
  title: string;
  summary: string;
  raw: string;
  href: string;
  rawUrl: string;
  githubRef: string;
  sections: PromptSection[];
}

const PROMPT_ORDER = [
  'philosophy',
  'workflow',
  'communication',
  'code-style',
  'typescript',
  'ui',
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function promptsDir(): string {
  return path.resolve(process.cwd(), '..', 'prompts');
}

export function getAllPromptSlugs(): string[] {
  const dir = promptsDir();
  if (!fs.existsSync(dir)) return [];
  const found = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.slice(0, -3));

  const ordered = PROMPT_ORDER.filter((s) => found.includes(s));
  const rest = found.filter((s) => !PROMPT_ORDER.includes(s)).sort();
  return [...ordered, ...rest];
}

export function getPromptDoc(slug: string): PromptDoc | null {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) return null;
  const filePath = path.join(promptsDir(), `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, 'utf8');
  const lines = raw.split(/\r?\n/);

  let title = slug;
  const sections: PromptSection[] = [];
  let current: { title: string; slug: string; lines: string[] } | null = null;

  for (const line of lines) {
    const h1 = line.match(/^#\s+(.+?)\s*$/);
    if (h1 && title === slug) {
      title = h1[1];
      continue;
    }
    const h2 = line.match(/^##\s+(.+?)\s*$/);
    if (h2) {
      if (current) {
        const sectionRaw = current.lines.join('\n').trim();
        sections.push({
          title: current.title,
          slug: current.slug,
          body: current.lines.slice(1).join('\n').trim(),
          raw: sectionRaw,
          githubRef: `github:janniks/ai/prompts/${slug}.md#${current.slug}`,
          rawUrl: `/prompts/${slug}.md#${current.slug}`,
        });
      }
      current = {
        title: h2[1],
        slug: slugify(h2[1]),
        lines: [line],
      };
      continue;
    }
    if (current) {
      current.lines.push(line);
    }
  }

  if (current) {
    const sectionRaw = current.lines.join('\n').trim();
    sections.push({
      title: current.title,
      slug: current.slug,
      body: current.lines.slice(1).join('\n').trim(),
      raw: sectionRaw,
      githubRef: `github:janniks/ai/prompts/${slug}.md#${current.slug}`,
      rawUrl: `/prompts/${slug}.md#${current.slug}`,
    });
  }

  const summary = sections.map((s) => s.title).join(', ');

  return {
    slug,
    title,
    summary,
    raw,
    href: `/docs/prompts/${slug}`,
    rawUrl: `/prompts/${slug}.md`,
    githubRef: `github:janniks/ai/prompts/${slug}.md`,
    sections,
  };
}

export function getAllPromptDocs(): PromptDoc[] {
  return getAllPromptSlugs()
    .map((slug) => getPromptDoc(slug))
    .filter((d): d is PromptDoc => d !== null);
}
