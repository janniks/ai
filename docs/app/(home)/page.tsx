import type { Metadata } from 'next';
import Link from 'next/link';
import { Copy } from '@/components/copy';
import { Skills } from '@/components/skills';
import { WhereToNext } from '@/components/where-to-next';
import { getSkillGroups } from '@/lib/skills';

export const metadata: Metadata = {
  title: 'janniks-ai — Agent skills',
  description:
    'There are plenty of agent skills out there. These are mine — small, opinionated, and mostly built from real sessions.',
};

const NEXT_CARDS = [
  {
    title: 'Docs',
    description: 'Browse every skill, full source, and workflow notes.',
    href: '/docs',
  },
  {
    title: 'Prompts',
    description: 'Setup prompts and composable snippets for AGENTS.md.',
    href: '/docs/prompts',
  },
  {
    title: 'Ideas',
    description: 'Workflow and harness experiments I want to explore.',
    href: '/docs/ideas',
  },
];

export default function HomePage() {
  const groups = getSkillGroups();

  return (
    <main className="mx-auto w-full max-w-[720px] px-5 sm:px-8">
      <section className="pt-20 sm:pt-28">
        <img
          src="/logo.png"
          width={40}
          height={40}
          alt="janniks-ai"
          className="mb-6 rounded-[10px]"
        />
        <h1 className="text-[30px] font-semibold leading-[1.15] tracking-tight sm:text-[36px]">
          <span className="text-fd-foreground/70">
            There are plenty of skills.
          </span>
          <br />
          <span className="text-fd-foreground">These are mine.</span>
        </h1>
        <p className="mt-3 max-w-[34rem] text-[17px] leading-[1.55] text-balance text-fd-foreground/65">
          Small, plain-text skills for coding agents, mostly pulled from real
          sessions. Take the whole set or just the ones you want.
        </p>
        <div className="mt-8">
          <Copy text="npx skills add janniks/ai" prefix="$" />
        </div>
      </section>

      <Skills groups={groups} />

      <div className="py-12">
        <WhereToNext cards={NEXT_CARDS} />
      </div>

      <footer className="flex items-center justify-between pt-8 pb-16 font-mono text-xs text-fd-foreground/65">
        <span>janniks-ai MIT 2026</span>
        <nav className="flex items-center gap-4">
          <Link
            href="/docs"
            className="transition-colors duration-150 hover:text-fd-foreground motion-reduce:transition-none"
          >
            docs
          </Link>
          <Link
            href="/course"
            className="transition-colors duration-150 hover:text-fd-foreground motion-reduce:transition-none"
          >
            course
          </Link>
          <a
            href="https://github.com/janniks/ai"
            target="_blank"
            rel="noreferrer"
            className="transition-colors duration-150 hover:text-fd-foreground motion-reduce:transition-none"
          >
            github
          </a>
        </nav>
      </footer>
    </main>
  );
}
