import fs from 'node:fs';
import path from 'node:path';
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock';

function collectExtraFiles(rootDir: string, relBase = ''): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    const full = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectExtraFiles(full, rel));
    } else if (rel !== 'SKILL.md') {
      results.push(rel);
    }
  }
  return results.sort();
}

function langFor(relPath: string): string {
  const ext = path.extname(relPath).toLowerCase();
  const map: Record<string, string> = {
    '.md': 'md',
    '.mdx': 'mdx',
    '.ts': 'ts',
    '.tsx': 'tsx',
    '.js': 'js',
    '.jsx': 'jsx',
    '.swift': 'swift',
    '.sh': 'bash',
    '.py': 'python',
    '.json': 'json',
    '.yaml': 'yaml',
    '.yml': 'yaml',
    '.css': 'css',
    '.html': 'html',
  };
  return map[ext] ?? 'text';
}

export function SkillSource({ name }: { name: string }) {
  const skillDir = path.join(process.cwd(), '..', 'skills', name);
  const code = fs.readFileSync(path.join(skillDir, 'SKILL.md'), 'utf8');
  const extras = collectExtraFiles(skillDir);

  return (
    <div className="space-y-6">
      <div className="skill-source-wrap">
        <DynamicCodeBlock lang="md" code={code} />
      </div>

      {extras.length > 0 ? (
        <div className="not-prose space-y-3">
          <div className="flex items-baseline justify-between">
            <h4 className="text-sm font-semibold text-fd-foreground">
              Bundled files
            </h4>
            <span className="font-mono text-xs text-fd-foreground/50">
              {extras.length} {extras.length === 1 ? 'file' : 'files'} included
              on install
            </span>
          </div>
          <div className="space-y-2">
            {extras.map((rel) => {
              const content = fs.readFileSync(path.join(skillDir, rel), 'utf8');
              const lang = langFor(rel);
              const lineCount = content.split(/\r?\n/).length;
              const isMarkdown = lang === 'md' || lang === 'mdx';
              return (
                <details
                  key={rel}
                  className="group rounded-xl bg-fd-foreground/[0.04] px-3.5 py-2.5 dark:bg-fd-foreground/[0.06]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[13px] font-medium text-fd-foreground">
                    <span className="font-mono">{rel}</span>
                    <span className="font-mono text-[11.5px] text-fd-foreground/50">
                      {lineCount} lines
                    </span>
                  </summary>
                  <div
                    className={`mt-3 ${isMarkdown ? 'skill-source-wrap' : ''}`}
                  >
                    <DynamicCodeBlock lang={lang} code={content} />
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
