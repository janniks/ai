import { Copy } from '@/components/copy';

interface ExternalSkill {
  name: string;
  source: string;
  href: string;
  description: string;
  command?: string;
  note?: string;
}

interface ExternalGroup {
  label: string;
  items: ExternalSkill[];
}

const GROUPS: ExternalGroup[] = [
  {
    label: 'React, Next.js & UI',
    items: [
      {
        name: 'vercel-agent-skills',
        source: 'vercel-labs/agent-skills',
        href: 'https://github.com/vercel-labs/agent-skills',
        description:
          'React best practices, composition patterns, view transitions, web design guidelines, and writing guidelines.',
        command: 'npx skills add vercel-labs/agent-skills',
        note: 'Tip: mark disable-model-invocation: true so they cost 0 context tokens until invoked.',
      },
      {
        name: 'react-doctor',
        source: 'millionco/react-doctor',
        href: 'https://github.com/millionco/react-doctor',
        description:
          'Scans React codebases for security, performance, correctness, and architecture issues with a 0–100 score.',
        command: 'npx -y react-doctor@latest . --verbose --diff',
      },
      {
        name: 'agentation',
        source: 'benjitaylor/agentation',
        href: 'https://github.com/benjitaylor/agentation',
        description:
          'Dev-only visual annotation toolbar for Next.js projects to capture element-anchored UI feedback for agents.',
        command: 'npx skills add benjitaylor/agentation',
      },
    ],
  },
  {
    label: 'Swift & Apple',
    items: [
      {
        name: 'swiftui-pro',
        source: 'Paul Hudson (MIT)',
        href: 'https://github.com/twostraws/SwiftUI-Agent-Skill',
        description:
          'Reviews Swift and SwiftUI code for modern APIs, data flow, accessibility, and performance.',
      },
    ],
  },
  {
    label: 'Research, Specs & Prompting',
    items: [
      {
        name: 'research',
        source: 'mattpocock/skills',
        href: 'https://github.com/mattpocock/skills',
        description:
          'Structured codebase and documentation research workflow.',
        command: 'npx skills add mattpocock/skills/research',
      },
      {
        name: 'codebase-design',
        source: 'mattpocock/skills',
        href: 'https://github.com/mattpocock/skills',
        description:
          'Shared deep-module vocabulary used alongside spec creation and architecture improvement.',
        command: 'npx skills add mattpocock/skills/codebase-design',
      },
      {
        name: 'grill-me & writing-great-skills',
        source: 'mattpocock/skills',
        href: 'https://github.com/mattpocock/skills',
        description:
          'Interactive design interviews and skill-authoring guidelines from Matt Pocock.',
        command: 'npx skills add mattpocock/skills/grill-me',
      },
    ],
  },
  {
    label: 'Analysis & Harness Tooling',
    items: [
      {
        name: 'composto',
        source: 'composto-ai',
        href: 'https://www.npmjs.com/package/composto-ai',
        description:
          'Static JS/TS codebase analysis to answer symbol and dependency questions cheaply without reading full files.',
        command: 'npx composto-ai',
      },
      {
        name: 'ax (retro / efficient-dispatch)',
        source: 'Necmttn/ax',
        href: 'https://github.com/Necmttn/ax',
        description:
          'Agent-experience retrospective loop and model-routing dispatch skills.',
        command: 'npx skills add Necmttn/ax',
      },
    ],
  },
];

export function ExternalSkills() {
  return (
    <div className="not-prose space-y-10">
      {GROUPS.map((group) => (
        <section key={group.label} className="space-y-3">
          <div className="flex items-baseline gap-2">
            <h2 className="text-sm font-semibold tracking-tight text-fd-foreground">
              {group.label}
            </h2>
            <span className="font-mono text-xs text-fd-foreground/45">
              {group.items.length}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {group.items.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between gap-3 rounded-xl bg-fd-foreground/[0.04] p-4 dark:bg-fd-foreground/[0.06]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[13.5px] font-medium text-fd-foreground underline-offset-4 hover:underline"
                    >
                      {item.name}
                    </a>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[11.5px] text-fd-foreground/55 underline-offset-4 transition-colors duration-150 hover:text-fd-foreground hover:underline"
                    >
                      {item.source}
                    </a>
                  </div>
                  <p className="text-[13px] leading-[1.55] text-fd-foreground/70">
                    {item.description}
                  </p>
                  {item.note ? (
                    <p className="text-[12px] leading-[1.45] text-fd-foreground/55">
                      {item.note}
                    </p>
                  ) : null}
                </div>
                {item.command ? (
                  <div>
                    <Copy
                      text={item.command}
                      className="rounded-lg px-2 py-1 text-[11.5px]"
                    />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
