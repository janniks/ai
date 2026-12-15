'use client';

import { useEffect, useState } from 'react';

type AgentId = 'claude' | 'codex' | 'pi' | 'opencode' | 'cursor';

interface AgentDef {
  id: AgentId;
  label: string;
  format: (name: string) => string;
}

const AGENTS: AgentDef[] = [
  { id: 'claude', label: 'Claude Code', format: (n) => `/${n}` },
  { id: 'codex', label: 'Codex', format: (n) => `$${n}` },
  { id: 'pi', label: 'Pi', format: (n) => `/skill:${n}` },
  { id: 'opencode', label: 'OpenCode', format: (n) => `use ${n} skill` },
  { id: 'cursor', label: 'Cursor', format: (n) => `/${n}` },
];

const STORAGE_KEY = 'janniks-ai:agent';
const CHANGE_EVENT = 'janniks-ai:agent-change';

function AgentIcon({
  id,
  compact = false,
  className = 'h-4 w-4',
}: {
  id: AgentId;
  compact?: boolean;
  className?: string;
}) {
  switch (id) {
    case 'claude':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`${className} shrink-0`}
        >
          <path
            clipRule="evenodd"
            fillRule="evenodd"
            fill={compact ? 'currentColor' : '#D97757'}
            d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z"
          />
        </svg>
      );
    case 'codex':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          fillRule="evenodd"
          aria-hidden="true"
          className={`${className} shrink-0`}
        >
          <path
            clipRule="evenodd"
            d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"
          />
        </svg>
      );
    case 'pi':
      return (
        <svg
          viewBox="0 0 560 560"
          fill="currentColor"
          aria-hidden="true"
          className={`${className} shrink-0 scale-[0.81]`}
        >
          <path d="M420 280H280V140H0V0H420V280Z" />
          <path d="M560 560H420V280H560V560Z" />
          <path d="M140 560H0V140H140V280H280V420H140V560Z" />
        </svg>
      );
    case 'opencode':
      return (
        <svg
          viewBox="96 96 320 320"
          fill="none"
          aria-hidden="true"
          className={`${className} shrink-0 scale-90`}
        >
          <path
            d="M320 224V352H192V224H320Z"
            fill="currentColor"
            fillOpacity="0.35"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M384 416H128V96H384V416ZM320 160H192V352H320V160Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'cursor':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={`${className} shrink-0 scale-90`}
        >
          <path d="M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23" />
        </svg>
      );
  }
}

function readStoredAgent(): AgentId {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY) as AgentId | null;
    if (val && AGENTS.some((a) => a.id === val)) return val;
  } catch {
    // ignore storage errors
  }
  return 'claude';
}

function useSharedAgent(): [AgentDef, () => void] {
  const [agentId, setAgentId] = useState<AgentId>('claude');

  useEffect(() => {
    setAgentId(readStoredAgent());

    const onCustom = (e: Event) => {
      const next = (e as CustomEvent<AgentId>).detail;
      if (next && AGENTS.some((a) => a.id === next)) setAgentId(next);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setAgentId(readStoredAgent());
    };

    window.addEventListener(CHANGE_EVENT, onCustom);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(CHANGE_EVENT, onCustom);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  function cycle() {
    const idx = AGENTS.findIndex((a) => a.id === agentId);
    const next = AGENTS[(idx + 1) % AGENTS.length].id;
    setAgentId(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent<AgentId>(CHANGE_EVENT, { detail: next }));
  }

  const current = AGENTS.find((a) => a.id === agentId) ?? AGENTS[0];
  return [current, cycle];
}

interface AgentInvokeProps {
  name: string;
  humanOnly?: boolean;
  compact?: boolean;
}

export function AgentInvoke({
  name,
  humanOnly = false,
  compact = false,
}: AgentInvokeProps) {
  const [agent, cycle] = useSharedAgent();
  const syntax = agent.format(name);

  if (compact) {
    return (
      <button
        type="button"
        onClick={cycle}
        title={`${agent.label} — click to switch agent`}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-fd-foreground/[0.06] px-2 py-0.5 font-mono text-[11px] text-fd-foreground/80 transition-colors duration-150 hover:bg-fd-foreground/[0.11] hover:text-fd-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ai-accent)] dark:bg-fd-foreground/[0.09] dark:hover:bg-fd-foreground/[0.15] motion-reduce:transition-none"
      >
        <AgentIcon id={agent.id} compact className="h-3.5 w-3.5" />
        <span>{syntax}</span>
      </button>
    );
  }

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-fd-foreground/[0.04] px-3.5 py-2.5 text-[13px] dark:bg-fd-foreground/[0.06]">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={cycle}
          aria-label={`Switch agent (current: ${agent.label})`}
          title={`${agent.label} — click to switch agent`}
          className="inline-flex cursor-pointer items-center justify-center text-fd-foreground opacity-85 transition-opacity duration-150 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ai-accent)] motion-reduce:transition-none"
        >
          <AgentIcon id={agent.id} className="h-4 w-4" />
        </button>
        <code className="font-mono text-[12.5px] text-fd-foreground">
          {syntax}
        </code>
      </div>
      <span className="font-mono text-[11.5px] text-fd-foreground/50">
        {humanOnly
          ? 'manual invoke · 0 context tokens at rest'
          : 'auto or manual invoke'}
      </span>
    </div>
  );
}
