"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Diagram stage — sized to content, no forced empty height. */
export function VisualPanel({
  caption,
  children,
  className = "",
}: {
  caption?: string;
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.figure
      initial={false}
      whileInView={reduce ? undefined : { scale: [0.99, 1] }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
      className={`overflow-hidden rounded-2xl border border-line/80 bg-white ${className}`}
    >
      <div className="p-3 sm:p-4">{children}</div>
      {caption ? (
        <figcaption className="border-t border-line px-4 py-2 text-center text-xs text-muted">
          {caption}
        </figcaption>
      ) : null}
    </motion.figure>
  );
}

function FlowArrow() {
  return (
    <span className="hidden items-center justify-center text-xl font-black text-muted sm:flex" aria-hidden>
      →
    </span>
  );
}

/** part + time → job (hyphen glue). */
export function HyphenGlueDiagram() {
  return (
    <div className="space-y-3" aria-label="Hyphen glues words before a noun">
      <p className="text-center text-xs font-semibold text-muted">
        describing words get glued · noun stays free
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <span className="rounded-2xl bg-[#0369a1] px-4 py-3 text-lg font-bold text-white">part</span>
        <span className="text-2xl font-black text-brand">-</span>
        <span className="rounded-2xl bg-[#0369a1] px-4 py-3 text-lg font-bold text-white">time</span>
        <FlowArrow />
        <span className="rounded-2xl bg-[#0f6b4c] px-5 py-3 text-center">
          <span className="block text-lg font-bold text-white">job</span>
          <span className="block text-xs text-white/80">noun</span>
        </span>
      </div>
      <p className="text-center text-base font-bold text-ink">part-time job</p>
    </div>
  );
}

export function FixCompareChart({
  rows,
}: {
  rows: { bad: string; good: string }[];
}) {
  return (
    <div className="space-y-2" aria-label="Wrong versus correct forms">
      <div className="grid grid-cols-2 gap-2 text-center text-xs font-bold uppercase tracking-wide">
        <p className="rounded-xl bg-bad-soft px-2 py-2 text-bad">Wrong</p>
        <p className="rounded-xl bg-ok-soft px-2 py-2 text-ok">Correct</p>
      </div>
      {rows.map((r) => (
        <div key={r.good} className="grid grid-cols-2 gap-2">
          <p className="rounded-xl border border-bad/20 bg-bad-soft/40 px-3 py-3 text-center text-sm text-bad line-through">
            {r.bad}
          </p>
          <p className="rounded-xl border border-ok/20 bg-ok-soft/50 px-3 py-3 text-center text-sm font-bold text-ok">
            {r.good}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Decision map without line/label overlap. */
export function HyphenDecisionTree() {
  return (
    <div className="space-y-3" aria-label="Hyphen decision tree">
      <div className="rounded-2xl bg-[#0f6b4c] px-4 py-3 text-center text-sm font-semibold text-white sm:text-base">
        Compound before a noun?
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-[#0369a1] px-4 py-4 text-white">
          <p className="text-[11px] font-bold uppercase tracking-wide text-white/70">Yes</p>
          <p className="mt-1 text-lg font-bold">Hyphenate</p>
          <ul className="mt-2 space-y-1 text-sm text-white/90">
            <li>part-time job</li>
            <li>well-deserved speech</li>
          </ul>
        </div>
        <div className="rounded-2xl bg-[#475569] px-4 py-4 text-white">
          <p className="text-[11px] font-bold uppercase tracking-wide text-white/70">Set word</p>
          <p className="mt-1 text-lg font-bold">Keep hyphens</p>
          <ul className="mt-2 space-y-1 text-sm text-white/90">
            <li>mother-in-law</li>
            <li>check-in</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export function OughSoundChart() {
  const families = [
    { tip: "~ go / oo", w: ["though", "through"], c: "#0f6b4c" },
    { tip: "~ off", w: ["cough", "rough"], c: "#0369a1" },
    { tip: "~ uff / ot", w: ["enough", "thought"], c: "#c2410c" },
  ];
  return (
    <div
      className="grid gap-3 sm:grid-cols-3"
      aria-label="Ough sound family groups"
    >
      {families.map((f) => (
        <div
          key={f.tip}
          className="rounded-2xl border-2 px-4 py-4 text-center"
          style={{ borderColor: f.c, background: `${f.c}12` }}
        >
          <p className="text-sm font-bold" style={{ color: f.c }}>
            {f.tip}
          </p>
          <p className="mt-2 text-base font-semibold text-ink">{f.w[0]}</p>
          <p className="text-base font-semibold text-ink/80">{f.w[1]}</p>
        </div>
      ))}
    </div>
  );
}

/** Three clues — HTML so text never overlaps or truncates. */
export function GrammarClueChecklist() {
  const steps = [
    { n: "1", title: "Time word?", tip: "yesterday / last week → past", c: "#0369a1" },
    { n: "2", title: "Who is the subject?", tip: "he / she / it → verb + s", c: "#9a3412" },
    { n: "3", title: "Subject or object?", tip: "doer → I / we · receiver → me / us", c: "#c2410c" },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3" role="list" aria-label="Grammar check steps">
      {steps.map((s) => (
        <div
          key={s.n}
          role="listitem"
          className="rounded-2xl px-4 py-4 text-white"
          style={{ background: s.c }}
        >
          <p className="text-xs font-bold uppercase tracking-wide text-white/70">Step {s.n}</p>
          <p className="mt-1 text-base font-bold leading-snug">{s.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/90">{s.tip}</p>
        </div>
      ))}
    </div>
  );
}

export function SimileMetaphorFork() {
  return (
    <div className="space-y-3" aria-label="Simile or metaphor decision">
      <div className="rounded-2xl bg-ink px-4 py-3 text-center text-sm font-semibold text-white sm:text-base">
        Does the line use like / as?
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-[#0f6b4c] px-4 py-4 text-white">
          <p className="text-sm font-bold uppercase tracking-wide text-white/70">Yes</p>
          <p className="mt-1 text-lg font-bold">Simile</p>
          <p className="mt-1 text-sm text-white/90">howling like a wolf</p>
        </div>
        <div className="rounded-2xl bg-[#0369a1] px-4 py-4 text-white">
          <p className="text-sm font-bold uppercase tracking-wide text-white/70">No</p>
          <p className="mt-1 text-lg font-bold">Metaphor</p>
          <p className="mt-1 text-sm text-white/90">courage turned to stone</p>
        </div>
      </div>
    </div>
  );
}

export function ReadingProofWalkthrough() {
  const rows = [
    { label: "Ask", body: "Why did the people gather?", c: "#0284c7" },
    {
      label: "Proof in the passage",
      body: "“…they came together to share news and support each other.”",
      c: "#0369a1",
    },
    {
      label: "Matching choice",
      body: "To share news and support one another",
      c: "#0f6b4c",
    },
  ];
  return (
    <div className="space-y-2" aria-label="Worked reading example">
      {rows.map((r) => (
        <div key={r.label} className="rounded-2xl px-4 py-3 text-white" style={{ background: r.c }}>
          <p className="text-[11px] font-bold uppercase tracking-wide text-white/70">{r.label}</p>
          <p className="mt-1 text-sm font-semibold leading-relaxed sm:text-base">{r.body}</p>
        </div>
      ))}
    </div>
  );
}

export function GlossaryOppositeTrap() {
  return (
    <div className="space-y-3" aria-label="Opposite trap example">
      <p className="text-center text-sm font-semibold text-muted">Word: oppressed</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-[#0f6b4c] px-4 py-4 text-white">
          <p className="text-[11px] font-bold uppercase tracking-wide text-white/70">Right</p>
          <p className="mt-1 text-base font-semibold leading-snug">
            treated cruelly or unfairly by those in power
          </p>
        </div>
        <div className="rounded-2xl bg-[#b91c1c] px-4 py-4 text-white">
          <p className="text-[11px] font-bold uppercase tracking-wide text-white/70">Trap</p>
          <p className="mt-1 text-base font-semibold leading-snug">
            treated kindly and praised by leaders
          </p>
        </div>
      </div>
    </div>
  );
}

export function CauseEffectActionSorter() {
  const cols = [
    { t: "Cause", c: "#9a3412", items: ["burning fossil fuels", "heat trapped in air"] },
    { t: "Effect", c: "#ea580c", items: ["melting glaciers", "rising seas"] },
    { t: "Action", c: "#0f6b4c", items: ["cut emissions", "use public transport"] },
  ];
  return (
    <div
      className="grid gap-3 sm:grid-cols-3"
      aria-label="Cause effect and action from the climate essay"
    >
      {cols.map((col) => (
        <div key={col.t} className="rounded-2xl px-4 py-4 text-white" style={{ background: col.c }}>
          <p className="text-sm font-bold uppercase tracking-wide text-white/75">{col.t}</p>
          <ul className="mt-3 space-y-2">
            {col.items.map((item) => (
              <li key={item} className="text-sm font-semibold leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function IdiomBridgeDiagram() {
  return (
    <div
      className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]"
      aria-label="Literal image to idiom meaning"
    >
      <div className="rounded-2xl bg-[#7c3aed] px-4 py-5 text-center text-white">
        <p className="text-lg font-bold">Picture</p>
        <p className="mt-1 text-sm text-white/85">ice · cake · water</p>
      </div>
      <p className="text-center text-2xl font-black text-brand">→</p>
      <div className="rounded-2xl bg-[#0f6b4c] px-4 py-5 text-center text-white">
        <p className="text-lg font-bold">Meaning</p>
        <p className="mt-1 text-sm text-white/85">start talk · easy · too hard</p>
      </div>
    </div>
  );
}

export function ParagraphStackDiagram() {
  const blocks = [
    { t: "Hook", d: "grab attention", c: "#0f766e" },
    { t: "Body", d: "reasons + examples", c: "#0369a1" },
    { t: "Close", d: "echo the idea", c: "#0f6b4c" },
  ];
  return (
    <div className="mx-auto max-w-md space-y-2" aria-label="Paragraph stack">
      {blocks.map((b) => (
        <div
          key={b.t}
          className="rounded-2xl px-4 py-4 text-center text-white"
          style={{ background: b.c }}
        >
          <p className="text-lg font-bold">{b.t}</p>
          <p className="text-sm text-white/85">{b.d}</p>
        </div>
      ))}
    </div>
  );
}

export function FigureIcon({ name, large }: { name: string; large?: boolean }) {
  const cls = large ? "h-12 w-16" : "h-10 w-14";
  const n = name.toLowerCase();
  if (n === "simile") {
    return (
      <svg viewBox="0 0 112 64" className={cls} aria-hidden>
        <circle cx="28" cy="32" r="20" fill="#0f6b4c" />
        <text x="56" y="40" textAnchor="middle" fill="#0f6b4c" fontSize="28" fontWeight="900">
          ≈
        </text>
        <circle cx="84" cy="32" r="20" fill="#86efac" />
      </svg>
    );
  }
  if (n === "metaphor") {
    return (
      <svg viewBox="0 0 112 64" className={cls} aria-hidden>
        <rect x="8" y="12" width="96" height="40" rx="20" fill="#0369a1" />
        <text x="56" y="40" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="900">
          IS
        </text>
      </svg>
    );
  }
  if (n === "onomatopoeia") {
    return (
      <svg viewBox="0 0 112 64" className={cls} aria-hidden>
        <path d="M16 48 Q32 8 48 48" stroke="#7c3aed" strokeWidth="5" fill="none" />
        <path d="M48 48 Q64 4 80 48" stroke="#a78bfa" strokeWidth="5" fill="none" />
        <path d="M80 48 Q96 16 108 48" stroke="#7c3aed" strokeWidth="5" fill="none" />
      </svg>
    );
  }
  if (n === "hyperbole") {
    return (
      <svg viewBox="0 0 112 64" className={cls} aria-hidden>
        <path d="M16 56 L56 8 L96 56 Z" fill="#c2410c" />
        <text x="56" y="48" textAnchor="middle" fill="#fff" fontSize="28" fontWeight="900">
          !
        </text>
      </svg>
    );
  }
  if (n === "oxymoron") {
    return (
      <svg viewBox="0 0 112 64" className={cls} aria-hidden>
        <circle cx="40" cy="32" r="22" fill="#be185d" />
        <circle cx="72" cy="32" r="22" fill="#f9a8d4" fillOpacity="0.9" />
      </svg>
    );
  }
  if (n === "alliteration") {
    return (
      <svg viewBox="0 0 112 64" className={cls} aria-hidden>
        <text x="20" y="42" fill="#4d7c0f" fontSize="28" fontWeight="900">
          S
        </text>
        <text x="48" y="42" fill="#65a30d" fontSize="28" fontWeight="900">
          S
        </text>
        <text x="76" y="42" fill="#4d7c0f" fontSize="28" fontWeight="900">
          S
        </text>
      </svg>
    );
  }
  if (n === "idiom") {
    return (
      <svg viewBox="0 0 112 64" className={cls} aria-hidden>
        <rect x="12" y="14" width="40" height="36" rx="10" fill="#0e7490" />
        <text x="32" y="38" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">
          lit
        </text>
        <text x="64" y="40" fill="#0e7490" fontSize="22" fontWeight="900">
          ≠
        </text>
        <rect x="74" y="14" width="28" height="36" rx="10" fill="#67e8f9" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 112 64" className={cls} aria-hidden>
      <rect x="16" y="16" width="80" height="32" rx="12" fill="#64748b" />
    </svg>
  );
}

export function EditPassMeter() {
  const passes = [
    { label: "1 · Capitals", tip: "Start of sentence · names · I", c: "#b91c1c" },
    { label: "2 · Verbs", tip: "Tense matches time words", c: "#0369a1" },
    { label: "3 · Spelling", tip: "Doubled letters · look-alikes", c: "#0f6b4c" },
  ];
  return (
    <div className="space-y-2" aria-label="Three editing passes">
      {passes.map((p) => (
        <div
          key={p.label}
          className="rounded-2xl px-4 py-3 text-white"
          style={{ background: p.c }}
        >
          <p className="text-sm font-bold">{p.label}</p>
          <p className="mt-0.5 text-sm text-white/85">{p.tip}</p>
        </div>
      ))}
    </div>
  );
}

export function ClimateChainChart() {
  return (
    <div className="space-y-3" aria-label="Climate cause effect action">
      <div className="rounded-2xl bg-[#9a3412] px-4 py-4 text-center text-white">
        <p className="text-lg font-bold">Cause</p>
        <p className="text-sm text-white/85">fossil fuels → trapped heat</p>
      </div>
      <p className="text-center text-sm font-bold text-muted">leads to warming</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-[#ea580c] px-4 py-4 text-white">
          <p className="text-lg font-bold">Effect</p>
          <p className="mt-1 text-sm text-white/90">ice · seas · extremes</p>
        </div>
        <div className="rounded-2xl bg-[#0f6b4c] px-4 py-4 text-white">
          <p className="text-lg font-bold">Action</p>
          <p className="mt-1 text-sm text-white/90">cut · protect · choose</p>
        </div>
      </div>
    </div>
  );
}

export function SentenceJobsDiagram() {
  const jobs = [
    { t: "Subject", d: "The students", c: "#9a3412" },
    { t: "Verb", d: "completed", c: "#0369a1" },
    { t: "Object", d: "the worksheet", c: "#0f6b4c" },
  ];
  return (
    <div
      className="grid gap-3 sm:grid-cols-3"
      aria-label="Subject verb object"
    >
      {jobs.map((j) => (
        <div
          key={j.t}
          className="rounded-2xl px-4 py-5 text-center text-white"
          style={{ background: j.c }}
        >
          <p className="text-sm font-bold uppercase tracking-wide text-white/70">{j.t}</p>
          <p className="mt-2 text-base font-semibold">{j.d}</p>
        </div>
      ))}
    </div>
  );
}

export function ShortAnswerShape() {
  const parts = [
    { t: "Stem", d: "who / what / why", c: "#4f46e5" },
    { t: "Reason", d: "because…", c: "#0369a1" },
    { t: "Detail", d: "from the unit", c: "#0f6b4c" },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3" aria-label="Stem reason detail">
      {parts.map((b) => (
        <div
          key={b.t}
          className="rounded-2xl px-4 py-5 text-center text-white"
          style={{ background: b.c }}
        >
          <p className="text-lg font-bold">{b.t}</p>
          <p className="mt-1 text-sm text-white/85">{b.d}</p>
        </div>
      ))}
    </div>
  );
}

export function ReadingFlowDiagram() {
  const steps = [
    { t: "Ask", c: "#0c4a6e" },
    { t: "Proof", c: "#0284c7" },
    { t: "Traps", c: "#ea580c" },
    { t: "Pick", c: "#0f6b4c" },
  ];
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Reading evidence flow">
      {steps.map((b) => (
        <div
          key={b.t}
          className="rounded-2xl px-3 py-5 text-center text-base font-bold text-white"
          style={{ background: b.c }}
        >
          {b.t}
        </div>
      ))}
    </div>
  );
}

export function VocabFlowDiagram() {
  const steps = [
    { n: "1", t: "Context" },
    { n: "2", t: "Word job" },
    { n: "3", t: "Match" },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3" aria-label="Vocabulary three steps">
      {steps.map((b) => (
        <div key={b.n} className="rounded-2xl bg-[#2563eb] px-4 py-5 text-center text-white">
          <p className="text-xs font-bold uppercase tracking-wide text-white/70">Step {b.n}</p>
          <p className="mt-1 text-lg font-bold">{b.t}</p>
        </div>
      ))}
    </div>
  );
}

export function ReformChainDiagram() {
  return (
    <div className="space-y-3" aria-label="Past to reforms chain">
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#78716c] px-4 py-4 text-center text-white">
          <p className="font-bold">Past</p>
          <p className="mt-1 text-sm text-white/85">unfair · weak</p>
        </div>
        <div className="rounded-2xl bg-[#0369a1] px-4 py-4 text-center text-white">
          <p className="font-bold">Teaching</p>
          <p className="mt-1 text-sm text-white/85">guidance</p>
        </div>
        <div className="rounded-2xl bg-[#0f6b4c] px-4 py-4 text-center text-white">
          <p className="font-bold">Reforms</p>
          <p className="mt-1 text-sm text-white/85">rights · dignity</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <p className="rounded-xl border border-orange-200 bg-orange-50 px-2 py-2 text-center text-sm font-bold text-[#9a3412]">
          Women
        </p>
        <p className="rounded-xl border border-green-200 bg-green-50 px-2 py-2 text-center text-sm font-bold text-[#14532d]">
          Orphans
        </p>
        <p className="rounded-xl border border-blue-200 bg-blue-50 px-2 py-2 text-center text-sm font-bold text-[#1e3a8a]">
          Slaves
        </p>
      </div>
    </div>
  );
}
