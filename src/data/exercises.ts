/** Shared exercise types for practice UI. Content lives in Neon. */

export type McqOption = {
  id: "A" | "B" | "C" | "D";
  text: string;
};

export type McqQuestion = {
  id: string;
  section: string;
  prompt: string;
  options: McqOption[];
  correctId: McqOption["id"];
  explanation: string;
};

export type McqSet = {
  id: string;
  title: string;
  subtitle: string;
  questions: McqQuestion[];
};

export type ShortQuestion = {
  id: string;
  prompt: string;
  modelAnswer: string;
  chapterHint: string;
};

export type TranslationItem = {
  id: string;
  direction: "en-ur" | "ur-en";
  title: string;
  source: string;
  modelAnswer: string;
  /** Board option: rewrite paragraph in simple English (en-ur tasks). */
  simpleEnglishModelAnswer?: string;
  notes: string;
};

export type PairItem = {
  id: string;
  word1: string;
  word2: string;
  modelSentences: [string, string];
  tip: string;
};

/** Fallback chapter context if unit summary is missing (grading). */
export const CHAPTER_CONTEXT = `
Class 10 PTB English — practice from unit ContentPages and glossary.
Prefer the unit summary / book text in Neon when grading written answers.
`.trim();

/** @deprecated Sample banks removed — questions are seeded in Neon per unit. */
export const mcqSets: McqSet[] = [];
export const shortQuestions: ShortQuestion[] = [];
export const translations: TranslationItem[] = [];
export const pairs: PairItem[] = [];
