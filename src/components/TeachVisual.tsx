"use client";

import { motion, useReducedMotion } from "framer-motion";

/** IXL-style teach diagrams for Learn screens. */
export function TeachVisual({
  kind,
}: {
  kind?: "reading" | "glossary" | "figures" | "smartscore" | "short";
}) {
  const reduce = useReducedMotion();
  if (!kind) return null;

  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-5 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-white to-brand-soft/50 p-4 shadow-[var(--shadow)]"
    >
      {kind === "reading" ? <ReadingDiagram /> : null}
      {kind === "glossary" ? <GlossaryDiagram /> : null}
      {kind === "figures" ? <FiguresDiagram /> : null}
      {kind === "short" ? <ShortDiagram /> : null}
      {kind === "smartscore" ? <SmartScoreDiagram /> : null}
    </motion.figure>
  );
}

function ReadingDiagram() {
  return (
    <>
      <svg viewBox="0 0 400 168" className="h-auto w-full" aria-hidden>
        <text x="8" y="18" fontSize="13" fontWeight="700" className="fill-ink">
          Beat a book MCQ
        </text>
        {[
          { x: 8, t: "1 · Read", s: "stem + chapter" },
          { x: 108, t: "2 · Cut", s: "kill contradictions" },
          { x: 208, t: "3 · Pick", s: "best remaining" },
          { x: 308, t: "4 · Learn", s: "read why" },
        ].map((step, i) => (
          <g key={step.t}>
            <rect
              x={step.x}
              y={36}
              width="84"
              height="72"
              rx="14"
              className="fill-white stroke-line"
            />
            <circle
              cx={step.x + 18}
              cy={54}
              r="10"
              className="fill-brand"
            />
            <text
              x={step.x + 18}
              y={58}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#fff"
            >
              {i + 1}
            </text>
            <text x={step.x + 42} y={72} textAnchor="middle" fontSize="11" fontWeight="700" className="fill-ink">
              {step.t.split("·")[1]}
            </text>
            <text x={step.x + 42} y={90} textAnchor="middle" fontSize="9" className="fill-muted">
              {step.s}
            </text>
            {i < 3 ? (
              <path
                d={`M${step.x + 88} 72 H${step.x + 104}`}
                className="stroke-brand"
                strokeWidth="2"
                markerEnd="url(#arrow)"
              />
            ) : null}
          </g>
        ))}
        <text x="8" y="150" fontSize="11" className="fill-muted">
          Same stems as your textbook — SmartScore rewards consistency.
        </text>
      </svg>
      <figcaption className="mt-1 text-xs text-muted">
        Reading skill · eliminate → choose → explain
      </figcaption>
    </>
  );
}

function GlossaryDiagram() {
  return (
    <>
      <svg viewBox="0 0 400 170" className="h-auto w-full" aria-hidden>
        <text x="8" y="18" fontSize="13" fontWeight="700" className="fill-ink">
          Glossary flash loop
        </text>
        <rect x="20" y="40" width="130" height="100" rx="16" className="fill-brand" />
        <text x="85" y="78" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700">
          word
        </text>
        <text x="85" y="104" textAnchor="middle" fill="#d8f0e4" fontSize="11">
          from book table
        </text>
        <path d="M160 90 H190" className="stroke-brand" strokeWidth="3" />
        <rect x="200" y="40" width="170" height="44" rx="12" className="fill-white stroke-line" />
        <text x="285" y="68" textAnchor="middle" fontSize="12" className="fill-ink">
          Meaning MCQ
        </text>
        <rect x="200" y="96" width="170" height="44" rx="12" className="fill-white stroke-line" />
        <text x="285" y="124" textAnchor="middle" fontSize="12" className="fill-ink">
          Spelling MCQ
        </text>
      </svg>
      <figcaption className="mt-1 text-xs text-muted">
        Options are length-matched — learn the meaning, don’t guess by size
      </figcaption>
    </>
  );
}

function FiguresDiagram() {
  const cells = [
    { t: "Simile", s: "like / as", c: "#0f6b4c" },
    { t: "Metaphor", s: "is / are", c: "#1a6b8a" },
    { t: "Personify", s: "human verb", c: "#b45309" },
    { t: "Hyperbole", s: "extreme", c: "#9f1239" },
    { t: "Oxymoron", s: "opposites", c: "#5b21b6" },
    { t: "Idiom", s: "not literal", c: "#0f766e" },
  ];
  return (
    <>
      <svg viewBox="0 0 400 200" className="h-auto w-full" aria-hidden>
        <text x="8" y="18" fontSize="13" fontWeight="700" className="fill-ink">
          Figures of speech map
        </text>
        {cells.map((cell, i) => {
          const x = 8 + (i % 3) * 130;
          const y = 36 + Math.floor(i / 3) * 72;
          return (
            <g key={cell.t}>
              <rect x={x} y={y} width="120" height="58" rx="14" fill={cell.c} opacity="0.12" />
              <rect
                x={x}
                y={y}
                width="120"
                height="58"
                rx="14"
                fill="none"
                stroke={cell.c}
                strokeWidth="1.5"
              />
              <text x={x + 60} y={y + 26} textAnchor="middle" fontSize="13" fontWeight="700" fill={cell.c}>
                {cell.t}
              </text>
              <text x={x + 60} y={y + 44} textAnchor="middle" fontSize="10" className="fill-muted">
                {cell.s}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-1 text-xs text-muted">
        Name the device first — then the MCQ is easy
      </figcaption>
    </>
  );
}

function ShortDiagram() {
  return (
    <>
      <svg viewBox="0 0 400 150" className="h-auto w-full" aria-hidden>
        <text x="8" y="18" fontSize="13" fontWeight="700" className="fill-ink">
          Short answer recipe
        </text>
        {[
          { x: 8, t: "Point", s: "answer the ask" },
          { x: 140, t: "Proof", s: "chapter idea" },
          { x: 272, t: "Close", s: "1 wrap line" },
        ].map((s, i) => (
          <g key={s.t}>
            <rect x={s.x} y={40} width="118" height="70" rx="16" className="fill-white stroke-line" />
            <text x={s.x + 59} y={72} textAnchor="middle" fontSize="14" fontWeight="700" className="fill-brand">
              {s.t}
            </text>
            <text x={s.x + 59} y={94} textAnchor="middle" fontSize="10" className="fill-muted">
              {s.s}
            </text>
            {i < 2 ? (
              <path
                d={`M${s.x + 122} 75 H${s.x + 136}`}
                className="stroke-brand"
                strokeWidth="2"
              />
            ) : null}
          </g>
        ))}
      </svg>
      <figcaption className="mt-1 text-xs text-muted">
        Then compare with the model answer or get feedback
      </figcaption>
    </>
  );
}

function SmartScoreDiagram() {
  return (
    <>
      <svg viewBox="0 0 400 100" className="h-auto w-full" aria-hidden>
        <text x="8" y="18" fontSize="13" fontWeight="700" className="fill-ink">
          SmartScore
        </text>
        <rect x="8" y="40" width="360" height="20" rx="10" className="fill-bg-deep" />
        <rect x="8" y="40" width="288" height="20" rx="10" className="fill-brand" />
        <text x="8" y="85" fontSize="11" className="fill-muted">
          0 learn · 80 proficient · 100 mastery
        </text>
      </svg>
    </>
  );
}
