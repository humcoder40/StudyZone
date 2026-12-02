import type { ReactNode } from "react";
import type { SkillKey } from "@/lib/path";
import { EditLesson } from "@/lessons/byType/EditLesson";
import { FiguresLesson } from "@/lessons/byType/FiguresLesson";
import { GlossaryTypeLesson } from "@/lessons/byType/GlossaryLesson";
import { GrammarTypeLesson } from "@/lessons/byType/GrammarLesson";
import { HyphensLesson } from "@/lessons/byType/HyphensLesson";
import { IdiomsLesson } from "@/lessons/byType/IdiomsLesson";
import { OughLesson } from "@/lessons/byType/OughLesson";
import { ReadingMcqTypeLesson } from "@/lessons/byType/ReadingMcqLesson";
import { ShortTypeLesson } from "@/lessons/byType/ShortLesson";
import { WritingLesson } from "@/lessons/byType/WritingLesson";
import type { LessonKey, SkillLessonModule, SkillLessonProps } from "@/lessons/types";
import { Unit1GlossaryLesson } from "@/lessons/unit1/GlossaryLesson";
import { Unit1GrammarLesson } from "@/lessons/unit1/GrammarLesson";
import { Unit1ReadingLesson } from "@/lessons/unit1/ReadingLesson";
import { Unit1ShortLesson } from "@/lessons/unit1/ShortLesson";
import { Unit4ReadingLesson } from "@/lessons/unit4/ReadingLesson";

/** Unit-specific overrides (when a chapter needs unique teach content). */
const unitLessons: SkillLessonModule[] = [
  { key: "1:mcq-vocab", Lesson: Unit1ReadingLesson },
  { key: "1:mcq-spelling", Lesson: Unit1GlossaryLesson },
  { key: "1:short", Lesson: Unit1ShortLesson },
  { key: "1:mcq-figures", Lesson: Unit1GrammarLesson },
  { key: "1:mcq-ough", Lesson: Unit1GrammarLesson },
  { key: "4:mcq-vocab", Lesson: Unit4ReadingLesson },
];

/** Default Learn body for each exercise type — used on every unit. */
const byType: Record<string, (props: SkillLessonProps) => ReactNode> = {
  "mcq-vocab": ReadingMcqTypeLesson,
  "mcq-spelling": GlossaryTypeLesson,
  "mcq-figures": FiguresLesson,
  "mcq-ough": OughLesson,
  "mcq-hyphens": HyphensLesson,
  "mcq-grammar": GrammarTypeLesson,
  short: ShortTypeLesson,
  "short-idioms": IdiomsLesson,
  "short-edit": EditLesson,
  "short-writing": WritingLesson,
};

const byUnitKey = new Map(unitLessons.map((l) => [l.key, l]));

export function getSkillLesson(
  unitNumber: number,
  skillKey: SkillKey,
): { Lesson: (props: SkillLessonProps) => ReactNode } | null {
  const specific = byUnitKey.get(`${unitNumber}:${skillKey}` as LessonKey);
  if (specific) return specific;
  const Lesson = byType[skillKey as keyof typeof byType];
  if (!Lesson) return null;
  return { Lesson };
}
