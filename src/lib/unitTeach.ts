/** Per-chapter teach packs — chapter map cards link into Learn skills. */

import type { IxlSkillKey } from "@/lib/ixl";

export type UnitConcept = {
  label: string;
  detail: string;
  /** Learn skill this idea belongs to — card taps open that Learn page. */
  opens: IxlSkillKey;
};

export type UnitTeachPack = {
  unit: number;
  focus: string;
  concepts: UnitConcept[];
  skillHints: {
    reading?: string;
    glossary?: string;
    grammar?: string;
    short?: string;
  };
};

export const unitTeachPacks: Record<number, UnitTeachPack> = {
  1: {
    unit: 1,
    focus: "Social reforms · justice & dignity",
    concepts: [
      {
        label: "Patriarchal past",
        detail: "Women, orphans, slaves had almost no protection.",
        opens: "short",
      },
      {
        label: "Women’s rights",
        detail: "Inherit, consent to marriage, fair divorce, education.",
        opens: "short",
      },
      {
        label: "Orphans & emancipation",
        detail: "Accountable guardians; dignity and freedom for slaves.",
        opens: "short",
      },
      {
        label: "Glossary words",
        detail: "patriarchal · emancipation · oppressed · accountable…",
        opens: "mcq-spelling",
      },
      {
        label: "Figures of speech",
        detail: "Simile, metaphor, idiom, oxymoron, alliteration.",
        opens: "mcq-grammar",
      },
      {
        label: "–ough words",
        detail: "though / cough / rough / enough / thought / through.",
        opens: "mcq-grammar",
      },
    ],
    skillHints: {
      glossary: "Words like patriarchal, emancipation, oppressed come straight from the unit table.",
      grammar: "Fill-in figures of speech + –ough match are book exercises turned into MCQs.",
      short: "Answer with 2–3 sentences using chapter ideas, not copy-paste.",
    },
  },
  2: {
    unit: 2,
    focus: "My Beloved Pakistan · patriotism poem",
    concepts: [
      { label: "Theme & tone", detail: "Patriotism, pride, and devotion.", opens: "mcq-vocab" },
      { label: "Beacon flag", detail: "Flag shines like a signal in the night.", opens: "mcq-vocab" },
      { label: "Land & north", detail: "Deserts, rivers, mountains, snowy peaks.", opens: "mcq-vocab" },
      { label: "Youth call", detail: "Work, learn, and stand united.", opens: "short" },
      { label: "Glossary", detail: "beacon · soar · strive · pride · blooming…", opens: "mcq-spelling" },
      { label: "Simile in the poem", detail: "“Shines like a beacon” — language from the lines.", opens: "mcq-grammar" },
    ],
    skillHints: {
      reading: "These are the poem’s exact MCQs from the book.",
      glossary: "beacon / soar / strive / pride / blooming / glowing.",
      short: "Say how the poet shows love — flag, land, unity.",
    },
  },
  3: {
    unit: 3,
    focus: "Digital globalisation · English online",
    concepts: [
      { label: "Code-switching", detail: "Mixing English with another language.", opens: "mcq-vocab" },
      { label: "Neologisms", detail: "hashtag, selfie, meme — born online.", opens: "mcq-vocab" },
      { label: "Lingua franca", detail: "Shared bridge language across natives.", opens: "mcq-vocab" },
      { label: "Local-language risk", detail: "English online can push other languages aside.", opens: "short" },
      { label: "Glossary", detail: "evolve · omit · profound · hybrid · flexibility…", opens: "mcq-spelling" },
      { label: "Grammar bite", detail: "often as adverb; hybrids like Taglish.", opens: "mcq-grammar" },
    ],
    skillHints: {
      reading: "Book Choose-the-correct on digital English.",
      glossary: "evolve, omit, profound, hybrid, flexibility…",
      grammar: "often as adverb; hybrid dialects like Taglish.",
    },
  },
  4: {
    unit: 4,
    focus: "Climate action · Earth now",
    concepts: [
      { label: "Climate action", detail: "Cut emissions; protect the environment.", opens: "mcq-vocab" },
      { label: "Cause", detail: "Burning fossil fuels and human activity.", opens: "mcq-vocab" },
      { label: "Paris 2°C", detail: "Keep warming below 2°C.", opens: "mcq-vocab" },
      { label: "Your steps", detail: "Public transport and daily choices.", opens: "short" },
      { label: "Glossary", detail: "crucial · sustainable · renewable · emission…", opens: "mcq-spelling" },
      { label: "Devices", detail: "Euphemism vs oxymoron (deafening silence).", opens: "mcq-grammar" },
    ],
    skillHints: {
      reading: "Essay MCQs — emissions, Paris, public transport.",
      grammar: "Euphemism / oxymoron from the unit language page.",
      short: "Define climate action + give personal steps.",
    },
  },
  5: {
    unit: 5,
    focus: "The Happy Prince · Wilde",
    concepts: [
      { label: "Sans-Souci → statue", detail: "Life of pleasure, then a city statue.", opens: "mcq-vocab" },
      { label: "Swallow", detail: "Delays Egypt to help the Prince.", opens: "mcq-vocab" },
      { label: "Ruby & sapphires", detail: "Gifts from the statue to the poor.", opens: "mcq-vocab" },
      { label: "Lead heart", detail: "Wouldn’t melt — true worth vs gold.", opens: "short" },
      { label: "Glossary", detail: "Words from the story bank.", opens: "mcq-spelling" },
      { label: "Parts of speech", detail: "gently, Happy, On, Ah! from the text.", opens: "mcq-grammar" },
    ],
    skillHints: {
      reading: "Book MCQs on palace, Egypt, ruby, sapphires, dust-heap.",
      grammar: "gently = adverb; Happy = adjective; On = preposition; Ah! = interjection.",
      short: "Why he cries; first kindness; true value vs gold.",
    },
  },
  6: {
    unit: 6,
    focus: "Drug abuse · prevent & recover",
    concepts: [
      { label: "What abuse means", detail: "Harmful use of drugs.", opens: "mcq-vocab" },
      { label: "Peer pressure", detail: "A major cause among youth.", opens: "mcq-vocab" },
      { label: "Rehab", detail: "Centers that treat addiction.", opens: "mcq-vocab" },
      { label: "Family & school", detail: "Care, talk, awareness, healthy activities.", opens: "short" },
      { label: "Glossary", detail: "Key words from the unit table.", opens: "mcq-spelling" },
      { label: "Conjunctions", detail: "because, however, as a result…", opens: "mcq-grammar" },
    ],
    skillHints: {
      reading: "Book Choose-the-correct on abuse, peer pressure, rehab.",
      grammar: "Subordinating conjunctions + transitional devices.",
      short: "Causes, effects, family/school role, rehab.",
    },
  },
  7: {
    unit: 7,
    focus: "Time · Shelley’s sea",
    concepts: [
      { label: "Sea metaphor", detail: "Time as an unfathomable sea.", opens: "mcq-vocab" },
      { label: "Shoreless / howling", detail: "No boundary — relentless force.", opens: "mcq-vocab" },
      { label: "Brackish tears", detail: "Grief salted by human tears.", opens: "mcq-vocab" },
      { label: "Tone & humanity", detail: "How people stand against time.", opens: "short" },
      { label: "Glossary", detail: "Poem vocabulary from the bank.", opens: "mcq-spelling" },
      { label: "Precis & devices", detail: "Metaphor vs simile; precis in your words.", opens: "mcq-grammar" },
    ],
    skillHints: {
      reading: "Poem MCQs — sea, shoreless, brackish, howling, treacherous.",
      grammar: "metaphor vs simile; personification; precis rules.",
      short: "Symbol, personification, tone, humanity vs time.",
    },
  },
  8: {
    unit: 8,
    focus: "Pollution-free Pakistan",
    concepts: [
      { label: "Air & smoke", detail: "Vehicle smoke in cities.", opens: "mcq-vocab" },
      { label: "Trees & oxygen", detail: "Greenery cuts pollution.", opens: "mcq-vocab" },
      { label: "Transport & energy", detail: "Public transit, wind, solar.", opens: "mcq-vocab" },
      { label: "Daily actions", detail: "Cloth bags and mutual effort.", opens: "short" },
      { label: "Glossary", detail: "Essay vocabulary from the bank.", opens: "mcq-spelling" },
      { label: "Claim + evidence", detail: "Point backed by relevant proof.", opens: "mcq-grammar" },
    ],
    skillHints: {
      reading: "Essay MCQs on causes, trees, transport, energy, media.",
      grammar: "Claim, evidence, capitalization fix from the unit.",
      short: "Causes/effects, greenery, daily actions, renewables.",
    },
  },
  9: {
    unit: 9,
    focus: "The Road Not Taken · Frost",
    concepts: [
      { label: "Yellow wood", detail: "Where two roads diverge.", opens: "mcq-vocab" },
      { label: "Less traveled", detail: "The road he chooses.", opens: "mcq-vocab" },
      { label: "Sigh ages hence", detail: "Mixed feeling looking back.", opens: "mcq-vocab" },
      { label: "Life choices", detail: "Roads as decisions that shape us.", opens: "short" },
      { label: "Glossary", detail: "Poem vocabulary from the bank.", opens: "mcq-spelling" },
      { label: "Inference & precis", detail: "Complex sentences, paraphrase, precis.", opens: "mcq-grammar" },
    ],
    skillHints: {
      reading: "All ten book MCQs on the poem.",
      grammar: "Complex sentences, inference, paraphrase, precis.",
      short: "Setting, regret, “come back”, future sigh.",
    },
  },
  10: {
    unit: 10,
    focus: "The Three Questions · Tolstoy",
    concepts: [
      { label: "King’s three questions", detail: "When, who, what — the search begins.", opens: "mcq-vocab" },
      { label: "Hermit", detail: "Digging when the king arrives.", opens: "mcq-vocab" },
      { label: "Enemy healed", detail: "The wounded man the king saves.", opens: "mcq-vocab" },
      { label: "Answers", detail: "Now · the person with you · do good.", opens: "short" },
      { label: "Glossary", detail: "Story vocabulary from the bank.", opens: "mcq-spelling" },
      { label: "Reported speech", detail: "Tense shift; gerund / participle.", opens: "mcq-grammar" },
    ],
    skillHints: {
      reading: "Book MCQs on who, advisors, hermit, digging, enemy.",
      grammar: "Reported speech tense shift; gerund / participle.",
      short: "Three questions + how the hermit teaches through events.",
    },
  },
};

export function getUnitTeachPack(unitNumber: number): UnitTeachPack {
  return (
    unitTeachPacks[unitNumber] ?? {
      unit: unitNumber,
      focus: "Chapter focus",
      concepts: [],
      skillHints: {},
    }
  );
}

export const CONCEPT_SKILL_LABEL: Record<string, string> = {
  "mcq-vocab": "Reading",
  "mcq-spelling": "Glossary",
  "mcq-grammar": "Language",
  "mcq-figures": "Figures",
  "mcq-ough": "–ough",
  "mcq-hyphens": "Hyphens",
  short: "Short Qs",
  "short-writing": "Writing",
  "short-oral": "Oral",
  "short-edit": "Edit",
  "short-context": "Context",
  "short-idioms": "Idioms",
};
