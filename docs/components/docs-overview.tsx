import Link from 'next/link';
import { getSkillGroups } from '@/lib/skills';
import { Copy } from '@/components/copy';
import { WhereToNext } from '@/components/where-to-next';

const DOCS_NEXT_CARDS = [
  {
    title: 'My Skills',
    description: 'Card grid of all shipped skills and external reference skills.',
    href: '/docs/skills',
  },
  {
    title: 'Ideas',
    description: 'Workflow and harness experiments I want to explore.',
    href: '/docs/ideas',
  },
  {
    title: 'Prompts',
    description:
      'Setup prompts (/agents, /server, /status) and composable agent-lock snippets.',
    href: '/docs/prompts',
  },
];

export function DocsOverview() {
  const groups = getSkillGroups();
  const total = groups.reduce((sum, g) => sum + g.skills.length, 0);

  return (
    <div className="not-prose space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-fd-foreground/[0.04] p-4 dark:bg-fd-foreground/[0.06] sm:p-5">
        <div className="space-y-1">
          <div className="text-sm font-medium text-fd-foreground">
            Install the collection
          </div>
          <p className="text-[13px] text-fd-foreground/65">
            {total} skills across {groups.length} groups, or install a single
            skill with{' '}
            <code className="font-mono text-[12px] text-fd-foreground/85">
              janniks/ai/&lt;name&gt;
            </code>
            .
          </p>
        </div>
        <Copy text="npx skills add janniks/ai" prefix="$" />
      </div>

      <div className="space-y-8">
        {groups.map((group) => (
          <section key={group.id} className="space-y-2.5">
            <div className="flex items-baseline justify-between px-1">
              <h2 className="text-sm font-semibold tracking-tight text-fd-foreground">
                {group.label}
              </h2>
              <span className="font-mono text-xs text-fd-foreground/45">
                {group.skills.length}
              </span>
            </div>
            <div className="overflow-hidden rounded-xl bg-fd-foreground/[0.03] divide-y divide-fd-foreground/[0.06] dark:bg-fd-foreground/[0.05]">
              {group.skills.map((skill) => (
                <Link
                  key={skill.name}
                  href={skill.href}
                  className="group grid grid-cols-1 items-baseline gap-1 px-3.5 py-2.5 transition-colors duration-150 hover:bg-fd-foreground/[0.05] dark:hover:bg-fd-foreground/[0.07] sm:grid-cols-[12rem_1fr_auto] sm:gap-4"
                >
                  <span className="font-mono text-[13px] font-medium text-fd-foreground">
                    {skill.name}
                  </span>
                  <span className="line-clamp-1 text-[13px] text-fd-foreground/70 group-hover:text-fd-foreground/90">
                    {skill.what}
                  </span>
                  <span className="hidden font-mono text-[11px] text-fd-foreground/45 sm:inline">
                    {skill.humanOnly ? 'invoke' : 'auto'}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="pt-2">
        <WhereToNext cards={DOCS_NEXT_CARDS} />
      </div>
    </div>
  );
}
