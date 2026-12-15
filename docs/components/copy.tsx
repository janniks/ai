'use client';

import { useEffect, useRef, useState } from 'react';

interface CopyProps {
  text: string;
  label?: string;
  prefix?: string;
  className?: string;
}

export function Copy({ text, label, prefix, className = '' }: CopyProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Copy ${text}`}
      className={`group inline-grid items-center rounded-xl bg-fd-foreground/[0.04] px-3 py-2 font-mono text-[13px] text-fd-foreground transition-colors duration-150 hover:bg-fd-foreground/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ai-accent)] dark:bg-fd-foreground/[0.06] dark:hover:bg-fd-foreground/[0.1] motion-reduce:transition-none cursor-pointer ${className}`}
    >
      <span
        className={`col-start-1 row-start-1 flex items-center gap-2 transition-opacity duration-200 ease-out motion-reduce:transition-none ${
          copied ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {prefix ? (
          <span className="select-none text-fd-foreground/45">{prefix}</span>
        ) : null}
        <span>{label ?? text}</span>
      </span>
      <span
        aria-live="polite"
        className={`col-start-1 row-start-1 text-center text-fd-foreground/75 transition-opacity duration-200 ease-out motion-reduce:transition-none ${
          copied ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Copied
      </span>
    </button>
  );
}
