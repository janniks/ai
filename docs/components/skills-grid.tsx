import Link from 'next/link';
import { getSkillGroups } from '@/lib/skills';

const REFERENCE_SKILLS = [
  {
    name: 'research',
    source: 'mattpocock/skills',
    description: 'Deep codebase and documentation research workflow.',
    href: 'https://github.com/mattpocock/skills',
    install: 'npx skills add mattpocock/skills/research',
  },
  {
    name: 'swiftui-pro',
    source: 'Paul Hudson (MIT)',
    description:
      'Reviews SwiftUI code for modern APIs, maintainability, and performance.',
    href: 'https://github.com/twostraws/SwiftUI-Agent-Skill',
  },
  {
    name: 'react-doctor',
    source: 'Million.js',
    description:
      'Scans React codebases for security, performance, and correctness issues.',
    href: 'https://github.com/millionco/react-doctor',
    install: 'npx -y react-doctor@latest . --verbose --diff',
  },
  {
    name: 'agentation',
    source: 'benjitaylor/agentation',
    description: 'Dev-only visual annotation toolbar for Next.js projects.',
    href: 'https://github.com/benjitaylor/agentation',
  },
  {
    name: 'vercel-agent-skills',
    source: 'vercel-labs/agent-skills',
    description:
      'React best practices, composition patterns, view transitions, and web design guidelines (kept slash-only).',
    href: 'https://github.com/vercel-labs/agent-skills',
  },
];

export function SkillsGrid() {
  const groups = getSkillGroups();

  return (
    <div className="not-prose space-y-10">
      <div className="space-y-8">
        {groups.map((group) => (
          <section key={group.id} className="space-y-3">
            <div className="flex items-baseline gap-2">
              <h3 className="text-sm font-semibold tracking-tight text-fd-foreground">
                {group.label}
              </h3>
              <span className="font-mono text-xs text-fd-foreground/45">
                {group.skills.length}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.skills.map((skill) => (
                <Link
                  key={skill.name}
                  href={skill.href}
                  className="group flex flex-col justify-between rounded-xl bg-fd-foreground/[0.04] p-3.5 transition-colors duration-150 hover:bg-fd-foreground/[0.07] dark:bg-fd-foreground/[0.06] dark:hover:bg-fd-foreground/[0.1]"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[13px] font-medium text-fd-foreground">
                        {skill.name}
                      </span>
                      {skill.humanOnly ? (
                        <span className="rounded bg-fd-foreground/[0.06] px-1.5 py-0 font-mono text-[10px] leading-4 text-fd-foreground/60 dark:bg-fd-foreground/[0.1]">
                          invoke
                        </span>
                      ) : null}
                    </div>
                    <p className="line-clamp-2 text-[12.5px] leading-[1.5] text-fd-foreground/65">
                      {skill.what}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="flex items-center justify-between gap-4 border-t border-fd-foreground/[0.08] pt-6">
        <div className="space-y-0.5">
          <div className="text-sm font-medium text-fd-foreground">
            External Skills
          </div>
          <p className="text-[13px] text-fd-foreground/65">
            Recommended third-party skills (Vercel, Matt Pocock, SwiftUI Pro,
            React Doctor, Composto, Agentation, ax).
          </p>
        </div>
        <Link
          href="/docs/external-skills"
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-fd-foreground/[0.05] px-3 py-1.5 text-[13px] font-medium text-fd-foreground/85 transition-colors duration-150 hover:bg-fd-foreground/[0.09] hover:text-fd-foreground dark:bg-fd-foreground/[0.07] dark:hover:bg-fd-foreground/[0.12]"
        >
          <span>Browse</span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
          >
            <path
              d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </section>
    </div>
  );
}
