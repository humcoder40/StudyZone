"use client";

import Link from "next/link";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { ExampleCallout, RuleGrid, TeachSection } from "@/lessons/shared/TeachSection";
import { ReformChainDiagram } from "@/lessons/shared/Visuals";
import type { SkillLessonProps } from "@/lessons/types";

export function Unit1ReadingLesson(props: SkillLessonProps) {
  return (
    <LessonFrame
      props={props}
      eyebrow="Unit 1 · Reading"
      title="Social Reforms — justice for the weak"
      blurb="Unit 1 doesn’t have Reading MCQs in the book. Lock this essay map, then practise Glossary, Language, and Short Qs."
      gradient="linear-gradient(135deg,#1c1917 0%,#44403c 40%,#0f6b4c 130%)"
      isMcq={false}
      practiceLabel="Open Unit 1 path"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-accent/30 bg-accent-soft/70 px-4 py-3 text-sm leading-relaxed text-ink">
          This unit focuses on glossary, figures/–ough, and short answers — not Reading MCQs. Units
          2–10 add Reading MCQs where the book has them.
        </div>

        <TeachSection
          title="The essay in one diagram"
          lead="Keep this chain in your head: an unfair past, a teaching that calls for justice, and reforms that protect women, orphans, and enslaved people. Short questions almost always ask you to walk along that path."
        >
          <ReformChainDiagram />
          <RuleGrid
            items={[
              {
                title: "Past problem",
                body: "In a tribal, patriarchal order, the weak often had little protection or dignity.",
                color: "#78716c",
              },
              {
                title: "Teaching",
                body: "Revelation and Prophetic practice pointed society toward justice — in morals and in law.",
                color: "#0369a1",
              },
              {
                title: "Women’s reforms",
                body: "Women could own and inherit property, consent to marriage, get fairer divorce terms, and seek knowledge.",
                color: "#ea580c",
              },
              {
                title: "Orphans & slaves",
                body: "Guardians had to be accountable, emancipation was encouraged, and humane treatment became the standard.",
                color: "#0f6b4c",
              },
            ]}
          />
        </TeachSection>

        <TeachSection title="Where to practise" lead="Jump into the skills this unit actually drills.">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { href: "/ixl/1/mcq-spelling", title: "Glossary", blurb: "patriarchal, emancipation…" },
              { href: "/ixl/1/mcq-figures", title: "Figures", blurb: "simile, metaphor, oxymoron…" },
              { href: "/ixl/1/short", title: "Short Qs", blurb: "Critical-thinking answers" },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="rounded-2xl border border-line bg-white px-4 py-5 transition hover:border-brand/40"
              >
                <p className="text-lg font-bold text-ink">{c.title}</p>
                <p className="mt-1 text-xs text-muted">{c.blurb}</p>
                <p className="mt-3 text-xs font-semibold text-brand">Open Learn →</p>
              </Link>
            ))}
          </div>
          <ExampleCallout label="Remember" tone="brand">
            Justice for women · orphans · slaves
          </ExampleCallout>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
