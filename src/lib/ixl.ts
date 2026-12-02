import { PRACTICE_BOOK_SLUG } from "@/lib/practice";
import { prisma } from "@/lib/db";
import type { Prisma } from "@prisma/client";
import type { McqOption, McqSet, ShortQuestion } from "@/data/exercises";
import {
  EXERCISE_DEFS,
  getExerciseDef,
  getUnitExerciseDefs,
  ixlSkills,
  parseIxlSkillKey,
  type ExerciseDef,
  type IxlSkillDef,
  type IxlSkillKey,
} from "@/lib/bookExercises";

export type { ExerciseDef, IxlSkillDef, IxlSkillKey };
export { EXERCISE_DEFS, getExerciseDef, getUnitExerciseDefs, ixlSkills, parseIxlSkillKey };

export async function getIxlUnitsForBook() {
  const book = await prisma.book.findUnique({
    where: { slug: PRACTICE_BOOK_SLUG },
    select: {
      id: true,
      title: true,
      units: {
        orderBy: { number: "asc" },
        select: { id: true, number: true, title: true, summary: true },
      },
    },
  });

  if (!book) return null;
  return { book, units: book.units };
}

export async function getIxlUnitByNumber(unitNumber: number) {
  return prisma.unit.findFirst({
    where: { number: unitNumber, book: { slug: PRACTICE_BOOK_SLUG } },
    select: { id: true, number: true, title: true, summary: true },
  });
}

export async function getUnitContentSnippet(unitId: string) {
  const page = await prisma.contentPage.findFirst({
    where: { unitId },
    orderBy: { pdfPage: "asc" },
    select: { markdown: true },
  });
  return (page?.markdown ?? "").slice(0, 900);
}

function buildQuestionWhereForSkill(args: {
  unitId: string;
  skill: ExerciseDef;
}) {
  return {
    unitId: args.unitId,
    type: args.skill.kind === "mcq" ? "mcq" : "short_answer",
    subtype: args.skill.subtype,
    practiceEnabled: true,
  };
}

export async function getSkillPracticeCount(args: {
  unitId: string;
  skill: ExerciseDef;
}) {
  return prisma.question.count({ where: buildQuestionWhereForSkill(args) });
}

/** Exercises that have items for this unit (catalog ∩ DB). */
export async function getPracticeSkillKeysForUnit(unitId: string) {
  const unit = await prisma.unit.findUnique({
    where: { id: unitId },
    select: { number: true },
  });
  if (!unit) return [];

  const defs = getUnitExerciseDefs(unit.number);
  const keys: string[] = [];
  for (const skill of defs) {
    const count = await getSkillPracticeCount({ unitId, skill });
    if (count > 0) keys.push(skill.key);
  }
  return keys;
}

/** MCQ exercises only — SmartScore mastery / unit clear. */
export async function getMasterySkillKeysForUnit(unitId: string) {
  const keys = await getPracticeSkillKeysForUnit(unitId);
  return keys.filter((k) => getExerciseDef(k)?.kind === "mcq");
}

export async function getIxlSkillSmartScore(args: {
  userId: string;
  unitId: string;
  skill: ExerciseDef;
}) {
  const { readSkillSmartScore } = await import("@/lib/skillProgress");
  return readSkillSmartScore({
    userId: args.userId,
    unitId: args.unitId,
    skillKey: args.skill.key,
  });
}

export function asRecord(value: Prisma.JsonValue): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export async function getQuestionsForIxlSkill(args: {
  unitId: string;
  skill: ExerciseDef;
}) {
  return prisma.question.findMany({
    where: buildQuestionWhereForSkill(args),
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      prompt: true,
      type: true,
      subtype: true,
      payload: true,
      answerKey: true,
    },
  });
}

export function buildMcqSetFromQuestions(args: {
  questions: Awaited<ReturnType<typeof getQuestionsForIxlSkill>>;
  skill: ExerciseDef;
}) {
  const questions = args.questions;
  const mcqSkill = args.skill;

  return {
    id: `skill-${mcqSkill.key}`,
    title: mcqSkill.title,
    subtitle: mcqSkill.bookLabel,
    questions: questions.map((q) => {
      const payload = asRecord(q.payload);
      const answerKey = asRecord(q.answerKey);

      const options = (payload.options as McqOption[] | undefined) ?? [];
      const correctId = answerKey.correctId as McqOption["id"];
      const explanation =
        typeof (answerKey.explanation as unknown) === "string"
          ? String(answerKey.explanation)
          : "";

      return {
        id: q.id,
        section: (q.subtype ?? "grammar") as McqSet["questions"][number]["section"],
        prompt: q.prompt,
        options,
        correctId,
        explanation,
      };
    }),
  } satisfies McqSet;
}

export function buildShortQuestionsFromQuestions(args: {
  questions: Awaited<ReturnType<typeof getQuestionsForIxlSkill>>;
}) {
  return args.questions.map((q): ShortQuestion => {
    const payload = asRecord(q.payload);
    const answerKey = asRecord(q.answerKey);

    return {
      id: q.id,
      prompt: q.prompt,
      modelAnswer: String(answerKey.modelAnswer ?? ""),
      chapterHint:
        typeof payload.chapterHint === "string" ? payload.chapterHint : "",
    };
  });
}
