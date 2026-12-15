import fs from 'node:fs';
import path from 'node:path';
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock';
import { AgentInvoke } from '@/components/agent-invoke';

function isHumanOnly(name: string): boolean {
  try {
    const p = path.resolve(process.cwd(), '..', 'skills', name, 'SKILL.md');
    const raw = fs.readFileSync(p, 'utf8');
    const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    return Boolean(fm && /^disable-model-invocation:\s*true\s*$/m.test(fm[1]));
  } catch {
    return false;
  }
}

export function SkillInstall({ name }: { name: string }) {
  const humanOnly = isHumanOnly(name);

  return (
    <div className="not-prose mt-4 mb-6">
      <DynamicCodeBlock
        lang="bash"
        code={`npx skills add janniks/ai/${name}`}
      />
      <AgentInvoke name={name} humanOnly={humanOnly} />
    </div>
  );
}
