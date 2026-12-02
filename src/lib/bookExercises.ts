/**
 * Textbook exercise catalog for the English path.
 * Keys map to Neon Question type/subtype; unit lists control what appears.
 */

export type ExerciseGroup =
  | "Reading"
  | "Vocabulary"
  | "Language"
  | "Writing";

export type ExerciseDef = {
  key: string;
  kind: "mcq" | "short_answer";
  /** DB subtype filter */
  subtype: string;
  group: ExerciseGroup;
  title: string;
  bookLabel: string;
  teachHeading: string;
  teachBullets: string[];
  teachVisual?: "reading" | "glossary" | "figures" | "smartscore" | "short";
};

export const EXERCISE_DEFS: Record<string, ExerciseDef> = {
  "mcq-vocab": {
    key: "mcq-vocab",
    kind: "mcq",
    subtype: "vocab",
    group: "Reading",
    title: "Choose the correct option",
    bookLabel: "Reading · B",
    teachHeading: "How to beat these MCQs",
    teachVisual: "reading",
    teachBullets: [
      "These are the same “Choose the correct option” items from your textbook.",
      "Cut options that contradict the chapter, then pick the best fit.",
      "Read the explanation after every try — that is how you learn.",
    ],
  },
  short: {
    key: "short",
    kind: "short_answer",
    subtype: "reading",
    group: "Reading",
    title: "Answer the following questions",
    bookLabel: "Reading · A",
    teachHeading: "Short answers that score",
    teachVisual: "short",
    teachBullets: [
      "These are the book’s short questions for this unit.",
      "Write 2–3 clear sentences using chapter ideas — not copy-paste.",
      "Compare with the model answer, or get feedback on your writing.",
    ],
  },
  "mcq-spelling": {
    key: "mcq-spelling",
    kind: "mcq",
    subtype: "spelling",
    group: "Vocabulary",
    title: "Glossary words",
    bookLabel: "Glossary",
    teachHeading: "Learn the unit glossary",
    teachVisual: "glossary",
    teachBullets: [
      "Every word comes from this unit’s glossary table.",
      "Match the meaning first, then lock the spelling.",
      "Wrong options are near-miss spellings — train your eye.",
    ],
  },
  "short-idioms": {
    key: "short-idioms",
    kind: "short_answer",
    subtype: "idioms",
    group: "Vocabulary",
    title: "Idioms & proverbs",
    bookLabel: "Vocabulary · idioms",
    teachHeading: "Spot idioms and explain them",
    teachVisual: "short",
    teachBullets: [
      "An idiom’s meaning is not word-for-word.",
      "Find the idiom in the passage, then explain it in plain English.",
      "Use a short example if it helps.",
    ],
  },
  "mcq-figures": {
    key: "mcq-figures",
    kind: "mcq",
    subtype: "figures",
    group: "Language",
    title: "Figures of speech",
    bookLabel: "Language · fill blanks",
    teachHeading: "Name the device",
    teachVisual: "figures",
    teachBullets: [
      "Look for clues like like/as, sound words, or opposite pairs.",
      "Name the device before you choose.",
      "Same examples as your textbook fill-in exercise.",
    ],
  },
  "mcq-ough": {
    key: "mcq-ough",
    kind: "mcq",
    subtype: "ough",
    group: "Language",
    title: "Match –ough words",
    bookLabel: "Writing · C",
    teachHeading: "Match each –ough word",
    teachVisual: "figures",
    teachBullets: [
      "though, cough, rough, enough, thought, through — same letters, different sounds.",
      "Match the meaning, not the look of the word.",
      "Use the sound tip if you get stuck.",
    ],
  },
  "mcq-hyphens": {
    key: "mcq-hyphens",
    kind: "mcq",
    subtype: "hyphens",
    group: "Language",
    title: "Hyphens",
    bookLabel: "Writing · B",
    teachHeading: "Add hyphens where needed",
    teachVisual: "figures",
    teachBullets: [
      "Hyphens join compound nouns and adjectives (part-time, well-known).",
      "Pick the correctly hyphenated form.",
      "Read the sentence aloud — clarity is the goal.",
    ],
  },
  "mcq-grammar": {
    key: "mcq-grammar",
    kind: "mcq",
    subtype: "grammar",
    group: "Language",
    title: "Language & grammar",
    bookLabel: "Vocabulary & Grammar",
    teachHeading: "Language tools from the unit",
    teachVisual: "figures",
    teachBullets: [
      "Items come from this unit’s Vocabulary & Grammar pages.",
      "Read the stem carefully before you choose.",
      "Use the explanation to lock the rule.",
    ],
  },
  "short-edit": {
    key: "short-edit",
    kind: "short_answer",
    subtype: "edit",
    group: "Writing",
    title: "Edit & proofread",
    bookLabel: "Writing · A",
    teachHeading: "Fix the paragraph",
    teachVisual: "short",
    teachBullets: [
      "Look for capitals, spelling, verb forms, and full stops.",
      "Rewrite the corrected paragraph clearly.",
      "Compare with the model correction.",
    ],
  },
  "short-writing": {
    key: "short-writing",
    kind: "short_answer",
    subtype: "writing",
    group: "Writing",
    title: "Writing tasks",
    bookLabel: "Writing",
    teachHeading: "Write from the book prompt",
    teachVisual: "short",
    teachBullets: [
      "Follow the book’s writing steps or prompt.",
      "Plan briefly, then write in clear sentences.",
      "Use the model as a guide — your words should still be yours.",
    ],
  },
};

/** Which exercise keys each unit offers (book order within groups). */
export const UNIT_EXERCISE_KEYS: Record<number, string[]> = {
  1: [
    "short",
    "mcq-spelling",
    "mcq-figures",
    "short-idioms",
    "short-edit",
    "mcq-hyphens",
    "mcq-ough",
    "short-writing",
  ],
  2: [
    "short",
    "mcq-vocab",
    "mcq-spelling",
    "mcq-grammar",
    "short-edit",
    "short-writing",
  ],
  3: [
    "short",
    "mcq-vocab",
    "mcq-spelling",
    "mcq-grammar",
    "short-idioms",
    "short-edit",
    "short-writing",
  ],
  4: [
    "short",
    "mcq-vocab",
    "mcq-spelling",
    "mcq-grammar",
    "short-idioms",
    "short-edit",
    "short-writing",
  ],
  5: [
    "short",
    "mcq-vocab",
    "mcq-spelling",
    "mcq-grammar",
    "short-edit",
    "short-writing",
  ],
  6: [
    "short",
    "mcq-vocab",
    "mcq-spelling",
    "mcq-grammar",
    "short-edit",
    "short-writing",
  ],
  7: [
    "short",
    "mcq-vocab",
    "mcq-spelling",
    "mcq-grammar",
    "short-edit",
    "short-writing",
  ],
  8: [
    "short",
    "mcq-vocab",
    "mcq-spelling",
    "mcq-grammar",
    "short-edit",
    "short-writing",
  ],
  9: [
    "short",
    "mcq-vocab",
    "mcq-spelling",
    "mcq-grammar",
    "short-edit",
    "short-writing",
  ],
  10: [
    "short",
    "mcq-vocab",
    "mcq-spelling",
    "mcq-grammar",
    "short-edit",
    "short-writing",
  ],
};

export const EXERCISE_GROUPS: ExerciseGroup[] = [
  "Reading",
  "Vocabulary",
  "Language",
  "Writing",
];

export function getExerciseDef(key: string): ExerciseDef | null {
  return EXERCISE_DEFS[key] ?? null;
}

export function getUnitExerciseDefs(unitNumber: number): ExerciseDef[] {
  const keys = UNIT_EXERCISE_KEYS[unitNumber] ?? [];
  return keys
    .map((k) => EXERCISE_DEFS[k])
    .filter((d): d is ExerciseDef => Boolean(d));
}

/** Backward-compatible alias used across the app. */
export type IxlSkillKey = string;
export type IxlSkillDef = ExerciseDef;
export const ixlSkills: ExerciseDef[] = Object.values(EXERCISE_DEFS);

export function parseIxlSkillKey(skillKey: string): ExerciseDef | null {
  return getExerciseDef(skillKey);
}
