import fs from 'node:fs';
import path from 'node:path';

export interface SkillItem {
  name: string;
  cluster: string;
  what: string;
  when?: string;
  href: string;
  humanOnly: boolean;
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: SkillItem[];
}

const CLUSTER_ORDER: Array<{ id: string; label: string }> = [
  { id: 'workflows', label: 'Workflows' },
  { id: 'exploration', label: 'Exploration' },
  { id: 'scope-and-execution', label: 'Scope' },
  { id: 'codebase-and-style', label: 'Style' },
  { id: 'prototyping', label: 'Prototyping' },
  { id: 'existing', label: 'Specs' },
];

function parseFrontmatter(raw: string): Record<string, string> {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const result: Record<string, string> = {};
  let currentKey: string | null = null;
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      let val = kv[2].trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      result[currentKey] = val;
    } else if (currentKey && /^\s+/.test(line)) {
      result[currentKey] = `${result[currentKey]} ${line.trim()}`.trim();
    }
  }
  return result;
}

function splitDescription(desc: string): { what: string; when?: string } {
  const idx = desc.search(/\s+Use\s+(?:this\s+)?when\s+/i);
  if (idx === -1) return { what: desc };
  return {
    what: desc.slice(0, idx).trim(),
    when: desc.slice(idx).trim(),
  };
}

function parseManifestSkills(
  manifestRaw: string,
): Array<{ name: string; cluster: string }> {
  const items: Array<{ name: string; cluster: string }> = [];
  let inSkills = false;
  let current: { name?: string; cluster?: string } | null = null;

  for (const line of manifestRaw.split(/\r?\n/)) {
    if (/^skills:\s*$/.test(line)) {
      inSkills = true;
      continue;
    }
    if (inSkills && /^[a-z_]+:\s*$/.test(line)) {
      break;
    }
    if (!inSkills) continue;

    const nameMatch = line.match(/^\s+-\s+name:\s*(.+?)\s*$/);
    if (nameMatch) {
      if (current?.name) {
        items.push({
          name: current.name,
          cluster: current.cluster ?? 'workflows',
        });
      }
      current = { name: nameMatch[1] };
      continue;
    }
    const clusterMatch = line.match(/^\s+cluster:\s*(.+?)\s*$/);
    if (clusterMatch && current) {
      current.cluster = clusterMatch[1];
    }
  }
  if (current?.name) {
    items.push({ name: current.name, cluster: current.cluster ?? 'workflows' });
  }
  return items;
}

export interface SkillMeta {
  name: string;
  description: string;
  what: string;
  when?: string;
  humanOnly: boolean;
}

export function getAllSkillNames(): string[] {
  const skillsDir = path.resolve(process.cwd(), '..', 'skills');
  return fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter(
      (d) =>
        d.isDirectory() &&
        fs.existsSync(path.join(skillsDir, d.name, 'SKILL.md')),
    )
    .map((d) => d.name)
    .sort();
}

export function getSkillMeta(name: string): SkillMeta | null {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) return null;
  const skillPath = path.resolve(process.cwd(), '..', 'skills', name, 'SKILL.md');
  if (!fs.existsSync(skillPath)) return null;
  const fm = parseFrontmatter(fs.readFileSync(skillPath, 'utf8'));
  const description = fm.description ?? '';
  const { what, when } = splitDescription(description);
  return {
    name,
    description,
    what,
    when,
    humanOnly: fm['disable-model-invocation'] === 'true',
  };
}

export function getSkillGroups(): SkillGroup[] {
  const repoRoot = path.resolve(process.cwd(), '..');
  const manifestPath = path.join(repoRoot, 'research', 'skills-manifest.yaml');
  const manifestRaw = fs.readFileSync(manifestPath, 'utf8');
  const entries = parseManifestSkills(manifestRaw);

  const byCluster = new Map<string, SkillItem[]>();
  for (const entry of entries) {
    const skillPath = path.join(repoRoot, 'skills', entry.name, 'SKILL.md');
    if (!fs.existsSync(skillPath)) continue;
    const fm = parseFrontmatter(fs.readFileSync(skillPath, 'utf8'));
    const { what, when } = splitDescription(fm.description ?? '');
    const item: SkillItem = {
      name: entry.name,
      cluster: entry.cluster,
      what,
      when,
      href: `/docs/skills/${entry.name}`,
      humanOnly: fm['disable-model-invocation'] === 'true',
    };
    const list = byCluster.get(entry.cluster) ?? [];
    list.push(item);
    byCluster.set(entry.cluster, list);
  }

  return CLUSTER_ORDER.map(({ id, label }) => ({
    id,
    label,
    skills: (byCluster.get(id) ?? []).sort((a, b) =>
      a.name.localeCompare(b.name),
    ),
  })).filter((g) => g.skills.length > 0);
}
