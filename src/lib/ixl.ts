import { PRACTICE_BOOK_SLUG } from "@/lib/practice";
import { prisma } from "@/lib/db";
import type { Prisma } from "@prisma/client";
import type {
  McqOption,
  PairItem,
  ShortQuestion,
  TranslationItem,
} from "@/data/exercises";
import type { McqSet } from "@/data/exercises";

export type IxlSkillKey =
  | "mcq-verb"
  | "mcq-spelling"
  | "mcq-vocab"
  | "mcq-grammar"
  | "short"
  | "translation"
  | "pairs";

type McqSubtype = "verb" | "spelling" | "vocab" | "grammar";

export type IxlSkillDef =
  | {
      key: `mcq-${McqSubtype}`;
      kind: "mcq";
      title: string;
      subtitle: string;
      subtype: McqSubtype;
      teachHeading: string;
      teachBullets: string[];
    }
  | {
      key: "short" | "translation" | "pairs";
      kind: "short_answer" | "translation" | "pair_of_words";
      title: string;
      subtitle: string;
      teachHeading: string;
      teachBullets: string[];
    };

export const ixlSkills: IxlSkillDef[] = [
  {
    key: "mcq-verb",
    kind: "mcq",
    title: "Verb Forms",
    subtitle: "Tenses · correct verb choice",
    subtype: "verb",
    teachHeading: "Verb Forms (quick lesson)",
    teachBullets: [
      "Use time hints: “an hour ago”, “at present”, “right now”.",
      "Match the sentence subject: He/She takes the correct form.",
      "Choose the tense that fits the meaning, not just the word.",
    ],
  },
  {
    key: "mcq-spelling",
    kind: "mcq",
    title: "Spelling",
    subtitle: "Board-style correct spelling",
    subtype: "spelling",
    teachHeading: "Spelling (quick lesson)",
    teachBullets: [
      "Watch out for doubled letters and swapped letters.",
      "Focus on glossary words from the chapter.",
      "If confused, eliminate the two closest wrong spellings.",
    ],
  },
  {
    key: "mcq-vocab",
    kind: "mcq",
    title: "Vocabulary",
    subtitle: "Synonyms · antonyms · meanings",
    subtype: "vocab",
    teachHeading: "Vocabulary (quick lesson)",
    teachBullets: [
      "Opposites are often the key: “oppressed” vs “liberated”.",
      "Use the chapter glossary meaning as your anchor.",
      "Try reading the option like the sentence to see fit.",
    ],
  },
  {
    key: "mcq-grammar",
    kind: "mcq",
    title: "Grammar",
    subtitle: "Sentence structure · grammar terms",
    subtype: "grammar",
    teachHeading: "Grammar (quick lesson)",
    teachBullets: [
      "Spot the grammar cue: prepositions, clauses, connectors.",
      "Know the meaning of the grammar term (noun/adj/phrase…).",
      "Choose the option that matches the sentence pattern.",
    ],
  },
  {
    key: "short",
    kind: "short_answer",
    title: "Short Questions",
    subtitle: "Answer in your own words",
    teachHeading: "Short Answers (quick lesson)",
    teachBullets: [
      "Write 2–3 sentences.",
      "Use chapter terms (key ideas) — don’t copy word-for-word.",
      "Aim for meaning first, grammar second.",
    ],
  },
  {
    key: "translation",
    kind: "translation",
    title: "Translation",
    subtitle: "Rewrite or write from Urdu photo",
    teachHeading: "Translation (quick lesson)",
    teachBullets: [
      "Choose Option A (simple English) OR Option B (Urdu photo).",
      "Keep the meaning faithful to the source.",
      "Use clear, board-friendly English sentences.",
    ],
  },
  {
    key: "pairs",
    kind: "pair_of_words",
    title: "Pair of Words",
    subtitle: "Sentences that show the difference",
    teachHeading: "Pair of Words (quick lesson)",
    teachBullets: [
      "Make one sentence for each word.",
      "Use the word in a way that shows its meaning difference.",
      "Keep both sentences short and correct.",
    ],
  },
];

export function parseIxlSkillKey(skillKey: string): IxlSkillDef | null {
  return ixlSkills.find((s) => s.key === skillKey) ?? null;
}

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
  skill: IxlSkillDef;
}) {
  if (args.skill.kind === "mcq") {
    return {
      unitId: args.unitId,
      type: "mcq",
      subtype: args.skill.subtype,
      practiceEnabled: true,
    };
  }

  return {
    unitId: args.unitId,
    type: args.skill.kind,
    practiceEnabled: true,
  };
}

export async function getSkillPracticeCount(args: {
  unitId: string;
  skill: IxlSkillDef;
}) {
  const where = buildQuestionWhereForSkill(args);
  return prisma.question.count({ where });
}

export async function getIxlSkillSmartScore(args: {
  userId: string;
  unitId: string;
  skill: IxlSkillDef;
}) {
  const where = buildQuestionWhereForSkill(args);

  const questions = await prisma.question.findMany({
    where,
    select: { id: true },
  });

  if (questions.length === 0) {
    return { smartScore: 0, level: 1, answeredCount: 0 };
  }

  const questionIds = questions.map((q) => q.id);

  const agg = await prisma.attemptAnswer.aggregate({
    where: {
      attempt: { userId: args.userId },
      questionId: { in: questionIds },
    },
    _sum: { score: true, maxScore: true },
    _count: { _all: true },
  });

  const sumScore = agg._sum.score ?? 0;
  const sumMax = agg._sum.maxScore ?? 0;
  const answeredCount = agg._count._all ?? 0;

  const smartScore =
    sumMax > 0 ? Math.max(0, Math.min(100, Math.round((sumScore / sumMax) * 100))) : 0;

  const level =
    smartScore >= 90
      ? 4
      : smartScore >= 70
        ? 3
        : smartScore >= 40
          ? 2
          : 1;

  return { smartScore, level, answeredCount };
}

export function asRecord(value: Prisma.JsonValue): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

export async function getQuestionsForIxlSkill(args: {
  unitId: string;
  skill: IxlSkillDef;
}) {
  const where = buildQuestionWhereForSkill(args);
  return prisma.question.findMany({
    where,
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
  skill: Extract<IxlSkillDef, { kind: "mcq" }>;
}) {
  const questions = args.questions;
  const mcqSkill = args.skill;

  return {
    id: `skill-${mcqSkill.key}`,
    title: mcqSkill.title,
    subtitle: mcqSkill.subtitle,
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
        section: mcqSkill.subtype,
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
      chapterHint: typeof payload.chapterHint === "string" ? payload.chapterHint : "",
    };
  });
}

export function buildTranslationItemsFromQuestions(args: {
  questions: Awaited<ReturnType<typeof getQuestionsForIxlSkill>>;
}) {
  return args.questions.map((q): TranslationItem => {
    const payload = asRecord(q.payload);
    const answerKey = asRecord(q.answerKey);
    const direction = (payload.direction as TranslationItem["direction"]) ?? "en-ur";

    return {
      id: q.id,
      direction,
      title: typeof payload.title === "string" ? payload.title : q.prompt,
      source: String(payload.source ?? ""),
      modelAnswer: String(answerKey.modelAnswer ?? ""),
      simpleEnglishModelAnswer:
        typeof answerKey.simpleEnglishModelAnswer === "string"
          ? String(answerKey.simpleEnglishModelAnswer)
          : undefined,
      notes: typeof payload.notes === "string" ? payload.notes : "",
    };
  });
}

export function buildPairsFromQuestions(args: {
  questions: Awaited<ReturnType<typeof getQuestionsForIxlSkill>>;
}) {
  return args.questions.map((q): PairItem => {
    const payload = asRecord(q.payload);
    const answerKey = asRecord(q.answerKey);
    const sentences = answerKey.modelSentences as [string, string] | undefined;
    return {
      id: q.id,
      word1: String(payload.word1 ?? ""),
      word2: String(payload.word2 ?? ""),
      modelSentences: sentences ?? ["", ""],
      tip: typeof payload.tip === "string" ? payload.tip : "",
    };
  });
}

