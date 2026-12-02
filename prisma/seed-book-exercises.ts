/**
 * Seed practice banks from PTB Class-10 English BOOK exercises.
 * Reading = exact “Choose the correct option” stems
 * Glossary = unit glossary (meaning / spelling drills)
 * Grammar = book language exercises → MCQ
 * Short = book “Answer the following” (typed + model + AI)
 *
 * Run: npx tsx prisma/seed-book-exercises.ts
 */
import "dotenv/config";
import { PrismaClient, type Prisma } from "@prisma/client";

const prisma = new PrismaClient();
const BOOK_SLUG = "10th-english-new";

type Opt = "A" | "B" | "C" | "D";
type Sub =
  | "vocab"
  | "spelling"
  | "grammar"
  | "figures"
  | "ough"
  | "hyphens";
type Mcq = {
  subtype: Sub;
  prompt: string;
  options: [string, string, string, string];
  correctId: Opt;
  explanation: string;
  source: string;
};
type Short = {
  prompt: string;
  modelAnswer: string;
  chapterHint: string;
  subtype?: string;
};
type Bank = {
  unit: number;
  title: string;
  reading: Mcq[];
  glossary: Mcq[];
  grammar: Mcq[];
  shorts: Short[];
};

const IDS: Opt[] = ["A", "B", "C", "D"];

/** Deterministic shuffle so correct answers aren’t always B/C across a set. */
function scatterOptions(
  options: [string, string, string, string],
  correctId: Opt,
  salt: string,
): { options: [string, string, string, string]; correctId: Opt } {
  const correct = options[IDS.indexOf(correctId)]!;
  const arr = [...options];
  let h = 2166136261;
  for (let i = 0; i < salt.length; i += 1) {
    h ^= salt.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  for (let i = arr.length - 1; i > 0; i -= 1) {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    const j = Math.abs(h) % (i + 1);
    const tmp = arr[i]!;
    arr[i] = arr[j]!;
    arr[j] = tmp;
  }
  return {
    options: arr as [string, string, string, string],
    correctId: IDS[arr.indexOf(correct)]!,
  };
}

function R(
  prompt: string,
  options: [string, string, string, string],
  correctId: Opt,
  explanation: string,
): Mcq {
  const scattered = scatterOptions(options, correctId, prompt);
  return {
    subtype: "vocab",
    prompt,
    options: scattered.options,
    correctId: scattered.correctId,
    explanation,
    source: "book:B Choose the correct option",
  };
}

/** Glossary meaning MCQ — distractors must be full definitions (similar length). */
function Gmean(
  word: string,
  meaning: string,
  wrongs: [string, string, string],
): Mcq {
  const minLen = Math.floor(meaning.length * 0.65);
  for (const w of wrongs) {
    if (w.length < minLen) {
      throw new Error(
        `Glossary distractor too short for "${word}" (${w.length} < ${minLen}): "${w}"`,
      );
    }
  }
  const opts = [meaning, ...wrongs] as [string, string, string, string];
  const rot = word.length % 4;
  const options: [string, string, string, string] = [
    opts[rot % 4]!,
    opts[(rot + 1) % 4]!,
    opts[(rot + 2) % 4]!,
    opts[(rot + 3) % 4]!,
  ];
  return {
    subtype: "spelling",
    prompt: `Glossary · What does “${word}” mean?`,
    options,
    correctId: IDS[options.indexOf(meaning)]!,
    explanation: `“${word}” means ${meaning}. The other choices twist or reverse that sense — keep the chapter meaning, not a look-alike trap.`,
    source: "book:Glossary",
  };
}

function Gspell(
  word: string,
  wrongs: [string, string, string],
  hint: string,
): Mcq {
  const opts = [word, ...wrongs] as [string, string, string, string];
  const rot = (word.length + 2) % 4;
  const options: [string, string, string, string] = [
    opts[rot % 4]!,
    opts[(rot + 1) % 4]!,
    opts[(rot + 2) % 4]!,
    opts[(rot + 3) % 4]!,
  ];
  return {
    subtype: "spelling",
    prompt: `Glossary · Choose the correct spelling (${hint}).`,
    options,
    correctId: IDS[options.indexOf(word)]!,
    explanation: `The correct spelling is “${word}”. Say it syllable by syllable and watch doubled letters or silent letters that look-alike options usually mess up.`,
    source: "book:Glossary",
  };
}

function Gr(
  prompt: string,
  options: [string, string, string, string],
  correctId: Opt,
  explanation: string,
  source: string,
  subtype: Sub = "grammar",
): Mcq {
  const scattered = scatterOptions(options, correctId, prompt + source);
  return {
    subtype,
    prompt,
    options: scattered.options,
    correctId: scattered.correctId,
    explanation,
    source,
  };
}

function S(
  prompt: string,
  modelAnswer: string,
  chapterHint: string,
  subtype = "reading",
): Short {
  return { prompt, modelAnswer, chapterHint, subtype };
}

const BANKS: Bank[] = [
  {
    unit: 1,
    title: "Social Reforms",
    // Unit 1 has no “Choose the correct option” block in the book.
    reading: [],
    glossary: [
      Gmean("patriarchal", "a social system where men hold primary power and dominate", ["a social system where children make every law and rule", "a social system where women hold primary power and lead", "a trading system where merchants hold all the wealth"]),
      Gmean("emancipation", "the act of being freed from restrictions, especially from slavery", ["the act of being forced into unpaid labour against one's will", "the act of raising taxes on farmers during a crisis", "the act of writing poetry about freedom and justice"]),
      Gmean("oppressed", "treated cruelly or unfairly, especially by those in power", ["treated kindly and fairly by leaders and neighbours", "praised publicly for courage by those in power", "paid equally for work by every employer nearby"]),
      Gmean("inherit", "to receive something like property, money, etc. from someone after his/ her death", ["to borrow something like tools or money from someone for a short time", "to hide something like property or money so that others cannot find it", "to sell something like property or goods to someone in the open market"]),
      Gmean("accountable", "responsible for your actions and expected to explain them when you are asked", ["free from any duty and never expected to explain what you did", "secretly powerful and never required to answer for decisions", "always silent in meetings and unwilling to share any ideas"]),
      Gmean("reforms", "changes made to improve a system, law, or organization", ["parties held to celebrate an unchanged custom or festival", "secrets kept to protect an old rule from any review", "copies made to preserve a book without changing a word"]),
      Gspell("patriarchal", ["patriarcal", "patriarkal", "patrirchal"], "men hold primary power"),
      Gspell("emancipation", ["emancipaton", "emansipation", "emancipationn"], "freedom from slavery"),
      Gspell("widespread", ["widespred", "widespreed", "widesspread"], "over a large area"),
      Gspell("oppressed", ["oppresed", "oppresssed", "oppresed"], "treated unfairly"),
    ],
    grammar: [
      // Book: B Fill in the blanks with appropriate figures of speech (answers from unit teaching list)
      Gr("Fill in figures of speech: “howling like a hungry wolf” is a:", ["Metaphor", "Simile", "Oxymoron", "Idiom"], "B", "The clue word like compares two things — howling and a wolf’s cry — so this is a simile. A metaphor would drop like/as and say something is something else.", "book:B figures of speech", "figures"),
      Gr("“his courage had turned to stone” is a:", ["Simile", "Metaphor", "Onomatopoeia", "Alliteration"], "B", "Courage is said to have become stone with no like/as — a direct comparison, so metaphor. Simile would need like or as.", "book:B figures of speech", "figures"),
      Gr("“Crash!” for the window is:", ["Hyperbole", "Onomatopoeia", "Idiom", "Oxymoron"], "B", "Crash imitates the real sound of breaking glass, so it is onomatopoeia — not exaggeration (hyperbole) or opposite ideas (oxymoron).", "book:B figures of speech", "figures"),
      Gr("“This storm is going to bury us alive!” is:", ["Hyperbole", "Simile", "Personification", "Alliteration"], "A", "Nobody is literally being buried; the speaker exaggerates danger for effect — classic hyperbole.", "book:B figures of speech", "figures"),
      Gr("“bitter sweetness” is a/an:", ["Idiom", "Oxymoron", "Metaphor", "Simile"], "B", "Bitter and sweet clash as opposites placed together — that pairing is an oxymoron.", "book:B figures of speech", "figures"),
      Gr("“in over my head” is a/an:", ["Literal depth", "Idiom", "Simile", "Alliteration"], "B", "Speakers mean “facing something too hard,” not actual water over the head — so the phrase is an idiom (meaning ≠ word-for-word).", "book:B figures of speech", "figures"),
      Gr("“silently slipping sideways” is:", ["Alliteration", "Oxymoron", "Hyperbole", "Metaphor"], "A", "The repeated starting s- sound (silently / slipping / sideways) is alliteration — sound play, not opposite ideas or exaggeration.", "book:B figures of speech", "figures"),
      Gr("Match –ough: though means:", ["a sudden noise from the throat", "even if; however", "not smooth", "an idea"], "B", "though means even if / however (concession). Do not mix it with through (from side to side) or cough (throat noise).", "book:C –ough", "ough"),
      Gr("Match –ough: cough means:", ["even if; however", "a sudden noise from the throat", "as much as needed", "to pass from one side to another"], "B", "cough is the sudden noise from the throat. though means “however”; through means “pass from one side to another.”", "book:C –ough", "ough"),
      Gr("Match –ough: rough means:", ["as much as needed", "not smooth", "an idea", "even if"], "B", "rough means not smooth (or harsh conditions). enough means “as much as needed”; thought means “an idea.”", "book:C –ough", "ough"),
      Gr("Match –ough: enough means:", ["not smooth", "as much as needed", "an idea", "throat noise"], "B", "enough means as much as needed. It sounds near “uff,” unlike though (~go) or through (~oo).", "book:C –ough", "ough"),
      Gr("Match –ough: thought means:", ["to pass from one side to another", "an idea", "even if", "not smooth"], "B", "thought means an idea in the mind. through (pass from side to side) looks similar but means something else.", "book:C –ough", "ough"),
      Gr("Match –ough: through means:", ["an idea", "to pass from one side to another", "throat noise", "as much as needed"], "B", "through means to pass from one side to another. though (however) and thought (idea) are different words with different sounds.", "book:C –ough", "ough"),
      Gr("Choose the correctly hyphenated form: part time job →", ["parttime job", "part-time job", "part time-job", "part—time job"], "B", "part and time work together as one adjective before the noun job, so hyphenate: part-time job. Do not glue them into one word or put the hyphen after time.", "book:B hyphens", "hyphens"),
      Gr("Choose the correctly hyphenated form: check in desk →", ["checkin desk", "check in-desk", "check-in desk", "check in desk"], "C", "check-in is a fixed hyphenated compound naming the kind of desk. Leaving a space or hyphenating the wrong pair is incorrect.", "book:B hyphens", "hyphens"),
      Gr("Choose the correctly hyphenated form: well deserved speech →", ["welldeserved speech", "well deserved-speech", "well-deserved speech", "well deserved speech"], "C", "well and deserved jointly describe speech before the noun, so write well-deserved speech. After a verb you often drop the hyphen (“was well deserved”).", "book:B hyphens", "hyphens"),
      Gr("Choose the correctly hyphenated form: mother in law →", ["motherinlaw", "mother in-law", "mother-in-law", "mother in law"], "C", "mother-in-law is a standard relationship compound — keep both hyphens. It is not written as one jammed word or with spaces only.", "book:B hyphens", "hyphens"),
    ],
    shorts: [
      S("What was the social condition of women, orphans, and slaves in pre-Islamic Arabia?", "Pre-Islamic Arabia was tribal and patriarchal. Women often lacked basic rights; newborn girls were sometimes buried alive. Orphans were exploited and unprotected. Slavery was widespread and slaves were treated as subhuman with little legal recognition.", "Book · Reading · A Q1"),
      S("What are the three specific rights that Hazrat Muhammad (SAW) introduced for women?", "Women gained rights to own and inherit property, to give consent to marriage (no forced marriage), and fair treatment in divorce including maintenance. Education/seeking knowledge was also encouraged for women.", "Book · Reading · A Q2"),
      S("What role did the Qur'an play in guiding the Rasoolullah's (SAW) social reforms? Provide two examples.", "The Qur'an gave the moral and legal basis for reforms. Examples: equality and piety (e.g. 49:13) and inheritance rights for women (Surah An-Nisa), plus guidance on caring for orphans.", "Book · Reading · A Q3"),
      S("How did Hazrat Muhammad (SAW) promote the emancipation of slaves?", "Rather than abrupt abolition only, reforms promoted emancipation, dignity, and equality — freeing slaves was encouraged as a virtuous act and the status of slaves was raised morally and socially.", "Book · Reading · A Q4"),
      S("What steps did Rasoolullah (SAW) take to ensure the humane treatment of slaves?", "Slaves were to be treated as human beings with dignity and kindness, not as subhuman property. Teachings linked belief with justice and mercy toward the weak, including slaves.", "Book · Reading · A Q5"),
      S("What values in the Rasoolullah's (SAW) reforms are still relevant to modern societies addressing social justice issues?", "Justice, compassion, equality, human dignity, and protection of the vulnerable (women, orphans, marginalized people) remain relevant to modern social-justice work.", "Book · Reading · A Q6"),
      S("What is an idiom? Give one example in your own words.", "An idiom is a phrase whose meaning is different from the literal meanings of its words. Example: “in over my head” means facing something too difficult — not literally underwater.", "Book · Vocabulary · idioms", "idioms"),
      S("Rewrite this paragraph with correct capitals, spelling, and verb forms:\n\"yesterday me and my friend went to the park we seen a group of kids playing soccer and decide to join them it was real fun and everyone was nice. after that we walk to the ice cream shop but it were closed. we was disapointed but we still had a great time\"", "Yesterday my friend and I went to the park. We saw a group of kids playing soccer and decided to join them. It was really fun and everyone was nice. After that we walked to the ice cream shop, but it was closed. We were disappointed, but we still had a great time.", "Book · Writing · A edit", "edit"),
      S("Write a short story on “Kindness” (about 8–10 lines) using clear paragraphs.", "Sample: A student notices a classmate without lunch and quietly shares food. Later the helped classmate returns a lost notebook. Kindness spreads when small honest acts are repeated — the story shows empathy, courage to help, and how one good deed invites another.", "Book · Reading · A Kindness story", "writing"),
      S("Plan a paragraph with the process approach (brainstorm → organise → write) on a topic of your choice. Write the final paragraph here.", "Sample topic — My favourite hobby: After listing ideas (peace, skill, routine), organise opening → details → closing. Final: My favourite hobby is reading because it calms me, grows my vocabulary, and lets me travel through stories without leaving home.", "Book · Writing · D process paragraph", "writing"),
    ],
  },
  {
    unit: 2,
    title: "My Beloved Pakistan",
    reading: [
      R("What is the main theme of the poem?", ["friendship", "patriotism and love for country", "nature and seasons", "hard work and honesty"], "B", "The poem praises Pakistan and calls citizens to love and serve it — so the main theme is patriotism and love for country, not just friendship, seasons, or hard work alone."),
      R("What does the poet compare the flag to?", ["a painting", "a bright flower", "a beacon in the night", "a flying bird"], "C", "The poem says the flag shines like a beacon in the night — a guiding light. It is not compared to a painting, flower, or bird."),
      R("Which part of Pakistan has been described as having snowy peaks?", ["the South", "the East", "the North", "the West"], "C", "Snowy peaks are linked to the North in the poem’s geography. South/East/West are not the snowy-peak region named here."),
      R("What does the poet encourage the young people to do for Pakistan?", ["travel abroad", "memorize poetry", "work, learn, and stand united", "plant trees only"], "C", "The call to youth is to work, learn, and stand united for the country — not to leave, only memorize poems, or plant trees alone."),
      R("What natural features have been mentioned in the poem?", ["skyscrapers and highways", "deserts, rivers, and mountains", "beaches and oceans", "forests and lakes"], "B", "The poem names deserts, rivers, and mountains (and northern snow). Skyscrapers/highways or beaches/oceans are not the listed features."),
      R("Which emotion is the strongest in the poem?", ["anger", "joy", "pride and devotion", "confusion"], "C", "Tone is proud and devoted toward Pakistan. Anger, plain joy, or confusion are not the dominant feelings."),
    ],
    glossary: [
      Gmean("beacon", "a light or other visible object serving as a signal", ["a quiet shadow cast by clouds on an empty road", "a closed door that blocks every sound from outside", "a dry well that no longer provides water to anyone"]),
      Gmean("soar", "fly or rise high in the air", ["sink slowly toward the ground after a long flight", "crawl carefully along the ground without leaving it", "freeze in place and refuse to move any farther"]),
      Gmean("strive", "make great efforts to achieve or obtain something", ["give up early before any real effort has begun", "sleep longer instead of working toward a goal", "hide always so that no challenge can reach you"]),
      Gmean("pride", "a feeling of deep pleasure or satisfaction", ["a sudden fear that makes a person want to run away", "a mild boredom that comes from having nothing to do", "a sharp anger that rises when someone is insulted"]),
      Gspell("beacon", ["beakon", "becon", "becan"], "signal light"),
      Gspell("strive", ["striv", "streive", "stryve"], "make great efforts"),
      Gspell("blooming", ["bloming", "bloomming", "bluoming"], "yielding flowers"),
      Gspell("glowing", ["gloweing", "gloing", "glowwing"], "shining with warmth"),
    ],
    grammar: [
      Gr("From the poem line style: “Shines like a beacon” is mainly a:", ["metaphor only", "simile (uses like)", "oxymoron", "idiom only"], "B", "The word like compares the flag’s shine to a beacon — that is a simile. A metaphor would drop like/as; an oxymoron pairs opposites.", "book:poem imagery / Language"),
    ],
    shorts: [
      { prompt: "What is the overall message of the poem?", modelAnswer: "Love and pride for Pakistan; citizens — especially youth — should stay united, work hard, and serve the country.", chapterHint: "Book · Reading · A Q1" },
      { prompt: "How does the poet show love for Pakistan?", modelAnswer: "Through praise of the flag, natural beauty, and calls to unity, work, and learning that express devotion.", chapterHint: "Book · Reading · A Q2" },
      { prompt: "Which natural features of Pakistan have been mentioned in the poem?", modelAnswer: "Deserts, rivers, mountains, and snowy northern peaks.", chapterHint: "Book · Reading · A Q3" },
      { prompt: "What symbols in the poem represent unity and patriotism?", modelAnswer: "The flag (beacon), shared land features, and the call for youth to stand united symbolize patriotism.", chapterHint: "Book · Reading · A Q4" },
      { prompt: "How can students like you, express patriotism in their daily life?", modelAnswer: "Study honestly, respect laws and the flag, help others, keep surroundings clean, and work together for progress.", chapterHint: "Book · Reading · A Q5" },
    ],
  },
  {
    unit: 3,
    title: "Digital Globalisation",
    reading: [
      R("What is the meaning of code-switching as used in the essay?", ["changing passwords frequently", "switching between slang and emojis", "mixing English with another language in conversation", "using only formal English in digital spaces"], "C", "In this unit, code-switching means mixing English with another language in the same conversation (e.g. Taglish). It is not about passwords, only emojis, or using formal English alone."),
      R("Which of the following is an example of a word created or popularized by digital platforms?", ["friend", "television", "hashtag", "grammar"], "C", "Hashtag became common through social media and digital platforms. Friend, television, and grammar are older everyday words, not platform coinages."),
      R("Why do the people often break grammar rules in online messages?", ["They don't know the rules.", "Online platforms encourage spelling errors.", "It's faster and more efficient in digital communication.", "Teachers tell them not to use grammar online."], "C", "The essay links informal online English to speed and efficiency — short messages drop articles, capitals, and punctuation. It is not mainly because teachers order it."),
      R("What role do emojis play in modern English?", ["They distract from real meanings.", "They serve as a replacement or support for words.", "They are used only by teenagers.", "They improve vocabulary."], "B", "Emojis can replace or support words to show tone and meaning quickly. They are not only for teenagers, and they are not mainly a vocabulary-building tool."),
      R("What is a possible negative impact of English dominating digital spaces?", ["Everyone will become fluent in English.", "People will stop reading books.", "Local languages may decline or disappear.", "People will stop using emojis."], "C", "When English dominates online life, local languages can be pushed aside and may decline. Fluency for everyone or dropping emojis is not the concern named."),
      R("What does the essay suggest about English spoken around the world today?", ["It is exactly the same everywhere.", "It is shaped by global media and cultural blending.", "It is becoming less important.", "It is mostly used by older generations."], "B", "World English is shaped by global media and cultural blending — hybrids and new usages appear. It is not identical everywhere or fading in importance."),
      R("Which of the following best defines lingua franca as used in the unit?", ["a local dialect spoken in France", "a universal sign language", "a common language used by speakers of different native languages", "a type of digital slang"], "C", "A lingua franca is a shared bridge language used by people who have different mother tongues. It is not “French dialect,” sign language, or slang alone."),
    ],
    glossary: [
      Gmean("evolve", "develop gradually", ["vanish instantly without any slow change", "copy forever with no new form at all", "freeze solid and stop changing over time"]),
      Gmean("omit", "leave out or exclude", ["add extra detail into every sentence", "repeat the same point again and again", "celebrate loudly instead of cutting a line"]),
      Gmean("profound", "very great or intense", ["very small and barely noticeable at all", "only funny and never serious in meaning", "a temporary joke that fades within a day"]),
      Gmean("hybrid", "a thing made by combining two different elements", ["a pure single type with no mixing involved", "a broken piece that cannot be used again", "an empty set that contains nothing inside it"]),
      Gmean("flexibility", "the ability to be easily modified", ["total rigidity that refuses any change at all", "random noise that has no clear pattern or use", "complete silence with no room to adapt or bend"]),
      Gspell("fascinating", ["facsinating", "fassinating", "fascineting"], "extremely interesting"),
      Gspell("controversial", ["controvercial", "contraversial", "controversal"], "causing disagreement"),
      Gspell("abbreviations", ["abreviations", "abbreviashuns", "abbrevation"], "shortened forms"),
      Gspell("traditional", ["tradisional", "traditionnal", "traditonel"], "according to tradition"),
    ],
    grammar: [
      Gr("From the unit: English is often used as a global lingua franca. The word often is a/an:", ["noun", "adverb", "adjective", "gerund"], "B", "often tells how frequently something happens — it modifies the verb phrase — so it is an adverb. It is not naming a thing (noun) or describing a noun (adjective).", "book:Vocabulary and Grammar / usage"),
      Gr("Taglish / Singlish in the essay are examples of:", ["pure accents only", "hybrid dialects from code-switching", "punctuation marks", "tenses"], "B", "Taglish and Singlish mix English with other languages in everyday speech — hybrid dialects from code-switching — not mere accents, punctuation, or tense labels.", "book:Reading · code-switching"),
    ],
    shorts: [
      { prompt: "What is digital globalisation, and how is it connected to the English language?", modelAnswer: "Digital globalisation is worldwide digital connectivity. English became the main language of online communication, education, entertainment, and commerce, so digital life shapes how English is used.", chapterHint: "Book · Reading · A Q1" },
      { prompt: "Give examples of vocabulary that emerged through digital globalisation.", modelAnswer: "Hashtag, selfie, unfriend, meme, and abbreviations such as LOL, BTW, and DM.", chapterHint: "Book · Reading · A Q2" },
      { prompt: "What is code-switching, and how does it appear in online communication?", modelAnswer: "Mixing English with another language in conversation. Online, people create hybrids such as Taglish or Singlish.", chapterHint: "Book · Reading · A Q3" },
      { prompt: "How has digital communication affected traditional grammar rules?", modelAnswer: "Texting and social media encourage shorter messages; users often omit articles, punctuation, and capitalization. Formal writing still follows traditional rules.", chapterHint: "Book · Reading · A Q4" },
      { prompt: "What concerns does the author raise about the dominance of English on digital platforms?", modelAnswer: "Non-native speakers feel pressure to use English, which can marginalize local languages and risk their decline.", chapterHint: "Book · Reading · A Q5" },
    ],
  },
  {
    unit: 4,
    title: "The Earth: Act Now",
    reading: [
      R("What is the main purpose of climate action?", ["to reduce food waste", "to lower energy bills", "to reduce greenhouse gas emissions and protect the environment", "to improve international trade"], "C", "Climate action aims to cut greenhouse gas emissions and protect the Earth. Lower bills or trade may follow, but they are not the main purpose in the essay."),
      R("Which of the following is a major cause of climate change according to the essay?", ["overpopulation", "natural disasters", "human activities such as burning fossil fuels", "use of solar panels"], "C", "The essay points to human activities such as burning fossil fuels. Solar panels are a solution, not a cause; natural disasters are often effects."),
      R("The Paris Agreement aims to:", ["stop using all forms of energy", "end trade between countries", "limit global warming to below 2°C", "increase the production of oil and coal"], "C", "The Paris goal is to keep global warming below 2°C. It does not ban all energy or boost oil and coal."),
      R("What is a major consequence of rising global temperatures mentioned in the essay?", ["increase in literacy rates", "melting glaciers and rising sea levels", "fewer rainy days", "more employment opportunities"], "B", "Rising heat melts glaciers and lifts sea levels — a major effect named in the unit. Literacy or jobs are not the consequence given."),
      R("Why are the poor and developing countries more affected by climate change?", ["They pollute the most.", "They are more prepared for disasters.", "They often lack resources to recover or adapt.", "They benefit more from global warming."], "C", "They often lack money and systems to adapt or recover after climate damage. They are not “more prepared,” and they do not benefit from warming."),
      R("Which of the following is an example of individual climate action?", ["building highways", "using public transport instead of personal vehicles", "buying more packaged food", "travelling by airplane frequently"], "B", "Choosing public transport cuts personal emissions — a daily action. Highways, more packaging, or frequent flying usually increase impact."),
      R("The phrase “a global conversation rather than a fringe concern” suggests that:", ["Climate change is only discussed in scientific circles.", "Everyone around the world is now talking about climate change.", "Only young people are concerned about climate change.", "Climate action is not important anymore."], "B", "“Global conversation” means climate change is mainstream worldwide talk now — not a fringe topic only for scientists or only for youth."),
    ],
    glossary: [
      Gmean("crucial", "of great importance", ["of little value and easy to ignore completely", "a tiny detail that changes almost nothing", "a light joke told only for quick amusement"]),
      Gmean("sustainable", "able to be maintained at a certain rate or level", ["always temporary and impossible to keep going", "always harmful and unsafe for people or nature", "banned by law and never allowed in practice"]),
      Gmean("renewable", "capable of being replaced", ["usable only one time and then gone forever", "never able to be replaced once it is used up", "always toxic and unsafe no matter how it is used"]),
      Gmean("emission", "the production and discharge of gas or radiation", ["the planting of trees to cool a city street", "the complete silence that follows a loud storm", "the rainfall only, with no gas released at all"]),
      Gmean("disaster", "an event that results in great harm, damage, or death", ["an event that is only a mild joke among friends", "an event that is simply a quiet, peaceful day", "an event that is a small favour done for a neighbour"]),
      Gspell("sustainable", ["sustainible", "sustanable", "sustainabel"], "can be maintained"),
      Gspell("emission", ["emmission", "emision", "emmision"], "gas discharge"),
      Gspell("innovation", ["inovasion", "innnovation", "innovasion"], "new method/idea"),
    ],
    grammar: [
      // Book Vocabulary and Grammar: Euphemism / Oxymoron paragraph exercise
      Gr("Book · Figures of speech: “deafening silence” is a/an:", ["euphemism", "oxymoron", "simile", "verb"], "B", "Deafening and silence pull in opposite directions — loud vs quiet — so the pair is an oxymoron. A euphemism softens harsh ideas; a simile needs like/as.", "book:Vocabulary and Grammar · Euphemism/Oxymoron"),
      Gr("Book · A polite/mild phrase for something unpleasant is a/an:", ["oxymoron", "euphemism", "alliteration", "gerund"], "B", "A euphemism softens something harsh or blunt (e.g. “passed away” for died). An oxymoron pairs opposites; it does not mainly soften tone.", "book:Vocabulary and Grammar · Euphemism/Oxymoron"),
      Gr("Book paragraph: “ticking time bomb” for climate is mainly:", ["literal clock repair", "figurative metaphor for danger", "a spelling rule", "a hyphen rule"], "B", "Climate is not a literal bomb — the phrase pictures growing danger, so it is a figurative metaphor for urgency, not a spelling or hyphen rule.", "book:Vocabulary and Grammar · climate paragraph"),
    ],
    shorts: [
      { prompt: "What is climate action, according to the essay?", modelAnswer: "Steps to reduce greenhouse gas emissions and protect the environment so warming stays under control.", chapterHint: "Book · Reading · A Q1" },
      { prompt: "Mention at least two human activities that contribute to climate change.", modelAnswer: "Burning fossil fuels for energy/transport and other polluting industrial or lifestyle choices that raise greenhouse gases.", chapterHint: "Book · Reading · A Q2" },
      { prompt: "Name the two negative effects of climate change mentioned in the essay.", modelAnswer: "Examples from the essay include melting glaciers/rising sea levels and severe impacts that hit vulnerable communities hardest.", chapterHint: "Book · Reading · A Q3" },
      { prompt: "What is the purpose of the Paris Agreement?", modelAnswer: "To limit global warming to below 2°C through international climate action.", chapterHint: "Book · Reading · A Q4" },
      { prompt: "Give an example of how individuals can take part in climate action.", modelAnswer: "Use public transport, cut energy waste, recycle, avoid single-use plastics, support eco-friendly choices, plant trees.", chapterHint: "Book · Reading · A Q5" },
    ],
  },
  {
    unit: 5,
    title: "The Happy Prince",
    reading: [
      R("Where did the Happy Prince live before becoming a statue?", ["King's Palace", "Sans-Souci Palace", "Royal Garden", "Queen's Castle"], "B", "Before he was a statue, he lived in the Palace of Sans-Souci. The other palace/garden names are not the home named in the story."),
      R("Where did the Swallow want to migrate before meeting the Prince?", ["South America", "Nile Valley", "Eastern Asia", "Egypt"], "D", "The Swallow planned to fly to Egypt for the winter. South America, Nile Valley, and Eastern Asia are not the destination he names."),
      R("What did the Happy Prince give to the poor seamstress?", ["golden feather", "silver ring", "ruby jewel", "crystal bead"], "C", "He sends the ruby from his sword-hilt to the poor seamstress. Feather, ring, and crystal are not what he gives her."),
      R("What were the eyes of the Happy Prince made of?", ["white pearls", "blue diamonds", "shiny glass", "rare sapphires"], "D", "His eyes are rare sapphires. Pearls, diamonds, and glass are wrong materials for the statue’s eyes in the text."),
      R("What did the Mayor decide to do with the statue in the end?", ["paint again", "rebuild it", "remove statue", "burn it"], "C", "When the statue looks dull and useless to them, the Mayor has it pulled down/removed — not painted, rebuilt, or burned as the main decision."),
      // Q6 heart options don't match Wilde (didn't melt) — skipped as unscored book OCR oddity
      R("What did the Swallow do with the gold leaves?", ["buried them", "ate them up", "gave away", "sold them"], "C", "The Swallow peels the gold leaf and gives it away to the poor, following the Prince’s charity — not burying, eating, or selling it."),
      R("What was thrown onto the dust-heap together in the end?", ["bird bones", "gold dust", "lead heart", "silver wings"], "C", "The lead heart (that would not melt) is thrown on the dust-heap with the dead Swallow — showing their loyal bond. Gold dust or silver wings are not what is discarded together."),
    ],
    glossary: [
      Gmean("gilded", "covered with a thin layer of gold", ["covered with a thin layer of blue paint only", "made entirely of plain wood with no metal", "left empty inside with nothing covering it"]),
      Gmean("alighted", "landed or came down gently from the air", ["flew higher into the sky without coming down", "sank underwater and disappeared from view", "shouted loudly from a rooftop to the crowd"]),
      Gmean("starving", "suffering or dying from extreme hunger", ["well fed after a large and satisfying meal", "slightly bored with nothing interesting to do", "fast asleep after a long and peaceful night"]),
      Gmean("agility", "the ability to move quickly and easily", ["the habit of staying lazy and barely moving", "the state of feeling heavy and slow to react", "the practice of keeping complete silence always"]),
      Gspell("gilded", ["guilded", "gilided", "gildedd"], "covered with gold"),
      Gspell("agility", ["agilty", "agillity", "ajility"], "quick movement"),
      Gspell("ornithology", ["ornitholgy", "ornithollogy", "ornitholagy"], "study of birds"),
      Gspell("slumber", ["slumbur", "slummber", "slumbre"], "peaceful sleep"),
    ],
    grammar: [
      // Book: Parts of speech examples from The Happy Prince
      Gr("Book · Parts of speech: In “gently picked out the ruby”, gently is a/an:", ["noun", "adjective", "adverb", "preposition"], "C", "gently tells how the ruby was picked — it modifies the verb — so it is an adverb. Adjectives describe nouns; prepositions show relationships like on/in.", "book:Vocabulary and Grammar · Parts of Speech"),
      Gr("Book · Parts of speech: “Happy” in Happy Prince is a/an:", ["verb", "adjective", "adverb", "conjunction"], "B", "Happy describes the Prince (a noun), so it is an adjective. Adverbs usually modify verbs; conjunctions join clauses.", "book:Vocabulary and Grammar · Parts of Speech"),
      Gr("Book · Parts of speech: “On a tall column” — On is a/an:", ["noun", "preposition", "interjection", "verb"], "B", "On shows the place relationship between the statue and the column — a preposition. It is not naming a thing (noun) or showing action (verb).", "book:Vocabulary and Grammar · Parts of Speech"),
      Gr("Book · Parts of speech: “Ah!” is a/an:", ["noun", "interjection", "preposition", "article"], "B", "Ah! bursts out emotion or reaction — an interjection. Articles are a/an/the; prepositions show relationships.", "book:Vocabulary and Grammar · Parts of Speech"),
    ],
    shorts: [
      { prompt: "Why is the statue of the Happy Prince crying, even though he was known as “Happy Prince” during his life?", modelAnswer: "In life he never saw misery. As a statue high above the city he sees poverty everywhere, so he weeps for the poor.", chapterHint: "Book · Reading · A Q1" },
      { prompt: "What motivates the Swallow to delay his journey to Egypt and help the Happy Prince?", modelAnswer: "Pity and compassion for the Prince’s sadness move the Swallow to stay and help.", chapterHint: "Book · Reading · A Q2" },
      { prompt: "Describe the first act of kindness that the Happy Prince and the Swallow performed together.", modelAnswer: "They sent the ruby to a poor seamstress whose child was ill so she could buy food and care.", chapterHint: "Book · Reading · A Q3" },
      { prompt: "What message do you think Oscar Wilde is trying to convey about wealth, beauty, and true value?", modelAnswer: "Outer gold/beauty is empty if people suffer. True value is compassion and sacrifice — shown when Heaven treasures the lead heart and the Swallow.", chapterHint: "Book · Reading · A Q7" },
    ],
  },
  {
    unit: 6,
    title: "Drug Abuse",
    reading: [
      R("What is drug abuse?", ["unsafe medicine", "unhealthy habit", "harmful use of drugs", "unnatural cure"], "C", "Drug abuse means the harmful use of drugs — beyond safe medical use. “Unhealthy habit” is vague; the unit definition centers on harmful drug use."),
      // Book Q2 age-group options look OCR-broken (no “youth”); skipped
      R("What is a major cause of drug addiction among youth?", ["parental carelessness", "social media", "peer pressure", "bad company"], "C", "The unit names peer pressure as a major cause among youth — friends pushing risky use. Social media or “bad company” may relate, but peer pressure is the listed cause."),
      R("What harmful effect does drug abuse have on health?", ["weight gain", "brain damage", "muscle amputation", "numbness"], "B", "A key harmful effect given is brain damage. Weight gain, amputation, or numbness are not the main health effect named here."),
      R("What is a place where drug addicts are treated?", ["police station", "hospitals", "rehabilitation center", "bus station"], "C", "Treatment for addiction is linked to a rehabilitation center. A police station or bus station is not a treatment place; “hospitals” alone is less precise than rehab in the unit."),
    ],
    glossary: [
      Gmean("addicted", "unable to stop using something harmful, like drugs", ["fully free from any habit and able to stop anytime", "only mildly curious and not attached to any habit", "always healthy and never dependent on a substance"]),
      Gmean("rehabilitation", "a process to help someone recover from addiction", ["a party held to celebrate using drugs with friends", "a shortcut that leads a person straight back to drugs", "a sports score that has nothing to do with recovery"]),
      Gmean("awareness", "knowing or understanding something", ["total silence with no knowledge of what is happening", "random noise that does not explain any idea clearly", "physical height that has no link to understanding"]),
      Gmean("harmful", "causing damage or hurt", ["completely safe and unable to cause any injury", "clearly helpful and meant to support someone's health", "always neutral with neither help nor harm involved"]),
      Gmean("protect", "to keep someone or something safe from harm", ["to expose someone or something to serious danger", "to ignore someone completely when they need help", "to punish someone harshly without any fair reason"]),
      Gspell("addicted", ["adicted", "addictted", "addected"], "unable to stop"),
      Gspell("rehabilitation", ["rehabilatation", "rehbilitation", "rehabilition"], "recovery process"),
      Gspell("violence", ["violance", "violenec", "violeence"], "physical force that hurts"),
    ],
    grammar: [
      Gr("Book · Conjunctions: Which word is a subordinating conjunction?", ["and", "but", "because", "or"], "C", "because introduces a dependent reason clause (Because it rained, …). and / but / or are coordinating conjunctions that join equals.", "book:Vocabulary and Grammar · Conjunctions"),
      Gr("Book · Transitional devices: “However” in an essay is often a:", ["noun object", "transitional device", "tense", "article"], "B", "However signals contrast and steers the reader between ideas — a transitional device — not a noun object, tense form, or article.", "book:Vocabulary and Grammar · Transitional Devices"),
      Gr("Book · “As a result” mainly shows:", ["cause → effect", "random list", "spelling only", "rhyme"], "A", "As a result points from a cause to what follows — a cause → effect transition — not listing, spelling, or rhyme.", "book:Vocabulary and Grammar · Transitional Devices"),
    ],
    shorts: [
      { prompt: "What is drug abuse, and how does it affect individuals and society?", modelAnswer: "Harmful use of drugs. It damages health and behaviour, breaks families, increases crime/violence, and weakens society.", chapterHint: "Book · Reading · A Q1" },
      { prompt: "What are the common causes of drug abuse in Pakistan?", modelAnswer: "Peer pressure, stress, curiosity, weak guidance, and easy access among youth are common causes discussed in the unit.", chapterHint: "Book · Reading · A Q2" },
      { prompt: "What role can families and schools play in preventing drug abuse?", modelAnswer: "Families give care, talk, and supervision; schools educate, raise awareness, and offer healthy activities.", chapterHint: "Book · Reading · A Q6" },
      { prompt: "What are rehabilitation centers, and how do they help the people suffering from drug addiction?", modelAnswer: "Places that treat addiction with counseling and support so people can recover and return to healthier lives.", chapterHint: "Book · Reading · A Q8" },
    ],
  },
  {
    unit: 7,
    title: "Time",
    reading: [
      R("What metaphor does Shelley use to describe time in the poem?", ["river", "unfathomable sea", "mountain", "endless sky"], "B", "Time is pictured as an unfathomable sea — deep and hard to measure. River, mountain, and sky are not Shelley’s main metaphor here."),
      R("In the poem, the \"shoreless flood\" symbolizes:", ["the end of life", "the unpredictable nature of time", "the calmness of time", "the boundaries of time"], "B", "A flood with no shore suggests time with no clear edge — unbounded and unpredictable — not calmness or neat boundaries."),
      R("What emotion is most strongly conveyed by the word \"brackish\" in the context of the poem?", ["joy", "grief", "indifference", "hope"], "B", "Brackish links to salt (as of tears), so the strongest emotion is grief — not joy, indifference, or hope."),
      R("The \"howling\" of time in the poem suggests:", ["the joy of passing moments", "the calmness of eternity", "the destructive and relentless nature of time", "the beauty of the present"], "C", "Howling sounds fierce and wild — time as a destructive, relentless force, not calm, joyful, or gently beautiful."),
      R("What does the word \"treacherous\" imply about time in the poem?", ["Time is steady and reliable.", "Time is dangerous and deceptive.", "Time is comforting and gentle.", "Time is forgiving."], "B", "Treacherous means dangerous and not to be trusted — time can deceive. It is the opposite of steady, gentle, or forgiving."),
    ],
    glossary: [
      Gmean("unfathomable", "impossible to understand or measure", ["easy to understand and simple to measure exactly", "tiny in size and clear to anyone who looks once", "funny in tone and never serious or hard to grasp"]),
      Gmean("ebb", "the outward flow of the tide; a decline or decrease", ["the sudden rise of the tide with no falling back", "a cheerful party held beside the sea at night", "a fixed wall that never moves with the water"]),
      Gmean("woe", "great sorrow or distress", ["mild joy that comes from a small pleasant surprise", "great wealth collected without any worry or pain", "quiet silence that feels calm rather than painful"]),
      Gmean("treacherous", "dangerous or deceitful", ["loyal and honest in every promise that is made", "soft and gentle with no risk to anyone nearby", "bright and clear so that nothing is hidden at all"]),
      Gmean("shoreless", "without a shore; having no boundary or end", ["a tiny island with clear edges on every side", "a fenced yard that is closed and fully bounded", "a closed box that has a definite start and finish"]),
      Gspell("unfathomable", ["unfathomible", "unfathomalbe", "unfathamble"], "impossible to measure"),
      Gspell("treacherous", ["trecherous", "treachrous", "treacherus"], "dangerous/deceptive"),
      Gspell("brackish", ["brakish", "brackisht", "bracish"], "somewhat salty"),
    ],
    grammar: [
      Gr("Book language: “Time is a thief” is a:", ["simile", "metaphor", "euphemism", "hyphen"], "B", "Time is called a thief with no like/as — a direct comparison, so metaphor. A simile would say time is like a thief.", "book:Writing Skills · metaphor/simile"),
      Gr("Book language: “Time is like a river” is a:", ["metaphor", "simile", "oxymoron", "idiom only"], "B", "The word like marks a comparison — simile. Metaphor would drop like/as (“Time is a river”).", "book:Writing Skills · metaphor/simile"),
      Gr("Giving time a voice that “howls” is:", ["personification", "article error", "spelling", "passive only"], "A", "Howling is a human/animal action given to time — personification. It is not about articles, spelling, or passive voice.", "book:Reading · imagery"),
      Gr("Book · Precis writing should:", ["copy every line", "capture core meaning briefly in your own words", "add jokes only", "list every adjective"], "B", "A precis restates the core meaning briefly in fresh words. Copying every line or listing adjectives misses the point of compression.", "book:Mechanics of Precis Writing"),
    ],
    shorts: [
      { prompt: "What does the \"unfathomable sea\" symbolize in the poem?", modelAnswer: "Time as a vast, deep, uncontrollable force surrounding human life.", chapterHint: "Book · Reading · A Q1" },
      { prompt: "How does Shelley personify time in the poem?", modelAnswer: "Time howls, clasps, and acts like a living powerful being through vivid verbs and imagery.", chapterHint: "Book · Reading · A Q6" },
      { prompt: "What is the tone of the poem? How does Shelley use language to create this tone?", modelAnswer: "Dark, reflective, solemn. Words like woe, brackish, treacherous, and howling create sorrow and helplessness.", chapterHint: "Book · Reading · A Q5" },
      { prompt: "What might Shelley be trying to convey about humanity’s relationship with time?", modelAnswer: "Humans cannot control or escape time; mortality is bound to its ebb and flow.", chapterHint: "Book · Reading · A Q9–10" },
    ],
  },
  {
    unit: 8,
    title: "Pollution-Free Pakistan",
    reading: [
      R("What is the main cause of air pollution in cities?", ["tree cutting", "vehicle smoke", "river flooding", "filthy parks"], "B", "City air pollution is mainly linked to vehicle smoke. Flooding and filthy parks are different problems; tree cutting hurts the environment but is not named as the main city air cause here."),
      R("What do trees release that benefits humans?", ["food", "mineral oil", "fresh oxygen", "scent"], "C", "Trees release fresh oxygen that people need to breathe. Food or scent may come from plants, but oxygen is the benefit named."),
      R("What can reduce the use of private cars?", ["plastic recycling", "road repairs", "public transport", "factory closure"], "C", "Good public transport gives people a cleaner choice than private cars. Recycling plastic or repairing roads does not directly cut car use."),
      R("What helps reduce plastic waste at home?", ["cloth bags", "plastic burning", "oil burning", "tin utensils"], "A", "Using cloth bags cuts single-use plastic. Burning plastic or oil makes pollution worse, not better."),
      R("Which energy sources are safer for the environment?", ["coal fire", "wind solar", "petrol diesel", "smoke engines"], "B", "Wind and solar are cleaner renewable sources. Coal, petrol, diesel, and smoke engines increase pollution."),
      R("How can schools raise environmental awareness?", ["seminars", "tree campaigns", "group discussion", "posters"], "B", "The unit emphasizes tree plantation / tree campaigns in schools. Seminars or posters can help, but tree campaigns are the spotlighted action."),
      R("What do communities need for clean surroundings?", ["mutual efforts", "water tanks", "plantation", "awareness"], "A", "Clean surroundings need mutual / collective efforts — people working together. Tanks or plantation alone are not enough without shared action."),
      R("What can media do to support the environment?", ["spread fear", "raise public opinion", "talk shows", "share solutions"], "D", "Media should share solutions and educate the public. Spreading fear alone is not helpful support."),
    ],
    glossary: [
      Gmean("deforestation", "the cutting down or removal of many trees from an area", ["the planting of many new trees across a wide area", "the cleaning of rivers so that water stays fresh", "the recycling of cans to reduce waste in cities"]),
      Gmean("biodiversity", "the variety of different plants, animals, and other living things in a place", ["the presence of only one single species living alone in a place", "an empty stretch of bare land with no living things left at all", "a place filled only with plastic waste and no living life forms"]),
      Gmean("urbanization", "the growth of cities as more people move from villages or rural areas", ["the shrinking of cities as people return to villages", "the spread of desert only, with no towns forming", "the rise of the ocean with no link to city growth"]),
      Gmean("sustainable", "something that can last a long time without harming the environment", ["something that is always temporary and quickly used up", "something that is always toxic and damages the land", "something banned by law and never allowed to continue"]),
      Gspell("deforestation", ["deforrestation", "deforistation", "deforestasion"], "tree removal"),
      Gspell("biodiversity", ["biodivercity", "biodivesity", "biodiversty"], "variety of life"),
      Gspell("urbanization", ["urbanisaton", "urbaniztion", "urbannization"], "city growth"),
      Gspell("renewable", ["renewible", "renewabel", "renevable"], "can be replaced"),
    ],
    grammar: [
      Gr("Book · Argument skills: A claim in an argumentative text is:", ["a random joke", "the main point being argued", "only a title", "a spelling list"], "B", "A claim is the main point the writer is arguing for. Evidence then supports that claim — it is not a joke, a bare title, or a spelling list.", "book:Vocabulary and Grammar · claim/evidence"),
      Gr("Book · Evidence should be:", ["irrelevant", "relevant and sufficient", "secret", "emoji-only"], "B", "Good evidence is relevant to the claim and enough to support it. Irrelevant or secret “proof” does not persuade a careful reader.", "book:Vocabulary and Grammar · claim/evidence"),
      Gr("Book · Correct capitalization/punctuation example matches:", ["i went to london last summer", "I went to London last summer.", "I went to london Last Summer", "i Went To London last summer"], "B", "Sentences start with a capital, place names like London are capitalised, and a full stop ends the thought — I went to London last summer.", "book:Vocabulary and Grammar · spelling/punctuation"),
    ],
    shorts: [
      { prompt: "What are the main causes of pollution in Pakistan, and how do they affect human health and the environment?", modelAnswer: "Vehicle/factory smoke, plastic and chemical waste, and deforestation pollute air, water, and land, causing diseases and ecosystem harm.", chapterHint: "Book · Reading · A Q1" },
      { prompt: "How does greenery help reduce pollution and improve the quality of life in cities?", modelAnswer: "Trees absorb CO₂, release oxygen, trap dust, reduce heat, support biodiversity, and provide parks for rest and exercise.", chapterHint: "Book · Reading · A Q2" },
      { prompt: "What actions can individuals and families take in their daily lives to contribute to a pollution-free environment?", modelAnswer: "Keep surroundings clean, reduce/reuse/recycle, avoid burning garbage, use eco-friendly products, plant trees, save energy.", chapterHint: "Book · Reading · A Q4" },
      { prompt: "What role does the use of renewable energy sources like solar and wind play in reducing pollution?", modelAnswer: "They produce power with far less harmful emissions than coal/petrol/diesel, cutting air pollution and environmental damage.", chapterHint: "Book · Reading · A Q8" },
    ],
  },
  {
    unit: 9,
    title: "The Road Not Taken",
    reading: [
      R("Where does the road diverge?", ["forest", "desert", "mountain", "river"], "A", "The roads diverge in a yellow wood — a forest setting. Desert, mountain, and river are wrong places for this opening."),
      R("What colour is the wood described in the poem?", ["green", "yellow", "red", "brown"], "B", "Frost writes “yellow wood,” so the colour is yellow — not green, red, or brown."),
      R("What emotion does the speaker feel about not travelling both roads?", ["joy", "sorry", "anger", "fear"], "B", "He is sorry he could not travel both. Joy, anger, and fear are not the feeling named for that limit."),
      R("Which road did the speaker eventually take?", ["busier", "clearer", "less-traveled", "longer"], "C", "He takes the one less traveled by. Busier or clearer would fit the other path, not his choice."),
      R("What covers the roads in the morning?", ["mud", "leaves", "snow", "water"], "B", "Both roads that morning are covered in leaves. Mud, snow, and water are not what the poem describes."),
      R("What does the speaker doubt he will do?", ["return", "travel", "dream", "rest"], "A", "He doubts he should ever come back to try the other road — so “return.” Travel/dream/rest are not the doubted action."),
      R("What type of journey does the road represent?", ["physical", "emotional", "virtual", "imaginary"], "B", "The forked road is a symbol for life choices — best read as an emotional/life journey, not a literal GPS trip or virtual path."),
      R("What is the speaker doing when he chooses the road?", ["rushing", "deciding", "running", "meditation"], "B", "He stands and decides between paths. Rushing or running would skip the careful choice the poem shows."),
      R("What does the speaker predict he will do in the future?", ["laugh", "sigh", "shout", "forget"], "B", "Ages hence he will tell the story with a sigh — not with a laugh, shout, or forgetting."),
      R("The two roads symbolize choices in ______.", ["nature", "stories", "life", "history"], "C", "The roads stand for choices in life. Nature is the setting; the deeper symbol is life decisions."),
    ],
    glossary: [
      Gmean("diverged", "split or branched off", ["joined tightly into one single path ahead", "vanished completely with no trace left behind", "froze in place and refused to move or change"]),
      Gmean("trodden", "walked on", ["never touched by any foot or traveler at all", "washed clean by rain until no mark remained", "built anew with stone so no one could walk it"]),
      Gmean("sigh", "a deep breath expressing emotion", ["a loud cheer shouted in sudden celebration", "a quick laugh only, with no deeper feeling shown", "a silent wink that hides what someone really feels"]),
      Gmean("undergrowth", "thick growth of bushes and small trees under larger trees", ["open sky above a field with nothing growing below", "bare rock only, with no plants covering the ground", "ocean waves that wash a beach instead of a forest"]),
      Gspell("diverged", ["diveged", "divergd", "diiverged"], "branched off"),
      Gspell("undergrowth", ["undergrowt", "undergroth", "undergrowthh"], "thick low plants"),
      Gspell("trodden", ["troden", "troddan", "troddin"], "walked on"),
      Gspell("perhaps", ["perhpas", "prehaps", "perhapss"], "maybe"),
    ],
    grammar: [
      Gr("Book · Sentence types: “Because both looked worn, he hesitated.” is a:", ["fragment only", "complex sentence", "interjection", "list"], "B", "Because… is a dependent clause joined to a main clause (he hesitated) — that pattern is a complex sentence, not a fragment or a list.", "book:Vocabulary and Grammar · sentence patterns"),
      Gr("Book · Inference means:", ["ignoring the text", "using clues to draw logical conclusions", "only counting words", "translating to math"], "B", "Inference means using clues in the text to draw a logical conclusion that is not stated word-for-word — reading between the lines.", "book:Making inferences"),
      Gr("Book · Paraphrasing keeps:", ["exact wording", "meaning with new wording", "only rhyme", "no meaning"], "B", "Paraphrasing keeps the same meaning but uses new wording. Copying exact wording is quotation, not paraphrase.", "book:Paraphrasing"),
      Gr("Book · A good precis should:", ["copy Frost’s lines", "restate the core idea briefly in your words", "add spoilers from other books", "list every comma"], "B", "A precis briefly restates the core idea in your own words. Copying every line or listing commas is not a precis.", "book:Precis writing"),
    ],
    shorts: [
      { prompt: "Where does the speaker find himself at the beginning of the poem?", modelAnswer: "In a yellow wood where two roads diverge, facing a choice.", chapterHint: "Book · Reading · A Q1" },
      { prompt: "Why does the speaker feel sorry for he cannot travel both roads?", modelAnswer: "He wishes he could explore both, but as one traveler he must choose only one.", chapterHint: "Book · Reading · A Q2" },
      { prompt: "What does the speaker mean when he says, \"doubted, if he should ever come back\"?", modelAnswer: "Choosing one road usually means he will not return to try the other.", chapterHint: "Book · Reading · A Q4" },
      { prompt: "What emotions does the speaker express when he imagines telling this story \"ages and ages hence\"?", modelAnswer: "Reflection with possible regret/nostalgia — shown by the sigh — as he claims the choice made all the difference.", chapterHint: "Book · Reading · A Q6" },
    ],
  },
  {
    unit: 10,
    title: "The Three Questions",
    reading: [
      R("Who wanted answers to three important questions?", ["farmer", "king", "hermit", "soldier"], "B", "The king seeks answers to three big questions about the right time, people, and action. The farmer, hermit, and soldier are not the ones asking."),
      R("Whom did the king first ask for advice?", ["magicians", "hermit", "learned men", "soldiers"], "C", "He first turns to the learned men of his kingdom. He visits the hermit only after their answers fail him."),
      R("Who did the king finally visit for wisdom?", ["doctor", "hermit", "priest", "farmer"], "B", "After the learned men disagree, he finally visits the wise hermit. Doctor, priest, and farmer are not that final visit."),
      R("What was the hermit doing when the king arrived?", ["reading", "digging", "sleeping", "praying"], "B", "The hermit was digging when the king arrived. Reading, sleeping, or praying are wrong actions for that moment."),
      R("Whom did the king save?", ["enemy", "lawyer", "philosopher", "hermit"], "A", "He helps a wounded man who turns out to be his enemy — so he saves his enemy. Lawyer, philosopher, and hermit are not the wounded man."),
    ],
    glossary: [
      Gmean("necessary", "needed; essential", ["optional fluff that you can skip without any loss", "mere decoration that adds looks but no real use", "background noise that does not matter to the task"]),
      Gmean("attentive", "paying close attention; listening or watching carefully", ["distracted and unable to focus on what is said", "fast asleep and missing every word being spoken", "angry and too upset to listen with any care"]),
      Gmean("repented", "felt sorry for something wrong", ["celebrated doing something wrong without any shame", "forgot the mistake and never thought about it again", "demanded gold as a reward instead of feeling sorry"]),
      Gmean("revived", "became conscious or strong again after fainting or being weak", ["died suddenly and never woke or recovered at all", "fled the place in fear without recovering strength", "hid away weakly and never became conscious again"]),
      Gmean("threshold", "the entrance or doorway to a house or room", ["the highest peak of a roof above the whole house", "a distant mountain far from any door or entrance", "buried treasure hidden under the floor of a room"]),
      Gspell("necessary", ["necesary", "neccesary", "necessery"], "essential"),
      Gspell("attentive", ["atentive", "attentiv", "attantive"], "paying attention"),
      Gspell("threshold", ["threshhold", "treshold", "threshld"], "doorway"),
      Gspell("wounded", ["woundded", "wunded", "woundid"], "injured"),
    ],
    grammar: [
      Gr(
        "Book · Indirect speech: present perfect often becomes:",
        ["future", "past perfect", "no change ever", "imperative only"],
        "B",
        "In reported (indirect) speech, present perfect usually shifts one step back to past perfect — e.g. “I have come” → he said he had come. It does not jump to future, and it is not left unchanged.",
        "book:Vocabulary and Grammar · indirect speech",
      ),
      Gr(
        "Book · “was digging”: digging is a:",
        ["present participle", "noun only", "interjection", "article"],
        "A",
        "In “was digging,” digging is a present participle helping form the past continuous (was + verb-ing). It is not a noun here, not an interjection, and not an article.",
        "book:Vocabulary and Grammar",
      ),
      Gr(
        "Book · A gerund acts like a:",
        ["noun (verb+ing)", "pure adjective always", "comma", "title only"],
        "A",
        "A gerund is a verb+ing form used as a noun — e.g. Swimming is healthy / I enjoy reading. It names an activity. It is not “only a title,” not a comma, and not always an adjective (that job is closer to a participle used to describe).",
        "book:Vocabulary and Grammar · gerund",
      ),
    ],
    shorts: [
      { prompt: "What three questions did the king want to find answers to?", modelAnswer: "The right time for every action, the most necessary people to listen to, and the most important thing to do.", chapterHint: "Book · Reading · A Q1" },
      { prompt: "Why did the king first turn to the learned men in his kingdom?", modelAnswer: "He believed wise scholars could answer his three questions.", chapterHint: "Book · Reading · A Q2" },
      { prompt: "Why was the king dissatisfied with the answers he received from the learned men?", modelAnswer: "Their answers disagreed and did not give clear, useful guidance he could trust.", chapterHint: "Book · Reading · A Q3" },
      { prompt: "Who did the king decide to visit after the learned men could not help him?", modelAnswer: "A wise hermit known for wisdom, living a simple life.", chapterHint: "Book · Reading · A Q4" },
      { prompt: "How did the hermit respond when the king asked him the three questions?", modelAnswer: "He did not answer at once. Through the day’s events — helping dig and saving the wounded man — he showed: the most important time is now, the most necessary person is whoever you are with, and the most important action is to do good.", chapterHint: "Book · Reading · A Q5" },
    ],
  },
];

/** Book oral / writing / edit / extra reading prompts for units 2–10. */
function unitExtras(unit: number): { mcqs: Mcq[]; shorts: Short[] } {
  switch (unit) {
    case 2:
      return {
        mcqs: [],
        shorts: [
          S(
            "Write a short paragraph comparing two perspectives on loving one’s country (Reading · C).",
            "One view stresses pride in land and flag; another stresses daily duty — study, honesty, and service. Both can work together: feeling pride should lead to useful action for Pakistan.",
            "Book · Reading · C",
            "writing",
          ),
          S(
            "Answer briefly: why should we read a variety of texts (poem, speech, news) about the same homeland theme? (Reading · E)",
            "Different genres show different angles — emotion in a poem, facts in news, persuasion in a speech — so we understand patriotism more fully.",
            "Book · Reading · E",
          ),
          S(
            "Use any five word-roots or base words from the unit table in your own sentences (Vocab · B).",
            "Sample: We strive for progress. The beacon of hope guided us. Pride should be honest. Flowers were blooming. The sky was glowing at dusk.",
            "Book · Vocabulary · B",
            "writing",
          ),
          S(
            "Prepare an SDG-linked group presentation outline about Pakistan’s progress (Oral · A). List 5 talking points.",
            "1) Chosen SDG and why it fits Pakistan. 2) One challenge from real life. 3) One success/example. 4) What youth can do. 5) Closing call to unite, work, and learn.",
            "Book · Oral · A",
            "oral",
          ),
          S(
            "Write a short dialogue (6–8 lines) between two students about serving Pakistan (Writing · A).",
            "A: Our flag is a beacon, but pride needs action. B: True — we should study hard and help our street stay clean. A: And stand united, not divided. B: Let’s start a small reading circle this week.",
            "Book · Writing · A",
            "writing",
          ),
          S(
            "Edit and correct: \"pakistan is my beloved homeland we must work hard learn well and stay unite for a better future\"",
            "Pakistan is my beloved homeland. We must work hard, learn well, and stay united for a better future.",
            "Book · Writing · B edit",
            "edit",
          ),
        ],
      };
    case 3:
      return {
        mcqs: [
          Gr(
            "In grammar, a group of words without a finite verb that acts as a unit is a:",
            ["clause always", "phrase", "paragraph", "novel"],
            "B",
            "A phrase is a group of related words that acts as a unit but does not have a full finite verb of its own (e.g. in the morning). A clause has a subject + finite verb; a paragraph or novel is much larger than a phrase.",
            "book:Vocab · phrases",
          ),
        ],
        shorts: [
          S(
            "Identify whether “in the morning” is mainly a noun phrase, verb phrase, or prepositional phrase — and why.",
            "Prepositional phrase: it starts with the preposition “in” and adds time information to a sentence.",
            "Book · Vocabulary · A/B phrases",
            "context",
          ),
          S(
            "Give the denotative meaning of “cool” and one possible connotation in digital chat.",
            "Denotation: moderately cold / fashionable depending on sense. Online connotation often means “impressive” or “okay,” softer than literal temperature.",
            "Book · Vocabulary · C connotations",
            "idioms",
          ),
          S(
            "Plan a partner interview (Oral · A): write 4 questions about how classmates use English online.",
            "1) Which apps do you write English in most? 2) Do you mix Urdu/English? Give an example. 3) Do you use emojis instead of words? 4) Does online English affect your school writing?",
            "Book · Oral · A",
            "oral",
          ),
          S(
            "Write one well-structured paragraph on digital English (hook → topic sentence → support → close).",
            "Online life has reshaped English. Hashtags, emojis, and code-switching make messages fast, but they can weaken formal grammar and pressure speakers of local languages. Students should keep digital flexibility without losing clear academic English.",
            "Book · Writing · A",
            "writing",
          ),
          S(
            "Edit: \"english online is flexible however students must remember school writing need full sentences and correct spelling\"",
            "English online is flexible; however, students must remember school writing needs full sentences and correct spelling.",
            "Book · Writing · mechanics",
            "edit",
          ),
        ],
      };
    case 4:
      return {
        mcqs: [],
        shorts: [
          S(
            "While-reading: What is the Paris Agreement’s temperature goal, in your own words?",
            "It aims to keep global warming below 2°C through climate action by countries.",
            "Book · While-reading",
          ),
          S(
            "In the figures paragraph, explain “deafening silence” OR “ticking time bomb” as used about climate.",
            "“Deafening silence” is an oxymoron for a silence that feels loud/powerful. “Ticking time bomb” is a metaphor for danger that will explode if ignored.",
            "Book · Vocabulary · figures",
            "idioms",
          ),
          S(
            "Oral · A: What does climate change mean to you personally? Write 5 debate points.",
            "1) Heat and floods already affect daily life. 2) Poor communities suffer more. 3) Fossil fuels drive much of the problem. 4) Paris goal needs real action. 5) Individuals can still cut waste and use public transport.",
            "Book · Oral · A",
            "oral",
          ),
          S(
            "Oral · B: Outline a short “Climate Talk” presentation (intro, 3 points, Q&A closer).",
            "Intro: why Earth needs action now. Points: causes (fossil fuels), impacts (seas/glaciers), solutions (Paris + personal steps). Closer: invite one audience question.",
            "Book · Oral · B",
            "oral",
          ),
          S(
            "Writing · A: Write the first paragraph of a story that introduces an environmental problem.",
            "The river behind our school used to shine in the morning; now a grey film floats on it and the smell of smoke hangs in the air. Nobody wants to fish there anymore — and that is where our story begins.",
            "Book · Writing · A",
            "writing",
          ),
          S(
            "Writing · C: Rewrite this bland opening into an engaging start: \"Pollution is bad and we should stop it.\"",
            "By the time the sun rose, the city was already coughing — buses exhaled black clouds, and children covered their faces on the way to school. Pollution was no longer a headline; it was the air itself.",
            "Book · Writing · C",
            "writing",
          ),
          S(
            "Edit: \"paris agreement want countries to keep warming below 2c and protect the earth for tomorrow\"",
            "The Paris Agreement wants countries to keep warming below 2°C and protect the Earth for tomorrow.",
            "Book · Writing · edit",
            "edit",
          ),
        ],
      };
    case 5:
      return {
        mcqs: [],
        shorts: [
          S(
            "While-reading: Why is the Happy Prince weeping?",
            "From the statue he finally sees the city’s suffering — poverty and sadness he never noticed while alive in pleasure at Sans-Souci.",
            "Book · While-reading",
          ),
          S(
            "Vocab · B: Find three elevated/literary words from the story and explain one.",
            "Examples: sapphire, seamstress, companion. Sapphire — a precious blue gem; here it is one of the Prince’s eyes given away to help the poor.",
            "Book · Vocabulary · B",
            "context",
          ),
          S(
            "Oral · A: Write 1–2 rhetorical questions you could use in a speech about kindness.",
            "What good is gold if a child goes hungry tonight? Can a city call itself beautiful while its poorest remain unseen?",
            "Book · Oral · A",
            "oral",
          ),
          S(
            "Oral · B: Give two arguments for why rhetorical questions help a speech about charity.",
            "They make listeners think instead of only receiving facts, and they create emotion that pushes people toward compassion — matching the Prince’s call to give.",
            "Book · Oral · B",
            "oral",
          ),
          S(
            "Writing · sensory: Describe the city at night using at least two senses (sight + sound or smell).",
            "Lanterns flickered on wet streets while a cold wind rattled shutters; somewhere a baby cried and the smell of smoke drifted from tiny rooms without enough coal.",
            "Book · Writing · sensory",
            "writing",
          ),
          S(
            "Edit: \"the swallow stay with the happy prince and give the ruby to a poor seamstress\"",
            "The swallow stayed with the Happy Prince and gave the ruby to a poor seamstress.",
            "Book · Writing · edit",
            "edit",
          ),
        ],
      };
    case 6:
      return {
        mcqs: [],
        shorts: [
          S(
            "Vocab · A: How do conjunctions/transitions like “however” or “as a result” help an essay on drug abuse?",
            "They connect cause and effect clearly — e.g. peer pressure leads to abuse; however, rehab and family support can help recovery.",
            "Book · Vocabulary · A",
            "context",
          ),
          S(
            "Oral · A: Write a short pair-dialogue (6 lines) on preventing drug abuse among students.",
            "A: Some seniors pressure us to try drugs at parties. B: We can say no and leave together. A: What if they laugh? B: Real friends respect health. A: Let’s tell a teacher if it continues. B: Agreed — prevention starts with us.",
            "Book · Oral · A",
            "oral",
          ),
          S(
            "Writing · A: How is the essay on drug abuse organised (problem → causes → effects → solutions)?",
            "It usually defines abuse, explains causes like peer pressure, shows health/behaviour harm, then offers rehab, family, and school solutions.",
            "Book · Writing · organisation",
            "writing",
          ),
          S(
            "Writing · B: Give two facts from the unit that support why rehab matters.",
            "Abuse can damage the brain and behaviour; rehab centres provide treatment and support so recovery is possible with guidance, not shame alone.",
            "Book · Writing · facts",
            "writing",
          ),
          S(
            "Edit: \"drug abuse harm the brain however students can refuse peer pressure and ask for help\"",
            "Drug abuse harms the brain; however, students can refuse peer pressure and ask for help.",
            "Book · Writing · edit",
            "edit",
          ),
        ],
      };
    case 7:
      return {
        mcqs: [],
        shorts: [
          S(
            "Reading · C: State the central idea of Shelley’s Time and name one metaphor.",
            "Time is an uncontrollable, often destructive force. Metaphor: time as an unfathomable / shoreless sea.",
            "Book · Reading · C",
          ),
          S(
            "Reading · E: Write a 2–3 sentence precis of the poem Time.",
            "Shelley presents time as a vast, shoreless sea filled with human grief. It howls and deceives, showing that people cannot master time’s power.",
            "Book · Reading · E precis",
            "writing",
          ),
          S(
            "Oral · A: Discuss — does Shelley’s dark view of time match real life? Give 3 points.",
            "1) Time does take chances and people away. 2) Yet time also heals and creates new chances. 3) Students can respect time by using the present well — Shelley warns, but life is not only despair.",
            "Book · Oral · A",
            "oral",
          ),
          S(
            "Writing · B: Explain the metaphor of time in the poem in your own words.",
            "Calling time a sea makes it feel deep, endless, and dangerous — storms of sorrow (brackish tears) with no safe shore.",
            "Book · Writing · B",
            "writing",
          ),
          S(
            "Writing · C: Create your own metaphor or simile for time (exams / birthday).",
            "Sample: Exams are a stopwatch with teeth — every tick bites into your calm until the bell rings.",
            "Book · Writing · C",
            "writing",
          ),
          S(
            "Edit: \"time is a shoreless flood that howl with the salt of human tears\"",
            "Time is a shoreless flood that howls with the salt of human tears.",
            "Book · Writing · edit",
            "edit",
          ),
        ],
      };
    case 8:
      return {
        mcqs: [],
        shorts: [
          S(
            "Reading · C: What is the essay’s main message, and how does the language push you to act?",
            "Pakistan needs greenery and cleaner habits; strong verbs and clear examples (smoke, trees, solar) make the problem feel urgent and solvable.",
            "Book · Reading · C",
          ),
          S(
            "Reading · D: Name one persuasive technique in the essay and give an example.",
            "Appeal to responsibility / future — urging mutual effort and greenery so the next generation breathes cleaner air.",
            "Book · Reading · D",
          ),
          S(
            "Oral · B: Write 4 lines you would say in a class dialogue on reducing pollution.",
            "We can take the bus twice a week, plant one tree each term, carry cloth bags, and remind shops to cut plastic — small steps become city-wide change if we stay consistent.",
            "Book · Oral · B",
            "oral",
          ),
          S(
            "Writing · A: State a claim about pollution and give one piece of evidence from the unit.",
            "Claim: Vehicle smoke is a major cause of city air pollution. Evidence: the essay links traffic emissions to dirty urban air and calls for public transport and greenery.",
            "Book · Writing · claim/evidence",
            "writing",
          ),
          S(
            "Edit: \"trees give oxygen and reduce pollution so we must plant more greenery around pakistan\"",
            "Trees give oxygen and reduce pollution, so we must plant more greenery around Pakistan.",
            "Book · Vocabulary · rewrite",
            "edit",
          ),
        ],
      };
    case 9:
      return {
        mcqs: [],
        shorts: [
          S(
            "Reading · C: Explain with reference to context: why is the speaker “sorry” he cannot travel both roads?",
            "In the yellow wood he faces a real choice; choosing one path means losing the other forever, so he feels natural regret.",
            "Book · Reading · C ERC",
          ),
          S(
            "Reading · E: What can we infer about the two roads that morning?",
            "Both were covered similarly with leaves; the “less traveled” difference may be small — the poem is about choice and later storytelling as much as about a clearly better road.",
            "Book · Reading · E inference",
          ),
          S(
            "Oral · A: Write 3 questions you would ask a partner about a life choice they made.",
            "1) What two options did you face? 2) What helped you decide? 3) Looking back, do you tell that story with pride, regret, or a sigh — and why?",
            "Book · Oral · A",
            "oral",
          ),
          S(
            "Writing · B: Write a short precis of The Road Not Taken (3–4 sentences).",
            "A traveller faces two roads in a yellow wood and chooses one, knowing he cannot take both. He imagines telling the story later with a sigh. The poem turns a walk into a symbol of life’s irreversible choices.",
            "Book · Writing · precis",
            "writing",
          ),
          S(
            "Writing · C: Paraphrase: “Two roads diverged in a yellow wood.”",
            "In an autumn forest, the path split into two different ways.",
            "Book · Writing · paraphrase",
            "writing",
          ),
          S(
            "Writing · E: Summarize the poem’s message in 1–2 sentences.",
            "Choices shape our lives, and we often look back and give meaning to the road we took — sometimes with a sigh.",
            "Book · Writing · E",
            "writing",
          ),
          S(
            "Edit: \"two roads diverge in a yellow wood and i take the one less traveled by\"",
            "Two roads diverged in a yellow wood, and I took the one less traveled by.",
            "Book · Writing · edit",
            "edit",
          ),
        ],
      };
    case 10:
      return {
        mcqs: [
          Gr(
            "Indirect speech: “I have found the answer,” he said. → He said that he ___ the answer.",
            ["has found", "had found", "will find", "finds"],
            "B",
            "In reported speech, present perfect usually moves one step back to past perfect: “I have found” → he said that he had found. Keeping has found (present) or switching to will find / finds breaks the tense-shift rule.",
            "book:Indirect speech",
          ),
        ],
        shorts: [
          S(
            "While-reading: Why does the hermit keep digging instead of answering at once?",
            "He teaches through action and events of the day rather than a quick lecture — the answers appear when the king helps and then saves the wounded man.",
            "Book · While-reading",
          ),
          S(
            "Reading · C: How is a short story different from a diary entry? (genre awareness)",
            "A short story is crafted narrative with characters and events for readers; a diary is personal, dated, and usually private reflection.",
            "Book · Reading · C",
          ),
          S(
            "Oral · Philosopher’s Circle: Pick one guiding question and state your opinion in 4–5 lines (When / Who / What).",
            "Sample on “When”: The most important time is now because only the present can be used to help the person in front of you — yesterday is gone and tomorrow is not guaranteed.",
            "Book · Oral · A/B",
            "oral",
          ),
          S(
            "Writing · A: Write a short summary of The Three Questions.",
            "A king seeks the right time, the right people, and the most important action. Learned men disagree, so he visits a hermit. By helping dig and saving his enemy, he learns: the important time is now, the important person is whoever is with you, and the important deed is to do good.",
            "Book · Writing · summary",
            "writing",
          ),
          S(
            "Convert to indirect speech: The king said, “I want answers to three questions.”",
            "The king said that he wanted answers to three questions.",
            "Book · Vocabulary · indirect speech",
            "edit",
          ),
          S(
            "Edit: \"the hermit were digging when the king arrive to ask his three question\"",
            "The hermit was digging when the king arrived to ask his three questions.",
            "Book · Writing · edit",
            "edit",
          ),
        ],
      };
    default:
      return { mcqs: [], shorts: [] };
  }
}

async function main() {
  const book = await prisma.book.findUnique({
    where: { slug: BOOK_SLUG },
    select: {
      id: true,
      units: { select: { id: true, number: true } },
    },
  });
  if (!book) throw new Error(`Book ${BOOK_SLUG} not found`);
  const unitByNumber = new Map(book.units.map((u) => [u.number, u]));

  for (const bankSeed of BANKS) {
    const unit = unitByNumber.get(bankSeed.unit);
    if (!unit) throw new Error(`Unit ${bankSeed.unit} missing`);

    const slug = `unit${bankSeed.unit}-practice`;
    const bank = await prisma.questionBank.upsert({
      where: { bookId_slug: { bookId: book.id, slug } },
      create: {
        bookId: book.id,
        slug,
        title: `Unit ${bankSeed.unit} · ${bankSeed.title} · book exercises`,
      },
      update: {
        title: `Unit ${bankSeed.unit} · ${bankSeed.title} · book exercises`,
      },
    });

    await prisma.question.deleteMany({ where: { bankId: bank.id } });
    await prisma.question.deleteMany({
      where: { unitId: unit.id, bankId: { not: bank.id } },
    });

    const rows: Prisma.QuestionCreateManyInput[] = [];
    let sort = 1;

    const pushMcq = (item: Mcq) => {
      rows.push({
        bankId: bank.id,
        unitId: unit.id,
        type: "mcq",
        subtype: item.subtype,
        prompt: item.prompt,
        marks: 1,
        payload: {
          options: item.options.map((text, i) => ({ id: IDS[i], text })),
        },
        answerKey: {
          correctId: item.correctId,
          explanation: item.explanation,
        },
        grading: "EXACT",
        practiceEnabled: true,
        sortOrder: sort++,
        meta: { source: item.source, unit: bankSeed.unit, bookExercise: true },
      });
    };

    const pushShort = (s: Short) => {
      rows.push({
        bankId: bank.id,
        unitId: unit.id,
        type: "short_answer",
        subtype: s.subtype ?? "reading",
        prompt: s.prompt,
        marks: 2,
        payload: { chapterHint: s.chapterHint },
        answerKey: { modelAnswer: s.modelAnswer },
        grading: "AI",
        practiceEnabled: true,
        sortOrder: sort++,
        meta: {
          source: s.chapterHint,
          unit: bankSeed.unit,
          bookExercise: true,
        },
      });
    };

    for (const item of bankSeed.reading) pushMcq(item);
    for (const item of bankSeed.glossary) pushMcq(item);
    for (const item of bankSeed.grammar) pushMcq(item);
    for (const s of bankSeed.shorts) pushShort(s);

    const extras = unitExtras(bankSeed.unit);
    for (const item of extras.mcqs) pushMcq(item);
    for (const s of extras.shorts) {
      // Drop oral prep + context-clue banks from the live path
      if (s.subtype === "oral" || s.subtype === "context") continue;
      pushShort(s);
    }

    await prisma.question.createMany({ data: rows });
    console.log(
      `Unit ${bankSeed.unit}: ${rows.length} items (extras +${extras.mcqs.length} mcq / +${extras.shorts.length} short)`,
    );
  }

  console.log("DONE — book exercise banks seeded");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
