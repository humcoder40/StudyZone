"use client";

import Link from "next/link";
import { BeatGrid, TrapList } from "@/lessons/shared/ChapterBits";
import { LessonFrame } from "@/lessons/shared/LessonFrame";
import { TeachSection } from "@/lessons/shared/TeachSection";
import { ReformChainDiagram } from "@/lessons/shared/Visuals";
import { getUnitLessonPack } from "@/lessons/unitLessonPacks";
import type { SkillLessonProps } from "@/lessons/types";

export function Unit1ReadingLesson(props: SkillLessonProps) {
  const r = getUnitLessonPack(1).reading;

  return (
    <LessonFrame
      props={props}
      eyebrow="Unit 1 · Reading"
      title={r.title}
      blurb={r.blurb}
      gradient="linear-gradient(135deg,#1c1917 0%,#44403c 40%,#0f6b4c 130%)"
      isMcq={false}
      practiceLabel="Open Unit 1 path"
    >
      <div className="space-y-6">
        <TeachSection title="Chapter story map" lead={r.storyLead}>
          <BeatGrid beats={r.beats} />
        </TeachSection>

        <TeachSection
          title="The essay in one diagram"
          lead="Past unfairness → teaching of justice → reforms for women, orphans, and slaves."
        >
          <ReformChainDiagram />
        </TeachSection>

        <TeachSection title="Traps to avoid">
          <TrapList traps={r.traps} />
        </TeachSection>

        <TeachSection title="Where to practise">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                href: "/path/1/mcq-spelling",
                title: "Glossary",
                blurb: "patriarchal, emancipation…",
              },
              {
                href: "/path/1/mcq-figures",
                title: "Figures",
                blurb: "simile, metaphor…",
              },
              {
                href: "/path/1/short",
                title: "Short Qs",
                blurb: "Full-sentence answers",
              },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="rounded-2xl border border-line bg-white px-4 py-4 transition hover:border-brand/40"
              >
                <p className="font-bold text-ink">{c.title}</p>
                <p className="mt-1 text-xs text-muted">{c.blurb}</p>
              </Link>
            ))}
          </div>
        </TeachSection>
      </div>
    </LessonFrame>
  );
}
