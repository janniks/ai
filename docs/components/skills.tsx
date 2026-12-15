'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { SkillGroup, SkillItem } from '@/lib/skills';
import { Copy } from '@/components/copy';
import { AgentInvoke } from '@/components/agent-invoke';

interface SkillsProps {
  groups: SkillGroup[];
}

function ArrowRightIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Skills({ groups }: SkillsProps) {
  const firstSkill = groups[0]?.skills[0] ?? null;
  const [active, setActive] = useState<SkillItem | null>(firstSkill);

  return (
    <section className="py-12 sm:py-16">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-semibold tracking-tight text-fd-foreground">
          Skills
        </h2>
        <span className="font-mono text-xs text-fd-foreground/45">
          {groups.reduce((sum, g) => sum + g.skills.length, 0)} shipped
        </span>
      </div>

      {active ? (
        <div className="sticky top-14 z-10 -mx-2 mb-4 px-2">
          <div className="bg-fd-background pt-3 pb-1">
            <div
              key={active.name}
              className="flex h-[11.5rem] flex-col justify-between rounded-2xl bg-fd-foreground/[0.04] p-4 transition-opacity duration-200 ease-out dark:bg-fd-foreground/[0.06] motion-reduce:transition-none sm:h-44 sm:px-5 sm:py-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[13px] font-medium text-fd-foreground">
                    {active.name}
                  </span>
                  {active.humanOnly ? (
                    <AgentInvoke name={active.name} humanOnly compact />
                  ) : null}
                </div>
                <p className="line-clamp-2 text-[15px] leading-[1.55] text-fd-foreground">
                  {active.what}
                </p>
                {active.when ? (
                  <p className="line-clamp-1 text-[13px] leading-[1.5] text-fd-foreground/65">
                    {active.when}
                  </p>
                ) : null}
              </div>
              <div className="flex items-center justify-between gap-3 pt-2">
                <Copy
                  text={`npx skills add janniks/ai/${active.name}`}
                  compact
                  truncate
                  className="rounded-lg py-1 leading-[1.35]"
                />
                <Link
                  href={active.href}
                  className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-fd-foreground/[0.05] px-2.5 py-1 text-[12.5px] font-medium text-fd-foreground/80 transition-colors duration-150 hover:bg-fd-foreground/[0.09] hover:text-fd-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ai-accent)] dark:bg-fd-foreground/[0.07] dark:hover:bg-fd-foreground/[0.12] motion-reduce:transition-none"
                >
                  <span>Open skill</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </Link>
              </div>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none h-6 bg-gradient-to-b from-fd-background to-transparent"
          />
        </div>
      ) : null}

      <div className="divide-y divide-fd-foreground/[0.06]">
        {groups.map((group) => (
          <div
            key={group.id}
            className="grid grid-cols-1 gap-2.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-[8.5rem_1fr] sm:items-baseline sm:gap-5"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-[13px] font-medium text-fd-foreground/75">
                {group.label}
              </span>
              <span className="font-mono text-[11px] text-fd-foreground/40">
                {group.skills.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => {
                const isSelected = active?.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onMouseEnter={() => setActive(skill)}
                    onFocus={() => setActive(skill)}
                    onClick={() => setActive(skill)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[13px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ai-accent)] motion-reduce:transition-none cursor-pointer ${
                      isSelected
                        ? 'bg-fd-foreground/[0.11] text-fd-foreground dark:bg-fd-foreground/[0.16]'
                        : 'bg-fd-foreground/[0.04] text-fd-foreground/80 hover:bg-fd-foreground/[0.07] hover:text-fd-foreground dark:bg-fd-foreground/[0.06] dark:hover:bg-fd-foreground/[0.1]'
                    }`}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
