import Link from 'next/link';
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock';
import { Copy } from '@/components/copy';
import { getAllPromptDocs } from '@/lib/prompts';

const SETUP_PROMPTS = [
  {
    path: '/agents',
    title: 'Repo setup',
    description:
      'Feed to an agent to write AGENTS.md, seed PAPERCUTS.md and UNSURE.md, and install skills. Raw template lives at /AGENTS.md.',
  },
  {
    path: '/server',
    title: 'Server bootstrap',
    description:
      'Feed to an agent on a fresh Linux/Ubuntu box to install essentials (tmux, git, mosh, node) and configure dotfiles.',
  },
  {
    path: '/status',
    title: 'Claude Code statusline',
    description:
      'Installs ~/.claude/statusline-command.sh and wires it into ~/.claude/settings.json.',
  },
  {
    path: '/changelog',
    title: 'Workflow changelog',
    description:
      'Dated entries checked by /agents when upgrading an existing AGENTS.md without clobbering project notes.',
  },
];

const EXAMPLE_AGENTS_JSON = `{
  "targets": {
    "AGENTS.md": [
      "github:janniks/ai/prompts/philosophy.md#simplicity",
      "github:janniks/ai/prompts/philosophy.md#scope-and-changes",
      "github:janniks/ai/prompts/workflow.md#unsure-and-decisions",
      "github:janniks/ai/prompts/workflow.md#git-key",
      "github:janniks/ai/prompts/communication.md#plain-technical-english",
      "github:janniks/ai/prompts/code-style.md#naming-and-conventions",
      "github:janniks/ai/prompts/typescript.md#typescript-style"
    ]
  }
}`;

export function PromptsOverview() {
  const docs = getAllPromptDocs();
  const totalSections = docs.reduce((sum, d) => sum + d.sections.length, 0);

  return (
    <div className="not-prose space-y-10">
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-fd-foreground">
            Setup prompts
          </h2>
          <a
            href="/AGENTS.md"
            className="font-mono text-xs text-fd-foreground/55 underline-offset-4 hover:text-fd-foreground hover:underline"
          >
            raw /AGENTS.md
          </a>
        </div>
        <p className="text-[13px] leading-[1.55] text-fd-foreground/65">
          Raw Markdown instructions served directly from this site — paste a URL
          into an agent to bootstrap a repo, a server, or a statusline.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SETUP_PROMPTS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="group flex flex-col justify-between rounded-xl bg-fd-foreground/[0.04] p-3.5 transition-colors duration-150 hover:bg-fd-foreground/[0.07] dark:bg-fd-foreground/[0.06] dark:hover:bg-fd-foreground/[0.1]"
            >
              <div className="space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[13px] font-medium text-fd-foreground">
                    {item.path}
                  </span>
                  <span className="text-[11.5px] text-fd-foreground/50">
                    {item.title}
                  </span>
                </div>
                <p className="text-[12.5px] leading-[1.5] text-fd-foreground/65">
                  {item.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-4 border-t border-fd-foreground/[0.08] pt-8">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold tracking-tight text-fd-foreground">
            Composable snippets ({docs.length} files, {totalSections} sections)
          </h2>
          <p className="text-[13px] leading-[1.55] text-fd-foreground/65">
            Pure Markdown with no frontmatter so{' '}
            <code className="font-mono text-[12px] text-fd-foreground/85">
              agent-lock
            </code>{' '}
            can pull a whole file or any{' '}
            <code className="font-mono text-[12px] text-fd-foreground/85">
              #section
            </code>{' '}
            into <code className="font-mono text-[12px]">AGENTS.md</code>, a
            style guide, or a skill across devices.
          </p>
        </div>

        <div className="space-y-3">
          {docs.map((doc) => (
            <div
              key={doc.slug}
              className="rounded-xl bg-fd-foreground/[0.04] p-4 dark:bg-fd-foreground/[0.06]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <Link
                    href={doc.href}
                    className="text-[15px] font-semibold tracking-tight text-fd-foreground underline-offset-4 hover:underline"
                  >
                    {doc.title}
                  </Link>
                  <span className="font-mono text-[12px] text-fd-foreground/50">
                    prompts/{doc.slug}.md
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <a
                    href={doc.rawUrl}
                    className="rounded-md bg-fd-foreground/[0.05] px-2 py-0.5 font-mono text-[11px] leading-5 text-fd-foreground/75 transition-colors duration-150 hover:bg-fd-foreground/[0.09] hover:text-fd-foreground dark:bg-fd-foreground/[0.08] dark:hover:bg-fd-foreground/[0.13]"
                  >
                    raw .md
                  </a>
                  <Link
                    href={doc.href}
                    aria-label={`Open ${doc.title}`}
                    title={`Open ${doc.title}`}
                    className="inline-flex items-center justify-center rounded-md bg-fd-foreground/[0.05] p-1 text-fd-foreground/75 transition-colors duration-150 hover:bg-fd-foreground/[0.09] hover:text-fd-foreground dark:bg-fd-foreground/[0.08] dark:hover:bg-fd-foreground/[0.13]"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                    >
                      <path
                        d="M5 11 11 5m0 0H6.5M11 5v4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {doc.sections.map((section) => (
                  <Copy
                    key={section.slug}
                    text={section.githubRef}
                    label={`#${section.slug}`}
                    compact
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-2.5">
        <div className="text-sm font-semibold tracking-tight text-fd-foreground">
          Example <code className="font-mono text-[13px]">agents.json</code>
        </div>
        <p className="text-[13px] text-fd-foreground/65">
          Click any <code className="font-mono text-[12px]">#section</code> chip
          above to copy its{' '}
          <code className="font-mono text-[12px]">agent-lock</code> ref. Both{' '}
          <code className="font-mono text-[12px]">github:janniks/ai/...</code>{' '}
          (commit-SHA pinned) and direct{' '}
          <code className="font-mono text-[12px]">/prompts/&lt;slug&gt;.md</code>{' '}
          URLs work.
        </p>
        <DynamicCodeBlock lang="json" code={EXAMPLE_AGENTS_JSON} />
      </section>
    </div>
  );
}
