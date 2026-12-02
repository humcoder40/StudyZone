/** Student-facing chapter summaries for the English path (formatted UI). */

export type UnitSummary = {
  unit: number;
  overview: string;
  keyIdeas: string[];
};

export const unitSummaries: Record<number, UnitSummary> = {
  1: {
    unit: 1,
    overview:
      "This unit explains how Hazrat Muhammad (SAW) reformed society for women, orphans, and slaves. You will see the unfair tribal system before Islam, the rights that were introduced, and why those values still matter for justice today.",
    keyIdeas: [
      "Pre-Islamic Arabia was patriarchal — women, orphans, and slaves often had little protection.",
      "Women gained rights to inherit property, consent to marriage, fair divorce, and seek knowledge.",
      "Orphans were to be treated kindly; guardians must be accountable and not exploit their wealth.",
      "Slavery was weakened through emancipation and humane, dignified treatment.",
      "The Qur’an and Prophetic example linked faith with justice, compassion, and equality.",
    ],
  },
  2: {
    unit: 2,
    overview:
      "My Beloved Pakistan is a patriotism poem. It praises the flag, the beauty of the land, and calls young people to work hard, learn, and stay united for the country.",
    keyIdeas: [
      "The main theme is love and pride for Pakistan.",
      "The flag is compared to a beacon that shines in the night.",
      "The poem names deserts, rivers, mountains, and snowy northern peaks.",
      "Youth are asked to work, learn, and stand united.",
      "The strongest emotion is pride and devotion.",
    ],
  },
  3: {
    unit: 3,
    overview:
      "This essay shows how digital globalisation is changing English — new words, code-switching, emojis, and faster online writing — while warning that local languages can be pushed aside.",
    keyIdeas: [
      "English often works as a global lingua franca online.",
      "Code-switching mixes English with another language (e.g. Taglish, Singlish).",
      "Digital life created words like hashtag, selfie, and meme.",
      "People often shorten grammar for speed in messages.",
      "Emojis can replace or support words; heavy English use may risk local languages.",
    ],
  },
  4: {
    unit: 4,
    overview:
      "The Earth: Act Now for Tomorrow is about climate action. It links fossil fuels to warming, explains the Paris Agreement goal, and shows what countries and individuals can do.",
    keyIdeas: [
      "Climate action means cutting greenhouse gases and protecting the environment.",
      "A major cause is human activity such as burning fossil fuels.",
      "The Paris Agreement aims to keep warming below 2°C.",
      "Rising heat melts glaciers and raises sea levels; poorer countries adapt less easily.",
      "Everyday choices like public transport are part of the solution.",
    ],
  },
  5: {
    unit: 5,
    overview:
      "Oscar Wilde’s The Happy Prince tells how a golden statue and a swallow give away jewels and gold to help the poor — proving that true worth is kindness, not wealth.",
    keyIdeas: [
      "The Prince once lived in joy at Sans-Souci; as a statue he sees city suffering.",
      "The Swallow delays Egypt to carry the Prince’s gifts.",
      "The ruby, sapphires, and gold leaf go to people in need.",
      "When melted, the lead heart will not melt — true love lasts.",
      "Beauty emptied for compassion is the story’s moral centre.",
    ],
  },
  6: {
    unit: 6,
    overview:
      "Drug Abuse teaches what harmful drug use is, why peer pressure matters, how health and behaviour suffer, and how family, school, and rehab can help prevent and recover.",
    keyIdeas: [
      "Drug abuse is the harmful use of drugs.",
      "Peer pressure is a major cause among youth.",
      "Abuse can damage the brain and change behaviour.",
      "Rehab centres treat addiction with support.",
      "Families and schools help through care, talk, awareness, and healthy activities.",
    ],
  },
  7: {
    unit: 7,
    overview:
      "Shelley’s poem Time pictures time as a huge, shoreless sea — powerful, grief-filled, and hard to control. You will practise reading metaphor, tone, and short responses.",
    keyIdeas: [
      "Time is compared to an unfathomable sea.",
      "“Shoreless flood” suggests time has no clear boundary.",
      "“Brackish” links time to the salt of human tears and grief.",
      "Words like howling and treacherous show danger and force.",
      "The poem’s tone is serious and often bleak about humanity vs time.",
    ],
  },
  8: {
    unit: 8,
    overview:
      "Pollution-Free Pakistan with Greenery All Around explains city air pollution, why trees matter, and practical steps — public transport, cloth bags, renewables, and shared effort.",
    keyIdeas: [
      "Vehicle smoke is a main cause of city air pollution.",
      "Trees release oxygen and help cut pollution.",
      "Public transport is better for air than endless private cars.",
      "Cloth bags and less plastic help at home.",
      "Wind and solar are safer energy choices; media and schools can spread awareness.",
    ],
  },
  9: {
    unit: 9,
    overview:
      "Frost’s The Road Not Taken is about a fork in a yellow wood. The speaker chooses one path and later looks back with a sigh — a poem about life choices, not just a walk in the forest.",
    keyIdeas: [
      "Two roads diverge in a yellow wood; the speaker is sorry he cannot take both.",
      "He chooses the one that seems less traveled.",
      "Leaves cover both roads that morning — the paths look similar.",
      "Ages hence he will tell the story with a sigh.",
      "The roads stand for choices that shape a life.",
    ],
  },
  10: {
    unit: 10,
    overview:
      "Tolstoy’s The Three Questions follows a king who wants to know the right time, the right people, and the right action. A hermit and a wounded enemy teach him that the answer is now, the person with you, and doing good.",
    keyIdeas: [
      "The king seeks three answers; learned men disagree.",
      "He finally visits a hermit who is digging.",
      "Helping a wounded enemy becomes the real lesson.",
      "The most important time is now — the present.",
      "The most important person is whoever is with you; the most important action is to do good.",
    ],
  },
};

export function getUnitSummary(unitNumber: number): UnitSummary | null {
  return unitSummaries[unitNumber] ?? null;
}
