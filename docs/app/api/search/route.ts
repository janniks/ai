import fs from 'node:fs';
import path from 'node:path';
import { createSearchAPI, type Index } from 'fumadocs-core/search/server';
import { getAllPromptDocs } from '@/lib/prompts';
import { getAllSkillNames, getSkillMeta } from '@/lib/skills';
import { source } from '@/lib/source';

export const revalidate = false;

function buildIndexes(): Index[] {
  const seen = new Set<string>();
  const indexes: Index[] = [];

  for (const page of source.getPages()) {
    seen.add(page.url);
    const structured = page.data.structuredData;
    const content = [
      ...(structured?.headings?.map((h) => h.content) ?? []),
      ...(structured?.contents?.map((c) => c.content) ?? []),
    ].join('\n');

    indexes.push({
      title: page.data.title ?? page.url,
      description: page.data.description,
      url: page.url,
      content,
    });
  }

  for (const name of getAllSkillNames()) {
    const url = `/docs/skills/${name}`;
    const skill = getSkillMeta(name);
    if (!skill) continue;

    const skillPath = path.resolve(process.cwd(), '..', 'skills', name, 'SKILL.md');
    const raw = fs.readFileSync(skillPath, 'utf8');
    const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').trim();

    if (seen.has(url)) {
      const existing = indexes.find((i) => i.url === url);
      if (existing) {
        existing.content = `${existing.content}\n${body}`.trim();
      }
      continue;
    }

    indexes.push({
      title: skill.name,
      description: skill.description,
      url,
      content: `${skill.description}\n${body}`,
    });
  }

  for (const doc of getAllPromptDocs()) {
    indexes.push({
      title: `${doc.title} (Prompt)`,
      description: doc.summary,
      url: doc.href,
      content: doc.raw,
    });
  }

  return indexes;
}

export const { staticGET: GET } = createSearchAPI('simple', {
  language: 'english',
  indexes: buildIndexes,
});
