"use client";

import { FigureIcon } from "@/lessons/shared/Visuals";

/** Shared figures-of-speech board — reuse across any unit that drills devices. */
export const FIGURES = [
  {
    name: "Simile",
    clue: "like / as",
    example: "howling like a hungry wolf",
    tip: "Compares with like or as.",
    color: "#0f6b4c",
  },
  {
    name: "Metaphor",
    clue: "is / became",
    example: "courage had turned to stone",
    tip: "Direct comparison — no like/as.",
    color: "#0369a1",
  },
  {
    name: "Onomatopoeia",
    clue: "sound word",
    example: "Crash!",
    tip: "The word imitates a real sound.",
    color: "#7c3aed",
  },
  {
    name: "Hyperbole",
    clue: "extreme",
    example: "bury us alive!",
    tip: "Deliberate exaggeration.",
    color: "#c2410c",
  },
  {
    name: "Oxymoron",
    clue: "opposites",
    example: "bitter sweetness",
    tip: "Two opposite ideas paired.",
    color: "#be185d",
  },
  {
    name: "Idiom",
    clue: "not literal",
    example: "in over my head",
    tip: "Meaning ≠ word-for-word.",
    color: "#0e7490",
  },
  {
    name: "Alliteration",
    clue: "same sound",
    example: "silently slipping sideways",
    tip: "Repeated starting sounds.",
    color: "#4d7c0f",
  },
] as const;

export function FiguresBoard({
  highlight,
}: {
  highlight?: readonly string[];
}) {
  const set = new Set((highlight ?? []).map((h) => h.toLowerCase()));
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {FIGURES.map((f) => {
        const on = set.size === 0 || set.has(f.name.toLowerCase());
        return (
          <div
            key={f.name}
            className={`rounded-2xl border px-4 py-3 ${
              on ? "border-line bg-white/80" : "border-line/40 bg-white/40 opacity-60"
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl"
                style={{ background: `${f.color}18` }}
              >
                <FigureIcon name={f.name} large />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-ink">{f.name}</p>
                  <span className="rounded-full bg-bg-deep px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                    {f.clue}
                  </span>
                </div>
                <p
                  className="mt-1.5 text-sm font-medium text-ink"
                  style={{ fontFamily: "var(--font-fraunces), serif" }}
                >
                  “{f.example}”
                </p>
                <p className="mt-1 text-xs text-muted">{f.tip}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
