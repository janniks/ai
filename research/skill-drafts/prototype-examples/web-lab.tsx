"use client";

// Dev-only tabbed web lab: organizes tunable clusters into tabs, pairs live
// knobs with light/dark variant previews, supports star/downvote voting,
// learning reshuffle, diff-only copy, reset, and live apply without reload.

import { useEffect, useMemo, useState } from "react";

const isDev = process.env.NODE_ENV === "development";

type Vote = "star" | "down";
type Filter = "all" | "starred" | "unrated";
type Values = { radius: number; padding: number; density: "cozy" | "compact"; autoFocus: boolean };
type Variant = { id: string; name: string; values: Values };

const DEFAULTS: Values = { radius: 12, padding: 16, density: "cozy", autoFocus: false };
const SEEDS: Variant[] = [
  { id: "v01", name: "01 default", values: DEFAULTS },
  { id: "v02", name: "02 sharp", values: { ...DEFAULTS, radius: 4, padding: 12, density: "compact" } },
  { id: "v03", name: "03 pill", values: { ...DEFAULTS, radius: 22, padding: 20, density: "cozy" } },
];

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(n)));

function applyTokens(v: Values) {
  const root = document.documentElement.style;
  root.setProperty("--card-radius", `${v.radius}px`);
  root.setProperty("--card-padding", `${v.padding}px`);
  root.setProperty("--card-density", v.density);
}

/** Sample visual knobs near starred variants and away from downvoted ones. */
function remixValues(variants: Variant[], votes: Record<string, Vote>, base: Values): Values {
  const starred = variants.filter((v) => votes[v.id] === "star");
  const downed = variants.filter((v) => votes[v.id] === "down");
  const sample = (key: "radius" | "padding", lo: number, hi: number) => {
    const anchor = starred.length ? starred[Math.floor(Math.random() * starred.length)].values[key] : null;
    for (let i = 0; i < 8; i++) {
      const pick = anchor != null
        ? clamp(anchor + (Math.random() - 0.5) * (hi - lo) * 0.35, lo, hi)
        : clamp(lo + Math.random() * (hi - lo), lo, hi);
      if (downed.every((d) => Math.abs(d.values[key] - pick) > (hi - lo) * 0.12)) return pick;
    }
    return clamp(lo + Math.random() * (hi - lo), lo, hi);
  };
  return {
    radius: sample("radius", 0, 28),
    padding: sample("padding", 8, 28),
    density: Math.random() < 0.5 ? "cozy" : "compact",
    autoFocus: base.autoFocus, // Non-visual behavior knob is excluded from randomization.
  };
}

function PreviewCard({ values, theme }: { values: Values; theme: "light" | "dark" }) {
  const dark = theme === "dark";
  return (
    <div className={dark ? "rounded bg-neutral-950 p-3 text-neutral-100" : "rounded bg-neutral-100 p-3 text-neutral-900"}>
      <div
        className={dark ? "border border-neutral-800 bg-neutral-900" : "border border-neutral-200 bg-white"}
        style={{ borderRadius: values.radius, padding: values.padding }}
      >
        <div className="text-xs font-medium">{values.density === "compact" ? "Compact Card" : "Cozy Card"}</div>
        <div className="mt-1 text-[11px] opacity-60">r:{values.radius} p:{values.padding}</div>
      </div>
    </div>
  );
}

const CLUSTERS = ["card", "panel"] as const;
type Cluster = (typeof CLUSTERS)[number];

export function WebLab() {
  const [cluster, setCluster] = useState<Cluster>("card");
  const key = `lab:${cluster}`;
  const [values, setValues] = useState<Values>(DEFAULTS);
  const [variants, setVariants] = useState<Variant[]>(SEEDS);
  const [votes, setVotes] = useState<Record<string, Vote>>({});
  const [filter, setFilter] = useState<Filter>("all");
  const [nextNum, setNextNum] = useState(SEEDS.length + 1);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : null;
      setValues(parsed?.values ? { ...DEFAULTS, ...parsed.values } : DEFAULTS);
      setVotes(parsed?.votes ?? {});
    } catch {}
  }, [key]);

  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify({ values, votes })); } catch {}
  }, [key, values, votes]);

  const diff = useMemo(() => {
    const overrides = Object.fromEntries(
      (Object.keys(DEFAULTS) as (keyof Values)[]).filter((k) => values[k] !== DEFAULTS[k]).map((k) => [k, values[k]]),
    );
    const starred = variants.filter((v) => votes[v.id] === "star").map((v) => v.name);
    return { cluster, overrides, starred };
  }, [cluster, values, variants, votes]);

  if (!isDev) return null;

  const toggleVote = (id: string, vote: Vote) =>
    setVotes((prev) => {
      const next = { ...prev };
      if (next[id] === vote) delete next[id]; else next[id] = vote;
      return next;
    });

  const reshuffle = () => {
    const created: Variant[] = Array.from({ length: 3 }, (_, i) => {
      const n = String(nextNum + i).padStart(2, "0");
      return { id: `v${n}`, name: `${n} remix`, values: remixValues(variants, votes, values) };
    });
    setNextNum((n) => n + 3);
    setVariants((prev) => [...prev.filter((v) => votes[v.id] === "star" || v.id === "v01"), ...created]);
  };

  const reset = () => { setValues(DEFAULTS); applyTokens(DEFAULTS); }; // Preserves votes.

  const visible = variants.filter((v) =>
    filter === "starred" ? votes[v.id] === "star" : filter === "unrated" ? !votes[v.id] : true,
  );

  return (
    <section className="space-y-4 p-4 font-sans text-sm">
      <nav className="flex gap-2 border-b pb-2" role="tablist">
        {CLUSTERS.map((tab) => (
          <button key={tab} role="tab" aria-selected={cluster === tab} onClick={() => setCluster(tab)} className={`rounded px-2.5 py-1 text-xs ${cluster === tab ? "bg-neutral-900 text-white" : "bg-neutral-200"}`}>{tab}</button>
        ))}
      </nav>

      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1">
          {(["all", "starred", "unrated"] as Filter[]).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`rounded px-2 py-1 text-xs ${filter === f ? "bg-neutral-900 text-white" : "bg-neutral-200"}`}>{f}</button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={reshuffle} className="rounded bg-neutral-200 px-2.5 py-1 text-xs">Reshuffle</button>
          <button onClick={() => applyTokens(values)} className="rounded bg-neutral-900 px-2.5 py-1 text-xs text-white">Apply</button>
          <button onClick={() => navigator.clipboard?.writeText(JSON.stringify(diff, null, 2))} className="rounded bg-neutral-200 px-2.5 py-1 text-xs">Copy diff</button>
          <button onClick={reset} className="rounded bg-neutral-200 px-2.5 py-1 text-xs">Reset</button>
        </div>
      </header>

      <div className="grid gap-3 rounded border p-3 sm:grid-cols-3">
        <label className="text-xs">radius ({values.radius})<input type="range" min={0} max={28} value={values.radius} onChange={(e) => setValues({ ...values, radius: +e.target.value })} className="block w-full" /></label>
        <label className="text-xs">padding ({values.padding})<input type="range" min={8} max={28} value={values.padding} onChange={(e) => setValues({ ...values, padding: +e.target.value })} className="block w-full" /></label>
        <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={values.autoFocus} onChange={(e) => setValues({ ...values, autoFocus: e.target.checked })} />autoFocus (behavior)</label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((v) => (
          <article key={v.id} onClick={() => setValues(v.values)} className={`cursor-pointer space-y-2 rounded border p-3 ${votes[v.id] === "down" ? "opacity-40" : ""}`}>
            <div className="flex items-center justify-between">
              <span className="select-all font-mono text-xs">{v.name}</span>
              <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => toggleVote(v.id, "star")} aria-pressed={votes[v.id] === "star"}>★</button>
                <button onClick={() => toggleVote(v.id, "down")} aria-pressed={votes[v.id] === "down"}>👎</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <PreviewCard values={v.values} theme="light" />
              <PreviewCard values={v.values} theme="dark" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
