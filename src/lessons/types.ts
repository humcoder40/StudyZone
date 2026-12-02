import type { ReactNode } from "react";
import type { IxlSkillKey } from "@/lib/ixl";

export type LessonKey = `${number}:${IxlSkillKey}`;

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
};

export type SkillLessonModule = {
  key: LessonKey;
  /** Renders the full Learn body (below back-link / title chrome). */
  Lesson: (props: SkillLessonProps) => ReactNode;
};
