"use client";

// Dev-only inline variant picker: renders a compact row of dots and the active
// variant's stable name directly beneath a component so picks can be flipped in
// place and referenced by name. Production builds always return the baseline
// default and render nothing.

import { useEffect, useState } from "react";

const isDev = process.env.NODE_ENV === "development";

export type VariantOption<T extends string = string> = {
  id: T;
  label: string; // Stable, visible name, e.g. "01 baseline", "02 compact"
};

/** Remember a named variant choice per `key` in localStorage; first option is baseline. */
export function useVariantPick<T extends string>(
  key: string,
  options: readonly VariantOption<T>[],
) {
  const baseline = options[0].id;
  const [active, setActive] = useState<T>(baseline);

  useEffect(() => {
    if (!isDev) return;
    try {
      const saved = localStorage.getItem(`proto:pick:${key}`) as T | null;
      if (saved && options.some((o) => o.id === saved)) setActive(saved);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }, [key, options]);

  const select = (id: T) => {
    if (!isDev) return;
    setActive(id);
    try {
      localStorage.setItem(`proto:pick:${key}`, id);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  };

  return [isDev ? active : baseline, select] as const;
}

/** Compact dot-and-label switcher placed under the real component. */
export function InlinePicker<T extends string>({
  label,
  options,
  active,
  onSelect,
  className = "mt-2",
}: {
  label: string;
  options: readonly VariantOption<T>[];
  active: T;
  onSelect: (id: T) => void;
  className?: string;
}) {
  const [hovered, setHovered] = useState<T | null>(null);
  if (!isDev) return null;

  const shown = options.find((o) => o.id === (hovered ?? active)) ?? options[0];

  return (
    <div className={`flex flex-col items-center gap-1 ${className}`}>
      <div
        className="flex items-center justify-center gap-1.5"
        onPointerLeave={() => setHovered(null)}
      >
        {options.map((opt) => {
          const isCurrent = opt.id === active;
          return (
            <button
              key={opt.id}
              type="button"
              aria-label={`${label}: ${opt.label}`}
              aria-current={isCurrent ? "true" : undefined}
              onClick={() => onSelect(opt.id)}
              onPointerEnter={() => setHovered(opt.id)}
              className="cursor-pointer py-1.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                  isCurrent
                    ? "w-7 bg-neutral-800 dark:bg-neutral-200"
                    : "w-1.5 bg-neutral-400/40 hover:bg-neutral-500/70"
                }`}
              />
            </button>
          );
        })}
      </div>
      <span className="select-all font-mono text-[10px] leading-none text-neutral-500">
        {label}: <span className="text-neutral-800 dark:text-neutral-200">{shown.label}</span>
      </span>
    </div>
  );
}
