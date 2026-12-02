/** Chapter-specific Learn content for every unit × exercise type. */

export type Beat = { label: string; detail: string };

export type UnitLessonPack = {
  unit: number;
  focus: string;
  reading: {
    title: string;
    blurb: string;
    storyLead: string;
    beats: Beat[];
    traps: string[];
    doTip: string;
  };
  grammar: {
    title: string;
    blurb: string;
    focusLead: string;
    rules: { name: string; example: string }[];
  };
  short: {
    title: string;
    blurb: string;
    mustUse: string[];
    weak: string;
    strong: string;
  };
  edit: {
    title: string;
    blurb: string;
    before: string;
    after: string;
    tip: string;
  };
  writing: {
    title: string;
    blurb: string;
    topic: string;
    outline: string[];
  };
  idioms?: {
    title: string;
    blurb: string;
    rows: { pic: string; mean: string }[];
  };
  glossary: {
    title: string;
    blurb: string;
  };
};

export const unitLessonPacks: Record<number, UnitLessonPack> = {
  1: {
    unit: 1,
    focus: "Social reforms · justice & dignity",
    reading: {
      title: "Social Reforms — justice for the weak",
      blurb:
        "Lock the essay map: unfair past → teaching of justice → reforms for women, orphans, and slaves.",
      storyLead:
        "The chapter contrasts a patriarchal past with Prophetic reforms that protect the weak.",
      beats: [
        {
          label: "Patriarchal past",
          detail: "Women, orphans, and slaves had little protection.",
        },
        {
          label: "Women’s rights",
          detail: "Inherit, consent to marriage, fair divorce, education.",
        },
        {
          label: "Orphans & emancipation",
          detail: "Accountable guardians; dignity and freedom for the enslaved.",
        },
        {
          label: "Faith + justice",
          detail: "Belief is tied to compassion and equality in practice.",
        },
      ],
      traps: [
        "Saying reforms changed nothing",
        "Mixing up women’s rights with slavery",
        "Outside facts not in the essay",
      ],
      doTip: "Name who gained what right — women, orphans, or enslaved people.",
    },
    grammar: {
      title: "Figures & –ough from Unit 1",
      blurb: "Name the device from clue words; match each –ough to its sound.",
      focusLead:
        "Book language here is figures of speech and the –ough sound set.",
      rules: [
        { name: "Simile", example: "Uses like / as — “shines like…”" },
        { name: "Metaphor", example: "Says one thing is another — no like/as." },
        { name: "Oxymoron", example: "Opposite pair — “deafening silence”." },
        {
          name: "–ough set",
          example: "though / cough / rough / enough / thought / through",
        },
      ],
    },
    short: {
      title: "Short answers on reforms",
      blurb: "2–3 sentences: who was helped, how, and why it matters.",
      mustUse: [
        "Name a group: women, orphans, or enslaved people",
        "State a concrete right or change",
        "Link it to justice / dignity",
      ],
      weak: "“Yes, reforms happened.”",
      strong:
        "Women gained the right to inherit and consent to marriage, which protected them in a society that had left them powerless.",
    },
    edit: {
      title: "Edit a reforms paragraph",
      blurb: "Fix capitals, verbs, and spelling so the justice idea stays clear.",
      before:
        "in the past women orphans and slaves was not protected. islam teach justice and give rights",
      after:
        "In the past, women, orphans, and slaves were not protected. Islam taught justice and gave rights.",
      tip: "Plural subjects need plural verbs — women were, not women was.",
    },
    writing: {
      title: "Write on justice in Unit 1",
      blurb: "One clear paragraph: past harm → reform → why it still matters.",
      topic: "How did social reforms protect the weak in this chapter?",
      outline: [
        "Open with the unfair past in one line",
        "Give two concrete reforms (who + what)",
        "Close with dignity / justice today",
      ],
    },
    glossary: {
      title: "Own the reform words",
      blurb: "patriarchal · emancipation · oppressed · accountable — flip, then practise.",
    },
  },
  2: {
    unit: 2,
    focus: "My Beloved Pakistan · patriotism poem",
    reading: {
      title: "My Beloved Pakistan — lock the images",
      blurb: "Flag as beacon · land beauty · youth call. Prove each MCQ from a line.",
      storyLead:
        "The poem stacks pride: glowing flag, varied landscape, then a duty for the young.",
      beats: [
        {
          label: "Beacon flag",
          detail: "The flag shines like a signal in the night.",
        },
        {
          label: "Land portrait",
          detail: "Deserts, rivers, mountains, snowy northern peaks.",
        },
        {
          label: "Youth call",
          detail: "Work, learn, and stand united for the country.",
        },
        {
          label: "Tone",
          detail: "Pride, devotion, and love for Pakistan.",
        },
      ],
      traps: [
        "Picking a land detail when the stem asks tone",
        "Ignoring “like a beacon” (simile)",
        "Forgetting the youth duty lines",
      ],
      doTip: "Underline the image words in the stem before you open options.",
    },
    grammar: {
      title: "Poem language tools",
      blurb: "Simile in the flag line; keep comparisons sharp.",
      focusLead: "“Shines like a beacon” is the book’s clear simile cue.",
      rules: [
        {
          name: "Simile",
          example: "like a beacon — comparison with like",
        },
        {
          name: "Not metaphor here",
          example: "If like/as is present, don’t call it metaphor only",
        },
        {
          name: "Tone words",
          example: "pride · devotion · beloved — mood of the speaker",
        },
      ],
    },
    short: {
      title: "Short answers on the poem",
      blurb: "Quote an image, then say what feeling it creates.",
      mustUse: [
        "Mention flag / land / youth (as asked)",
        "Use one poem image in your own words",
        "Name the feeling (pride, love, duty)",
      ],
      weak: "“The poet loves Pakistan.”",
      strong:
        "The poet shows love by calling the flag a shining beacon and urging youth to work, learn, and stay united.",
    },
    edit: {
      title: "Edit a patriotism line",
      blurb: "Keep the pride clear — fix grammar so the flag image lands.",
      before:
        "the flag shine like a beacon in night. young peoples must works and learn",
      after:
        "The flag shines like a beacon in the night. Young people must work and learn.",
      tip: "Subject–verb: flag shines; people work.",
    },
    writing: {
      title: "Write a short patriotism paragraph",
      blurb: "Hook with the flag, develop land or youth, close with unity.",
      topic: "How does the poem show love for Pakistan?",
      outline: [
        "Open with the beacon / flag image",
        "Add land or youth duty with one detail",
        "Close on pride and unity",
      ],
    },
    glossary: {
      title: "Poem vocabulary",
      blurb: "beacon · soar · strive · pride · blooming — flip traps, then quiz.",
    },
  },
  3: {
    unit: 3,
    focus: "Digital globalisation · English online",
    reading: {
      title: "English in the digital world",
      blurb: "Code-switching · neologisms · lingua franca · local-language risk.",
      storyLead:
        "Online life remakes English — and can push other languages aside.",
      beats: [
        {
          label: "Lingua franca",
          detail: "English as a shared bridge across natives online.",
        },
        {
          label: "Code-switching",
          detail: "Mixing English with another language (Taglish, Singlish…).",
        },
        {
          label: "Neologisms",
          detail: "hashtag, selfie, meme — words born online.",
        },
        {
          label: "Local risk",
          detail: "Heavy English use can weaken local languages.",
        },
      ],
      traps: [
        "Confusing code-switching with pure spelling errors",
        "Treating meme/selfie as old print-only words",
        "Missing the warning about local languages",
      ],
      doTip: "Match the stem word (code-switching / neologism / lingua franca) to its definition first.",
    },
    grammar: {
      title: "Digital-English grammar bites",
      blurb: "Adverbs like often; hybrid labels like Taglish.",
      focusLead: "Book language checks how online English is described.",
      rules: [
        {
          name: "often",
          example: "Adverb of frequency — how regularly something happens",
        },
        {
          name: "Hybrid dialects",
          example: "Taglish / Singlish name mixed varieties",
        },
        {
          name: "Short online forms",
          example: "Speed can drop grammar — still name the idea correctly",
        },
      ],
    },
    short: {
      title: "Short answers on digital English",
      blurb: "Define the term, then give one online example.",
      mustUse: [
        "Define code-switching or neologism clearly",
        "Give one real online example",
        "Mention benefit or risk if the prompt asks",
      ],
      weak: "“People use English on phones.”",
      strong:
        "Code-switching means mixing English with another language online — for example Taglish in chats — which can help communication but may pressure local languages.",
    },
    edit: {
      title: "Edit a digital-English note",
      blurb: "Keep tech terms clear; fix tense and punctuation.",
      before:
        "english become lingua franca online people make selfie and meme everyday",
      after:
        "English has become a lingua franca online. People make selfies and memes every day.",
      tip: "Articles and plurals: a lingua franca; selfies and memes.",
    },
    writing: {
      title: "Write on language online",
      blurb: "One idea: how digital life changes English — with a concrete example.",
      topic: "How is digital globalisation changing English?",
      outline: [
        "Define the change (new words / mixing / speed)",
        "Give one concrete online example",
        "Close with a benefit or a risk to local languages",
      ],
    },
    idioms: {
      title: "Idioms ≠ word-for-word",
      blurb: "Picture first — then the meaning quizzes want.",
      rows: [
        { pic: "in over my head", mean: "the task feels too difficult" },
        { pic: "break the ice", mean: "start a friendly talk · ease tension" },
        { pic: "piece of cake", mean: "very easy to do" },
        { pic: "once in a blue moon", mean: "very rarely" },
      ],
    },
    glossary: {
      title: "Digital chapter words",
      blurb: "evolve · omit · profound · hybrid · flexibility — flip, then practise.",
    },
  },
  4: {
    unit: 4,
    focus: "Climate action · Earth now",
    reading: {
      title: "The Earth: Act Now for Tomorrow",
      blurb: "Cause → warming → effects · Paris below 2°C · your actions.",
      storyLead:
        "Fossil fuels trap heat; effects follow; action is what we do about it.",
      beats: [
        {
          label: "Cause",
          detail: "Burning fossil fuels and human activity drive warming.",
        },
        {
          label: "Paris goal",
          detail: "Keep global warming below 2°C.",
        },
        {
          label: "Effects",
          detail: "Melting glaciers, rising seas, harder adaptation for the poor.",
        },
        {
          label: "Action",
          detail: "Cut emissions; choose public transport and daily habits.",
        },
      ],
      traps: [
        "Picking an action when the stem asks for a cause",
        "Swapping Paris 2°C with a random number",
        "Treating trees/buses as the main cause",
      ],
      doTip: "Label the stem: cause, effect, goal, or action — then kill the other three.",
    },
    grammar: {
      title: "Climate language devices",
      blurb: "Euphemism vs oxymoron from the unit language page.",
      focusLead: "Name the device; don’t confuse soft wording with opposite pairs.",
      rules: [
        {
          name: "Oxymoron",
          example: "deafening silence — opposite ideas side by side",
        },
        {
          name: "Euphemism",
          example: "Softer wording for a harsh idea",
        },
        {
          name: "Cause vs action verbs",
          example: "burn / emit vs plant / reduce / switch",
        },
      ],
    },
    short: {
      title: "Short answers on climate action",
      blurb: "Define the ask, then give a personal or policy step.",
      mustUse: [
        "Define climate action if asked",
        "Name cause or Paris goal accurately",
        "Add one concrete personal step",
      ],
      weak: "“We should save the Earth.”",
      strong:
        "Climate action means cutting greenhouse gases; I can take public transport more often to lower my own emissions.",
    },
    edit: {
      title: "Edit a climate paragraph",
      blurb: "Keep cause and action distinct while you fix grammar.",
      before:
        "burning fossil fuel cause warming. people should takes bus and plant tree",
      after:
        "Burning fossil fuels causes warming. People should take the bus and plant trees.",
      tip: "Singular verb with singular subject: burning … causes.",
    },
    writing: {
      title: "Write a climate-action paragraph",
      blurb: "Cause → effect → one clear action. Stay under 2°C thinking.",
      topic: "Why must we act on climate now?",
      outline: [
        "State the main cause in one sentence",
        "Name one effect from the essay",
        "Close with a doable action",
      ],
    },
    idioms: {
      title: "Idioms for Unit 4 practice",
      blurb: "Meaning ≠ literal words — same skill as elsewhere in the book.",
      rows: [
        { pic: "in over my head", mean: "facing something too hard" },
        { pic: "break the ice", mean: "ease tension · start talk" },
        { pic: "piece of cake", mean: "very easy" },
        { pic: "hit the books", mean: "study hard" },
      ],
    },
    glossary: {
      title: "Climate vocabulary",
      blurb: "crucial · sustainable · renewable · emission — flip traps first.",
    },
  },
  5: {
    unit: 5,
    focus: "The Happy Prince · Wilde",
    reading: {
      title: "The Happy Prince — gold given away",
      blurb: "Sans-Souci → statue · Swallow · jewels for the poor · lead heart.",
      storyLead:
        "A golden statue and a swallow empty beauty for compassion.",
      beats: [
        {
          label: "Sans-Souci → statue",
          detail: "Pleasure in life; then a city statue that sees suffering.",
        },
        {
          label: "Swallow’s choice",
          detail: "Delays Egypt to carry the Prince’s gifts.",
        },
        {
          label: "Ruby & sapphires",
          detail: "Jewels and gold leaf go to people in need.",
        },
        {
          label: "Lead heart",
          detail: "Wouldn’t melt — true worth lasts beyond gold.",
        },
      ],
      traps: [
        "Mixing up who gets which jewel",
        "Saying the Swallow never cared about Egypt",
        "Missing the moral: kindness > gold",
      ],
      doTip: "Track giver → gift → receiver before you pick an option.",
    },
    grammar: {
      title: "Parts of speech from the story",
      blurb: "gently · Happy · On · Ah! — label the job in the sentence.",
      focusLead: "Book grammar pulls tiny words from Wilde’s text.",
      rules: [
        { name: "gently", example: "Adverb — how an action is done" },
        { name: "Happy", example: "Adjective — describes the Prince" },
        { name: "On", example: "Preposition — shows position/relation" },
        { name: "Ah!", example: "Interjection — sudden feeling" },
      ],
    },
    short: {
      title: "Short answers on The Happy Prince",
      blurb: "Say who acts, what they give, and what it proves.",
      mustUse: [
        "Name Prince or Swallow correctly",
        "Mention a gift (ruby / sapphire / gold)",
        "State the moral: compassion over wealth",
      ],
      weak: "“The prince was kind.”",
      strong:
        "The Happy Prince gives his ruby and sapphires to the poor through the Swallow, showing that true worth is kindness, not gold.",
    },
    edit: {
      title: "Edit a Happy Prince summary",
      blurb: "Keep names and gifts accurate while you fix form.",
      before:
        "the swallow fly to egypt later. the prince give ruby to a poor women",
      after:
        "The Swallow flies to Egypt later. The Prince gives a ruby to a poor woman.",
      tip: "Present story tense is fine if consistent: flies / gives.",
    },
    writing: {
      title: "Write on true worth",
      blurb: "One paragraph: beauty emptied for love.",
      topic: "What does The Happy Prince teach about true worth?",
      outline: [
        "Open with the statue’s choice to help",
        "Give one concrete gift and who receives it",
        "Close with lead heart / kindness vs gold",
      ],
    },
    glossary: {
      title: "Story vocabulary",
      blurb: "Flip the unit’s story words — traps sit on the back of each card.",
    },
  },
  6: {
    unit: 6,
    focus: "Drug abuse · prevent & recover",
    reading: {
      title: "Drug abuse — break the chain",
      blurb: "What abuse means · peer pressure · harm · rehab · family/school.",
      storyLead:
        "Name the problem, the cause, the damage, then the help path.",
      beats: [
        {
          label: "What abuse means",
          detail: "Harmful use of drugs — not “just trying once” as safe.",
        },
        {
          label: "Peer pressure",
          detail: "A major cause among youth.",
        },
        {
          label: "Harm",
          detail: "Can damage the brain and change behaviour.",
        },
        {
          label: "Help path",
          detail: "Rehab, family talk, school awareness, healthy activities.",
        },
      ],
      traps: [
        "Treating peer pressure as the only effect",
        "Confusing rehab with “ignoring the problem”",
        "Vague answers with no cause/effect link",
      ],
      doTip: "If the stem says cause, pick peer pressure — not rehab.",
    },
    grammar: {
      title: "Conjunctions that show reason & result",
      blurb: "because · however · as a result — glue ideas logically.",
      focusLead: "Unit language trains linking words for cause and contrast.",
      rules: [
        {
          name: "because",
          example: "Shows reason — peer pressure because friends insist",
        },
        {
          name: "however",
          example: "Shows contrast — harmful; however, help exists",
        },
        {
          name: "as a result",
          example: "Shows outcome — abuse; as a result, health suffers",
        },
      ],
    },
    short: {
      title: "Short answers on prevention",
      blurb: "Cause + effect + who helps (family / school / rehab).",
      mustUse: [
        "Define abuse or name peer pressure if asked",
        "State one health/behaviour effect",
        "Name a prevention or recovery step",
      ],
      weak: "“Drugs are bad.”",
      strong:
        "Drug abuse means harmful use of drugs; peer pressure often starts it, and rehab plus honest family talk can help recovery.",
    },
    edit: {
      title: "Edit an awareness paragraph",
      blurb: "Keep the warning clear — fix verbs and connectors.",
      before:
        "peer pressure make youth try drugs. as a result they damages there brain",
      after:
        "Peer pressure makes youth try drugs. As a result, they damage their brain.",
      tip: "their (possession) ≠ there (place).",
    },
    writing: {
      title: "Write a prevention paragraph",
      blurb: "Problem → cause → help. Stay factual and kind.",
      topic: "How can family and school help prevent drug abuse?",
      outline: [
        "Define the risk in one line",
        "Explain peer pressure briefly",
        "Close with talk, awareness, or healthy activities",
      ],
    },
    glossary: {
      title: "Unit 6 key words",
      blurb: "Flip the abuse / recovery vocabulary before the MCQ bank.",
    },
  },
  7: {
    unit: 7,
    focus: "Time · Shelley’s sea",
    reading: {
      title: "Time — unfathomable sea of years",
      blurb: "Sea metaphor · shoreless / howling · brackish tears · human tone.",
      storyLead:
        "Shelley paints Time as a relentless sea; grief salts its waters.",
      beats: [
        {
          label: "Sea metaphor",
          detail: "Time as an unfathomable sea of years.",
        },
        {
          label: "Shoreless / howling",
          detail: "No boundary — a relentless, noisy force.",
        },
        {
          label: "Brackish tears",
          detail: "Human grief salts the waters of Time.",
        },
        {
          label: "Tone",
          detail: "Awe and struggle as people face Time.",
        },
      ],
      traps: [
        "Calling the sea image a plain fact, not a metaphor",
        "Mixing simile (“like”) with metaphor when the poem drops like",
        "Ignoring brackish = salted by tears",
      ],
      doTip: "Match each stem word (shoreless, brackish, howling) to its image job.",
    },
    grammar: {
      title: "Metaphor, simile & precis",
      blurb: "Name the device; precis = same ideas, fewer words, your voice.",
      focusLead: "Book skills: figurative language + compressing meaning.",
      rules: [
        {
          name: "Metaphor",
          example: "Time is a sea — direct comparison, no like/as",
        },
        {
          name: "Simile",
          example: "Time is like a river — uses like/as",
        },
        {
          name: "Precis",
          example: "Keep key ideas; cut examples; stay in your words",
        },
      ],
    },
    short: {
      title: "Short answers on Time",
      blurb: "Name the symbol, then the human feeling.",
      mustUse: [
        "State the sea / Time symbol clearly",
        "Use one poem word (shoreless / brackish / howling)",
        "Comment on tone or humanity vs Time",
      ],
      weak: "“Time is powerful.”",
      strong:
        "Shelley presents Time as a shoreless, howling sea, and brackish tears show how human grief mixes into that force.",
    },
    edit: {
      title: "Edit a precis draft",
      blurb: "Compress without losing the sea image.",
      before:
        "time is like totally a huge sea that has no shore and it howls and people cry",
      after:
        "Time is an unfathomable, shoreless sea that howls; human tears make it brackish.",
      tip: "Precis drops fillers like totally / huge / and it… — keep image words.",
    },
    writing: {
      title: "Write on Shelley’s Time",
      blurb: "One tight paragraph: metaphor → feeling → human place in it.",
      topic: "How does Shelley present Time in the poem?",
      outline: [
        "Open with the sea metaphor",
        "Add shoreless / howling or brackish tears",
        "Close on tone (awe, struggle, grief)",
      ],
    },
    glossary: {
      title: "Poem vocabulary",
      blurb: "unfathomable · shoreless · brackish · howling — flip before practice.",
    },
  },
  8: {
    unit: 8,
    focus: "Pollution-free Pakistan",
    reading: {
      title: "Pollution-free Pakistan — greenery vs smoke",
      blurb: "Vehicle smoke · trees & oxygen · transit/energy · daily actions.",
      storyLead:
        "The essay pairs causes with green solutions Pakistan can take.",
      beats: [
        {
          label: "Air & smoke",
          detail: "Vehicle smoke dirties city air.",
        },
        {
          label: "Trees & oxygen",
          detail: "Greenery cuts pollution and gives oxygen.",
        },
        {
          label: "Transport & energy",
          detail: "Public transit, wind, and solar help.",
        },
        {
          label: "Daily actions",
          detail: "Cloth bags and shared effort matter.",
        },
      ],
      traps: [
        "Picking a solution when the stem asks for a cause",
        "Ignoring media/awareness lines if the book includes them",
        "Vague “be green” with no concrete step",
      ],
      doTip: "Cause stems want smoke/pollution sources; solution stems want trees/transit/solar.",
    },
    grammar: {
      title: "Claim + evidence",
      blurb: "A point only holds if proof sits beside it.",
      focusLead: "Unit language: claim, evidence, and clean capitalization.",
      rules: [
        {
          name: "Claim",
          example: "Trees reduce city pollution.",
        },
        {
          name: "Evidence",
          example: "They absorb gases and give oxygen — relevant proof",
        },
        {
          name: "Capitals",
          example: "Start sentences and proper names correctly",
        },
      ],
    },
    short: {
      title: "Short answers on pollution",
      blurb: "Name a cause, an effect, and one doable fix.",
      mustUse: [
        "Mention smoke / vehicles or another cause",
        "Link to air, health, or environment",
        "Give one action (trees, bags, transit, solar)",
      ],
      weak: "“Pakistan should be clean.”",
      strong:
        "Vehicle smoke pollutes city air, so planting trees and using public transport can move Pakistan toward cleaner air.",
    },
    edit: {
      title: "Edit a green-Pakistan draft",
      blurb: "Keep claim + proof while you fix form.",
      before:
        "cars smoke make air bad. we must planted trees and use cloth bag",
      after:
        "Car smoke makes the air bad. We must plant trees and use cloth bags.",
      tip: "After must use base verb: must plant, not must planted.",
    },
    writing: {
      title: "Write a pollution-solution paragraph",
      blurb: "Claim → evidence → call to action.",
      topic: "How can Pakistan become pollution-free?",
      outline: [
        "Open with the main pollution cause",
        "Give greenery or energy evidence",
        "Close with one daily action readers can take",
      ],
    },
    glossary: {
      title: "Essay vocabulary",
      blurb: "Flip pollution / environment words — then sit the MCQs.",
    },
  },
  9: {
    unit: 9,
    focus: "The Road Not Taken · Frost",
    reading: {
      title: "Two roads in a yellow wood",
      blurb: "Diverge · less traveled · sigh ages hence · life choices.",
      storyLead:
        "Frost’s fork is about decisions that shape a life — not just hiking.",
      beats: [
        {
          label: "Yellow wood",
          detail: "Setting where two roads diverge.",
        },
        {
          label: "Less traveled",
          detail: "The road he chooses — or claims to.",
        },
        {
          label: "Sigh ages hence",
          detail: "Mixed feeling looking back later.",
        },
        {
          label: "Life choices",
          detail: "Roads stand for decisions that shape us.",
        },
      ],
      traps: [
        "Taking every line as pure happy pride",
        "Missing that he doubts he can come back",
        "Ignoring the future sigh",
      ],
      doTip: "Ask: setting, choice, or later feeling — then match the stem.",
    },
    grammar: {
      title: "Inference, paraphrase & precis",
      blurb: "Read between lines; say it shorter in your words.",
      focusLead: "Unit skills: complex sentences, inference, paraphrase, precis.",
      rules: [
        {
          name: "Inference",
          example: "What the sigh suggests — not only what is stated",
        },
        {
          name: "Paraphrase",
          example: "Same meaning, new wording",
        },
        {
          name: "Precis",
          example: "Compress; keep the choice + later reflection",
        },
      ],
    },
    short: {
      title: "Short answers on Frost’s roads",
      blurb: "Setting + choice + looking back.",
      mustUse: [
        "Mention yellow wood or two roads",
        "State which road / that a choice was made",
        "Note the future sigh or life-choice meaning",
      ],
      weak: "“He took a road.”",
      strong:
        "In a yellow wood the speaker chooses the less traveled road, and ages hence he will recall it with a sigh because choices shape a life.",
    },
    edit: {
      title: "Edit a Road Not Taken precis",
      blurb: "Keep diverge / choice / sigh — cut fluff.",
      before:
        "there was two road in wood and he take one and later he be sad or happy",
      after:
        "Two roads diverged in a wood; he took one, and ages hence he recalls it with a sigh.",
      tip: "There were two roads — plural agreement.",
    },
    writing: {
      title: "Write on choices",
      blurb: "One paragraph: fork → decision → later meaning.",
      topic: "What do the two roads stand for in the poem?",
      outline: [
        "Open with the yellow wood fork",
        "Explain the choice (less traveled)",
        "Close with the sigh / life decisions",
      ],
    },
    glossary: {
      title: "Poem vocabulary",
      blurb: "diverge · undergrowth · trodden · hence — flip, then practise.",
    },
  },
  10: {
    unit: 10,
    focus: "The Three Questions · Tolstoy",
    reading: {
      title: "Three questions · one now",
      blurb: "King’s search · hermit digging · wounded enemy · answers: now · who is with you · do good.",
      storyLead:
        "Events teach what advisors could not: the right time, person, and deed.",
      beats: [
        {
          label: "Three questions",
          detail: "When to act, whom to listen to, what is the right deed.",
        },
        {
          label: "Hermit",
          detail: "Digging when the king arrives — help in the present.",
        },
        {
          label: "Enemy healed",
          detail: "The wounded man the king saves becomes peaceful.",
        },
        {
          label: "Answers",
          detail: "Now · the person with you · do good.",
        },
      ],
      traps: [
        "Listing advisors’ guesses as the final answers",
        "Missing that digging/helping is the lesson",
        "Forgetting the enemy’s change of heart",
      ],
      doTip: "Final answers come from events with the hermit — not the court.",
    },
    grammar: {
      title: "Reported speech & verbals",
      blurb: "Tense shift when reporting; gerund vs participle.",
      focusLead: "Book language: how speech and -ing forms work.",
      rules: [
        {
          name: "Reported speech",
          example: "He said he needed answers — tense often shifts back",
        },
        {
          name: "Gerund",
          example: "Digging was hard — -ing as a noun idea",
        },
        {
          name: "Participle",
          example: "The digging hermit — -ing as a describer",
        },
      ],
    },
    short: {
      title: "Short answers on the three questions",
      blurb: "State the three answers, then how the hermit teaches them.",
      mustUse: [
        "When = now",
        "Who = the person with you",
        "What = do good — plus one story event",
      ],
      weak: "“The hermit was wise.”",
      strong:
        "The right time is now, the right person is whoever is with you, and the right deed is to do good — the king learns this by helping the hermit and the wounded enemy.",
    },
    edit: {
      title: "Edit a Three Questions summary",
      blurb: "Keep the three answers accurate while fixing form.",
      before:
        "the king ask when who and what. hermit were digging and king help a enemy",
      after:
        "The king asks when, who, and what. The hermit was digging, and the king helps an enemy.",
      tip: "an enemy (vowel sound); was digging for past description.",
    },
    writing: {
      title: "Write on Tolstoy’s answers",
      blurb: "Hook with the questions; prove with hermit + enemy; close with the three answers.",
      topic: "How does the hermit answer the king’s three questions?",
      outline: [
        "Restate the three questions briefly",
        "Show digging / helping the wounded man",
        "End with now · person with you · do good",
      ],
    },
    glossary: {
      title: "Story vocabulary",
      blurb: "Flip Tolstoy-unit words — traps on the back — then practise.",
    },
  },
};

export function getUnitLessonPack(unitNumber: number): UnitLessonPack {
  return unitLessonPacks[unitNumber] ?? unitLessonPacks[1]!;
}
