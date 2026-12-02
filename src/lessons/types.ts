import type { ReactNode } from "react";
import type { SkillKey } from "@/lib/path";

export type LessonKey = `${number}:${SkillKey}`;

export type SkillLessonProps = {
  unitNumber: number;
  unitTitle: string;
  practiceHref: string;
  learnBackHref: string;
  smartScore: number;
  level: number;
  statusText: string | null;
  loggedIn: boolean;
  hasPractice: boolean;
  /** Chapter-specific tip from the unit teach pack. */
  chapterHint?: string | null;
  /** Short chapter focus line (e.g. “Climate action · Earth now”). */
  unitFocus?: string | null;
};

export type SkillLessonModule = {
  key: LessonKey;
  /** Renders the full Learn body (below back-link / title chrome). */
  Lesson: (props: SkillLessonProps) => ReactNode;
};
