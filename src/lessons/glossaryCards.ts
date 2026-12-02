/** Glossary warm-up flip cards — word · meaning · quiz trap. */

export type GlossaryFlipCard = {
  word: string;
  meaning: string;
  trap: string;
};

const byUnit: Record<number, GlossaryFlipCard[]> = {
  1: [
    {
      word: "patriarchal",
      meaning: "a social system where men hold primary power and dominate",
      trap: "Not “women hold primary power.”",
    },
    {
      word: "emancipation",
      meaning: "being freed from restrictions, especially from slavery",
      trap: "Not “forced into unpaid labour.”",
    },
    {
      word: "oppressed",
      meaning: "treated cruelly or unfairly, especially by those in power",
      trap: "Kind / praised options are distractors.",
    },
    {
      word: "inherit",
      meaning: "receive property or money from someone after their death",
      trap: "Borrow / hide / sell are not inherit.",
    },
    {
      word: "accountable",
      meaning: "responsible for your actions and expected to explain them",
      trap: "“Never explain” is the opposite.",
    },
    {
      word: "reforms",
      meaning: "changes made to improve a system, law, or organization",
      trap: "Not parties, secrets, or unchanged copies.",
    },
  ],
  2: [
    {
      word: "beacon",
      meaning: "a light or visible object serving as a signal",
      trap: "Not a quiet shadow or empty road.",
    },
    {
      word: "soar",
      meaning: "fly or rise high in the air",
      trap: "Not sink or crawl.",
    },
    {
      word: "strive",
      meaning: "make great efforts to achieve something",
      trap: "Not give up early.",
    },
    {
      word: "pride",
      meaning: "a feeling of deep pleasure or satisfaction",
      trap: "Not fear or mild boredom.",
    },
  ],
  3: [
    {
      word: "evolve",
      meaning: "develop gradually",
      trap: "Not vanish instantly.",
    },
    {
      word: "omit",
      meaning: "leave out or exclude",
      trap: "Not add extra detail.",
    },
    {
      word: "profound",
      meaning: "very great or intense",
      trap: "Not tiny or only funny.",
    },
    {
      word: "hybrid",
      meaning: "made by combining two different elements",
      trap: "Not a pure single type.",
    },
    {
      word: "flexibility",
      meaning: "the ability to be easily modified",
      trap: "Not total rigidity.",
    },
  ],
  4: [
    {
      word: "crucial",
      meaning: "of great importance",
      trap: "Not of little value.",
    },
    {
      word: "sustainable",
      meaning: "able to be maintained at a certain rate or level",
      trap: "Not always temporary.",
    },
    {
      word: "renewable",
      meaning: "capable of being replaced",
      trap: "Not usable only once.",
    },
    {
      word: "emission",
      meaning: "the production and discharge of gas or radiation",
      trap: "Not planting trees.",
    },
    {
      word: "disaster",
      meaning: "an event that results in great harm, damage, or death",
      trap: "Not a mild joke.",
    },
  ],
  5: [
    {
      word: "gilded",
      meaning: "covered with a thin layer of gold",
      trap: "Not blue paint or solid gold.",
    },
    {
      word: "alighted",
      meaning: "landed or came down gently from the air",
      trap: "Not flew higher.",
    },
    {
      word: "starving",
      meaning: "suffering or dying from extreme hunger",
      trap: "Not well fed.",
    },
    {
      word: "agility",
      meaning: "the ability to move quickly and easily",
      trap: "Not lazy stillness.",
    },
  ],
  6: [
    {
      word: "addicted",
      meaning: "unable to stop using something harmful, like drugs",
      trap: "Not fully free to stop anytime.",
    },
    {
      word: "rehabilitation",
      meaning: "a process to help someone recover from addiction",
      trap: "Not a party celebrating drugs.",
    },
    {
      word: "awareness",
      meaning: "knowing or understanding something",
      trap: "Not total silence / no knowledge.",
    },
    {
      word: "harmful",
      meaning: "causing damage or hurt",
      trap: "Not completely safe.",
    },
    {
      word: "protect",
      meaning: "to keep someone or something safe from harm",
      trap: "Not expose to danger.",
    },
  ],
  7: [
    {
      word: "unfathomable",
      meaning: "impossible to understand or measure",
      trap: "Not easy to measure.",
    },
    {
      word: "ebb",
      meaning: "the outward flow of the tide; a decline",
      trap: "Not a sudden rise with no fall.",
    },
    {
      word: "woe",
      meaning: "great sorrow or distress",
      trap: "Not mild joy.",
    },
    {
      word: "treacherous",
      meaning: "dangerous or deceitful",
      trap: "Not loyal and honest.",
    },
    {
      word: "shoreless",
      meaning: "without a shore; having no boundary or end",
      trap: "Not a tiny island with clear edges.",
    },
  ],
  8: [
    {
      word: "deforestation",
      meaning: "the cutting down or removal of many trees from an area",
      trap: "Not planting many new trees.",
    },
    {
      word: "biodiversity",
      meaning: "the variety of living things in a place",
      trap: "Not only one species.",
    },
    {
      word: "urbanization",
      meaning: "the growth of cities as people move from rural areas",
      trap: "Not cities shrinking.",
    },
    {
      word: "sustainable",
      meaning: "can last a long time without harming the environment",
      trap: "Not always temporary and harmful.",
    },
  ],
  9: [
    {
      word: "diverged",
      meaning: "split or branched off",
      trap: "Not joined into one path.",
    },
    {
      word: "trodden",
      meaning: "walked on",
      trap: "Not never touched by any foot.",
    },
    {
      word: "sigh",
      meaning: "a deep breath expressing emotion",
      trap: "Not a loud cheer.",
    },
    {
      word: "undergrowth",
      meaning: "thick bushes and small trees under larger trees",
      trap: "Not open sky with nothing below.",
    },
  ],
  10: [
    {
      word: "necessary",
      meaning: "needed; essential",
      trap: "Not optional fluff.",
    },
    {
      word: "attentive",
      meaning: "paying close attention",
      trap: "Not distracted.",
    },
    {
      word: "repented",
      meaning: "felt sorry for something wrong",
      trap: "Not celebrated wrongdoing.",
    },
    {
      word: "revived",
      meaning: "became conscious or strong again",
      trap: "Not died suddenly.",
    },
    {
      word: "threshold",
      meaning: "the entrance or doorway to a house or room",
      trap: "Not the highest peak of a roof.",
    },
  ],
};

export function getGlossaryFlipCards(unitNumber: number): GlossaryFlipCard[] {
  return byUnit[unitNumber] ?? byUnit[1]!;
}
