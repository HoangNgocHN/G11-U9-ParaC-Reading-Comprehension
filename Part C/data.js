// =============================================================================
//TODO     data.js — Du lieu bai doc va cau hinh
// =============================================================================
//
// PASSAGE: Common Issues Facing Teenagers Today
// Grade 11 — Unit 9: Social Issues
// =============================================================================

var PASSAGE = {
  meta: {
    passageId: "g11-u9-common-issues-teens",
    title: "Common Issues Facing Teenagers Today",
    subtitle: "Grade 11 – Unit 9: Social Issues",
    unit: "G11 · Unit 9",
    grade: "Reading",
    audioFile: "Part C/Para-C.mp3",
    estimatedDuration: null,
    imageFile: "Part C/Image-C.jpg",
  },

  // ─── Mang tu ─────────────────────────────────────────────────────────────
  words: [
    // ── Title ────────────────────────────────────────────────────────────
    // indices 0–4
    { w: "COMMON", hl: "header" },
    { w: "ISSUES", hl: "header" },
    { w: "FACING", hl: "header" },
    { w: "TEENAGERS", hl: "header" },
    { w: "TODAY", hl: "header" },

    // ── Intro sentence ──────────────────────────────────────────────────
    // Sentence 1: indices 5–24
    { w: "Being", p: true },
    { w: "a" },
    { w: "teenager" },
    { w: "is" },
    { w: "not" },
    { w: "easy.", hl: "adj" },
    { w: "According" },
    { w: "to" },
    { w: "a" },
    { w: "recent", hl: "adj" },
    { w: "survey,", hl: "noun" },
    { w: "the" },
    { w: "most" },
    { w: "common", hl: "adj" },
    { w: "issues", hl: "noun" },
    { w: "facing", hl: "verb" },
    { w: "teenagers" },
    { w: "today" },
    { w: "include", hl: "verb" },
    { w: "the" },
    // index 25
    { w: "following:" },

    // ── Paragraph 1 — Substance abuse / social media ────────────────────

    // Sentence 2: indices 26–53
    { w: "Many", p: true },
    { w: "parents" },
    { w: "think" },
    { w: "that" },
    { w: "social", hl: "adj" },
    { w: "media", hl: "noun" },
    { w: "is" },
    { w: "largely", hl: "adv" },
    { w: "to" },
    { w: "blame", hl: "verb" },
    { w: "as" },
    { w: "this" },
    { w: "is" },
    { w: "where" },
    { w: "teens" },
    { w: "often" },
    { w: "see" },
    { w: "images", hl: "noun" },
    { w: "of" },
    { w: "famous", hl: "adj" },
    { w: "or" },
    { w: "normal", hl: "adj" },
    { w: "people" },
    { w: "drinking", hl: "verb" },
    { w: "or" },
    { w: "smoking.", hl: "verb" },

    // Sentence 3: indices 52–60
    { w: "This" },
    { w: "behaviour", hl: "noun" },
    { w: "is" },
    { w: "often" },
    { w: "presented", hl: "verb" },
    { w: "as" },
    { w: '"cool"', hl: "adj" },
    { w: "and" },
    { w: '"fashionable".', hl: "adj" },

    // Sentence 4: indices 61–77
    { w: "In" },
    { w: "the" },
    { w: "USA," },
    { w: "more" },
    { w: "than" },
    { w: "one", hl: "stat" },
    { w: "out", hl: "stat" },
    { w: "of", hl: "stat" },
    { w: "five", hl: "stat" },
    { w: "secondary", hl: "adj" },
    { w: "school" },
    { w: "students", hl: "noun" },
    { w: "admitted", hl: "verb" },
    { w: "having" },
    { w: "drunk", hl: "verb" },
    { w: "alcohol", hl: "noun" },
    { w: "regularly.", hl: "adv" },

    // ── Paragraph 2 — Bullying ──────────────────────────────────────────

    // Sentence 5: indices 78–99
    { w: "While", p: true },
    { w: "schools" },
    { w: "are" },
    { w: "supposed", hl: "verb" },
    { w: "to" },
    { w: "provide", hl: "verb" },
    { w: "a" },
    { w: "safe", hl: "adj" },
    { w: "and" },
    { w: "healthy", hl: "adj" },
    { w: "environment,", hl: "noun" },
    { w: "they" },
    { w: "might" },
    { w: "actually", hl: "adv" },
    { w: "be" },
    { w: "among" },
    { w: "the" },
    { w: "most" },
    { w: "dangerous", hl: "adj" },
    { w: "places" },
    { w: "for" },
    { w: "many" },
    { w: "students." },

    // Sentence 6: indices 100–114
    { w: "It" },
    { w: "is" },
    { w: "not" },
    { w: "uncommon", hl: "adj" },
    { w: "for" },
    { w: "teenagers" },
    { w: "to" },
    { w: "experience", hl: "verb" },
    { w: "bullying", hl: "noun" },
    { w: "or" },
    { w: "physical", hl: "adj" },
    { w: "violence", hl: "noun" },
    { w: "at" },
    { w: "school." },

    // Sentence 7: indices 114–129
    { w: "Often," },
    { w: "victims", hl: "noun" },
    { w: "suffer", hl: "verb" },
    { w: "in" },
    { w: "silence", hl: "noun" },
    { w: "as" },
    { w: "they" },
    { w: "feel" },
    { w: "reporting", hl: "verb" },
    { w: "a" },
    { w: "bully", hl: "noun" },
    { w: "won't" },
    { w: "make" },
    { w: "a" },
    { w: "difference.", hl: "noun" },

    // ── Paragraph 3 — Academic pressure ─────────────────────────────────

    // Sentence 8: indices 129–140
    { w: "Academic", hl: "adj", p: true },
    { w: "pressure", hl: "noun" },
    { w: "and" },
    { w: "family", hl: "noun" },
    { w: "expectations", hl: "noun" },
    { w: "are" },
    { w: "the" },
    { w: "main", hl: "adj" },
    { w: "reasons", hl: "noun" },
    { w: "for" },
    { w: "this" },
    { w: "issue.", hl: "noun" },

    // Sentence 9: indices 141–155
    { w: "Many" },
    { w: "young" },
    { w: "people" },
    { w: "nowadays", hl: "adv" },
    { w: "spend", hl: "verb" },
    { w: "a" },
    { w: "lot" },
    { w: "of" },
    { w: "time" },
    { w: "studying," },
    { w: "doing" },
    { w: "homework," },
    { w: "or" },
    { w: "revising", hl: "verb" },
    { w: "for" },
    { w: "tests." },

    // Sentence 10: indices 157–178
    { w: "In" },
    { w: "Korea," },
    { w: "for" },
    { w: "example," },
    { w: "students" },
    { w: "often" },
    { w: "spend" },
    { w: "between" },
    { w: "12", hl: "stat" },
    { w: "to", hl: "stat" },
    { w: "16", hl: "stat" },
    { w: "hours", hl: "stat" },
    { w: "per" },
    { w: "day" },
    { w: "at" },
    { w: "school" },
    { w: "and" },
    { w: "at" },
    { w: "an" },
    { w: "educational", hl: "adj" },
    { w: "centre,", hl: "noun" },
    { w: "and" },
    { w: "sleep" },
    { w: "only" },
    { w: "four", hl: "stat" },
    { w: "hours", hl: "stat" },
    { w: "per" },
    { w: "night." },
  ],

  // ─── Timestamps thu cong (tuy chon) ──────────────────────────────────────
  manualTimestamps: [],

  // ─── Sentences ────────────────────────────────────────────────────────────
  sentences: [
    { start: 0,   end: 4   },  // COMMON ISSUES FACING TEENAGERS TODAY (title)
    { start: 5,   end: 25  },  // Being a teenager is not easy... the following:
    { start: 26,  end: 51  },  // Many parents think... smoking.
    { start: 52,  end: 60  },  // This behaviour... "fashionable".
    { start: 61,  end: 77  },  // In the USA... regularly.
    { start: 78,  end: 100 },  // While schools... students.
    { start: 101, end: 114 },  // It is not uncommon... school.
    { start: 115, end: 129 },  // Often, victims... difference.
    { start: 130, end: 141 },  // Academic pressure... issue.
    { start: 142, end: 157 },  // Many young people... tests.
    { start: 158, end: 185 },  // In Korea... night.
  ],

  // ─── Calibration anchors ──────────────────────────────────────────────────
  calibrationAnchors: [
    { idx: 0,   label: "COMMON ISSUES FACING TEENAGERS TODAY" },
    { idx: 5,   label: "Being a teenager is not easy..." },
    { idx: 26,  label: "Many parents think that social media..." },
    { idx: 52,  label: "This behaviour is often presented..." },
    { idx: 61,  label: "In the USA, more than one out of five..." },
    { idx: 78,  label: "While schools are supposed to provide..." },
    { idx: 101, label: "It is not uncommon for teenagers..." },
    { idx: 115, label: "Often, victims suffer in silence..." },
    { idx: 130, label: "Academic pressure and family expectations..." },
    { idx: 142, label: "Many young people nowadays spend..." },
    { idx: 158, label: "In Korea, for example, students often..." },
  ],
};


// =============================================================================
//TODO    MODE_DATA — Data cho cac mode khac
// =============================================================================

var MODE_DATA = {

  // ─── Fill in the Blank ─────────────────────────────────────────────────────
  fillBlank: {
    levels: {
      1: {
        variants: {
          vocab: { label: '📝 Adjectives & Adverbs', gapTypes: ['adj', 'adv'] },
          stats: { label: '📊 Statistics', gapTypes: ['stat'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      2: {
        variants: {
          vocab: { label: '📝 Verbs', gapTypes: ['verb'] },
          stats: { label: '📊 Statistics', gapTypes: ['stat'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      3: {
        variants: {
          vocab: { label: '📝 Nouns', gapTypes: ['noun'] },
          stats: { label: '📊 Statistics', gapTypes: ['stat'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      'hw': {
        variants: {
          vocab: { label: '📝 Nouns & Verbs', gapTypes: ['noun', 'verb'] },
          stats: { label: '📊 Statistics', gapTypes: ['stat'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
    },
  },



  //TODO ─── True / False / Not Given ──────────────────────────────────────────────
  tfng: {
    levels: {

      //* ── Level 1 — Basic recall ────────────────────────────────────────────
      1: {
        questions: [
          {
            id: 1,
            text: "Being a teenager is easy.",
            answer: "FALSE",
            explanation: "The text says 'Being a teenager is not easy.'",
            highlight: [5, 10],
          },
          {
            id: 2,
            text: "Many parents blame social media for teens drinking and smoking.",
            answer: "TRUE",
            explanation: "'Many parents think that social media is largely to blame as this is where teens often see images of famous or normal people drinking or smoking.'",
            highlight: [26, 51],
          },
          {
            id: 3,
            text: "More than one out of five secondary school students admitted drinking alcohol regularly.",
            answer: "TRUE",
            explanation: "'In the USA, more than one out of five secondary school students admitted having drunk alcohol regularly.'",
            highlight: [61, 77],
          },
          {
            id: 4,
            text: "Schools are always safe places for students.",
            answer: "FALSE",
            explanation: "The text says schools 'might actually be among the most dangerous places for many students.'",
            highlight: [78, 100],
          },
          {
            id: 5,
            text: "Victims of bullying always report the problem to teachers.",
            answer: "FALSE",
            explanation: "'victims suffer in silence as they feel reporting a bully won't make a difference.'",
            highlight: [115, 129],
          },
        ],
      },

      //* ── Level 2 — Inference & paraphrase ─────────────────────────────────
      2: {
        questions: [
          {
            id: 1,
            text: "Social media shows drinking and smoking as positive behaviours.",
            answer: "TRUE",
            explanation: "'This behaviour is often presented as \"cool\" and \"fashionable\".'",
            highlight: [52, 60],
          },
          {
            id: 2,
            text: "Bullying only happens outside of school.",
            answer: "FALSE",
            explanation: "The text says 'It is not uncommon for teenagers to experience bullying or physical violence at school.'",
            highlight: [101, 114],
          },
          {
            id: 3,
            text: "Korean students sleep eight hours per night.",
            answer: "FALSE",
            explanation: "The text says students in Korea 'sleep only four hours per night.'",
            highlight: [158, 185],
          },
          {
            id: 4,
            text: "Family expectations contribute to academic pressure.",
            answer: "TRUE",
            explanation: "'Academic pressure and family expectations are the main reasons for this issue.'",
            highlight: [130, 141],
          },
          {
            id: 5,
            text: "The survey was conducted only in the USA.",
            answer: "NOT GIVEN",
            explanation: "The text mentions a 'recent survey' but does not specify where it was conducted. The USA is mentioned as an example only.",
            highlight: [5, 25],
          },
        ],
      },

      //* ── Level 3 — Close reading & traps ──────────────────────────────────
      3: {
        questions: [
          {
            id: 1,
            text: "Only famous people are shown drinking and smoking on social media.",
            answer: "FALSE",
            explanation: "The text says teens see 'images of famous or normal people drinking or smoking.'",
            highlight: [42, 51],
          },
          {
            id: 2,
            text: "Physical violence is the only form of bullying at school.",
            answer: "NOT GIVEN",
            explanation: "The text mentions 'bullying or physical violence' but does not say physical violence is the only form.",
            highlight: [101, 114],
          },
          {
            id: 3,
            text: "Students in Korea spend all their time at school.",
            answer: "FALSE",
            explanation: "The text says they spend time 'at school and at an educational centre' — not only at school.",
            highlight: [158, 185],
          },
          {
            id: 4,
            text: "Victims of bullying feel that reporting won't help.",
            answer: "TRUE",
            explanation: "'victims suffer in silence as they feel reporting a bully won't make a difference.'",
            highlight: [115, 129],
          },
          {
            id: 5,
            text: "Most teenagers enjoy revising for tests.",
            answer: "NOT GIVEN",
            explanation: "The text says young people 'spend a lot of time studying, doing homework, or revising for tests' but does not say whether they enjoy it.",
            highlight: [142, 157],
          },
        ],
      },

      // ── Homework — Micro-unit T/F ─────────────────────────────────────
      'hw': {
        questions: [
          {
            id: 1,
            text: "Being a teenager is not easy.",
            answer: "TRUE",
            explanation: "The text directly states 'Being a teenager is not easy.'",
            highlight: [5, 10],
          },
          {
            id: 2,
            text: "Parents think social media is to blame for teens' bad habits.",
            answer: "TRUE",
            explanation: "'Many parents think that social media is largely to blame.'",
            highlight: [26, 35],
          },
          {
            id: 3,
            text: "Drinking and smoking are presented as unhealthy on social media.",
            answer: "FALSE",
            explanation: "The text says this behaviour 'is often presented as \"cool\" and \"fashionable\".'",
            highlight: [52, 60],
          },
          {
            id: 4,
            text: "Schools are the safest places for students.",
            answer: "FALSE",
            explanation: "The text says they 'might actually be among the most dangerous places.'",
            highlight: [78, 100],
          },
          {
            id: 5,
            text: "Teenagers can experience bullying at school.",
            answer: "TRUE",
            explanation: "'It is not uncommon for teenagers to experience bullying or physical violence at school.'",
            highlight: [101, 114],
          },
          {
            id: 6,
            text: "Victims of bullying often speak up about it.",
            answer: "FALSE",
            explanation: "'victims suffer in silence as they feel reporting a bully won't make a difference.'",
            highlight: [115, 129],
          },
          {
            id: 7,
            text: "Academic pressure is caused by family expectations.",
            answer: "TRUE",
            explanation: "'Academic pressure and family expectations are the main reasons for this issue.'",
            highlight: [130, 141],
          },
          {
            id: 8,
            text: "Young people today spend a lot of time studying.",
            answer: "TRUE",
            explanation: "'Many young people nowadays spend a lot of time studying, doing homework, or revising for tests.'",
            highlight: [142, 157],
          },
          {
            id: 9,
            text: "In Korea, students sleep eight hours per night.",
            answer: "FALSE",
            explanation: "The text says they 'sleep only four hours per night.'",
            highlight: [158, 185],
          },
          {
            id: 10,
            text: "Students in Korea spend between 12 to 16 hours per day studying.",
            answer: "TRUE",
            explanation: "'students often spend between 12 to 16 hours per day at school and at an educational centre.'",
            highlight: [158, 185],
          },
        ],
      },
    },
  },



  //TODO  ─── Gap-Fill ──────────────────────────────────────────────────────────────
  gapfill: {
    levels: {

      //* ── Level 1 — Key content words ───────────────────────────────────────
      1: {
        instruction: "Complete each sentence with NO MORE THAN TWO WORDS from the passage.",
        items: [
          { sentence: "Many parents think that social media is largely to", blank: "blame", after: ".", highlight: [35, 35] },
          { sentence: "This behaviour is often presented as \"cool\" and", blank: '"fashionable"', after: ".", highlight: [60, 60] },
          { sentence: "Schools are supposed to provide a safe and healthy", blank: "environment", after: ".", highlight: [88, 88] },
          { sentence: "Victims suffer in silence as they feel reporting a bully won't make a", blank: "difference", after: ".", highlight: [129, 129] },
          { sentence: "Academic pressure and family expectations are the main", blank: "reasons", after: "for this issue.", highlight: [138, 138] },
        ],
      },

      //* ── Level 2 — Different words, more variety ───────────────────────────
      2: {
        instruction: "Complete each sentence with NO MORE THAN TWO WORDS from the passage.",
        items: [
          { sentence: "According to a recent", blank: "survey", after: ", the most common issues facing teenagers include the following.", highlight: [15, 15] },
          { sentence: "More than one out of five secondary school students", blank: "admitted", after: "having drunk alcohol regularly.", highlight: [73, 73] },
          { sentence: "It is not uncommon for teenagers to", blank: "experience", after: "bullying at school.", highlight: [108, 108] },
          { sentence: "Many young people nowadays spend a lot of time studying, doing homework, or", blank: "revising", after: "for tests.", highlight: [155, 155] },
          { sentence: "In Korea, students often spend between 12 to 16 hours per day at school and at an", blank: "educational centre", after: ".", highlight: [177, 178] },
        ],
      },

      //* ── Level 3 — Harder words, less obvious context ──────────────────────
      3: {
        instruction: "Complete each sentence with ONE WORD ONLY from the passage.",
        items: [
          { sentence: "Social media is", blank: "largely", after: "to blame for teens seeing bad behaviour.", highlight: [33, 33] },
          { sentence: "Schools might actually be among the most", blank: "dangerous", after: "places for many students.", highlight: [96, 96] },
          { sentence: "Victims of bullying often suffer in", blank: "silence", after: ".", highlight: [119, 119] },
          { sentence: "Many young people", blank: "nowadays", after: "spend a lot of time studying.", highlight: [145, 145] },
          { sentence: "In Korea, students sleep only", blank: "four", after: "hours per night.", highlight: [182, 182] },
        ],
      },

      // ── Homework — Micro-unit Gap-Fill ──────────────────────────────────
      'hw': {
        instruction: "Complete each sentence with ONE WORD from the passage.",
        items: [
          { sentence: "Being a teenager is not ______.", blank: "easy", after: "", highlight: [10, 10] },
          { sentence: "Social media is largely to ______.", blank: "blame", after: "", highlight: [35, 35] },
          { sentence: "This behaviour is often ______ as 'cool'.", blank: "presented", after: "", highlight: [56, 56] },
          { sentence: "Schools are supposed to ______ a safe environment.", blank: "provide", after: "", highlight: [83, 83] },
          { sentence: "Victims ______ in silence.", blank: "suffer", after: "", highlight: [117, 117] },
          { sentence: "Academic ______ and family expectations are the main reasons.", blank: "pressure", after: "", highlight: [131, 131] },
          { sentence: "Many young people ______ spend a lot of time studying.", blank: "nowadays", after: "", highlight: [145, 145] },
        ],
      },
    },
  },



  //TODO ─── Multiple Choice ───────────────────────────────────────────────────────
  mcq: {
    levels: {

      //* ── Level 1 — Basic comprehension ─────────────────────────────────────
      1: {
        questions: [
          {
            text: "What do many parents blame for teens drinking and smoking?",
            options: ["Schools", "Social media", "Family pressure", "Friends"],
            correct: 1,
          },
          {
            text: "How is drinking and smoking often presented on social media?",
            options: ["As dangerous", "As cool and fashionable", "As boring", "As illegal"],
            correct: 1,
          },
          {
            text: "What fraction of secondary school students in the USA admitted drinking alcohol regularly?",
            options: ["One out of three", "One out of five", "One out of ten", "One out of two"],
            correct: 1,
          },
          {
            text: "Why do victims of bullying suffer in silence?",
            options: ["They are too busy", "They feel reporting won't make a difference", "They don't know who to tell", "They enjoy the attention"],
            correct: 1,
          },
          {
            text: "What are the main reasons for academic pressure?",
            options: ["Social media and friends", "Academic pressure and family expectations", "Sports and hobbies", "Teachers and school rules"],
            correct: 1,
          },
          {
            text: "How many hours per night do students in Korea sleep?",
            options: ["Eight hours", "Six hours", "Four hours", "Ten hours"],
            correct: 2,
          },
        ],
      },

      //* ── Level 2 — Vocabulary & usage ──────────────────────────────────────
      2: {
        questions: [
          {
            text: "The word 'blame' in the passage is closest in meaning to:",
            options: ["Praise", "Hold responsible", "Ignore", "Support"],
            correct: 1,
          },
          {
            text: "What does 'fashionable' mean in this context?",
            options: ["Ugly", "Trendy and popular", "Old-fashioned", "Expensive"],
            correct: 1,
          },
          {
            text: "The word 'uncommon' means:",
            options: ["Very frequent", "Not rare", "Not usual or rare", "Always happening"],
            correct: 2,
          },
          {
            text: "What does 'suffer in silence' mean?",
            options: ["Enjoy being quiet", "Endure pain without speaking up", "Sleep quietly", "Study alone"],
            correct: 1,
          },
          {
            text: "The word 'revising' in the passage means:",
            options: ["Writing new content", "Reviewing and studying again", "Playing games", "Taking a break"],
            correct: 1,
          },
          {
            text: "What does 'educational centre' refer to?",
            options: ["A playground", "A place for learning", "A hospital", "A shopping mall"],
            correct: 1,
          },
        ],
      },

      //* ── Level 3 — Analysis & inference ────────────────────────────────────
      3: {
        questions: [
          {
            text: "What is the main purpose of this passage?",
            options: ["To entertain readers", "To describe common problems teenagers face", "To advertise a school", "To compare different countries"],
            correct: 1,
          },
          {
            text: "Why does the author mention Korea as an example?",
            options: ["To show that Korea is the best country", "To illustrate extreme academic pressure", "To promote Korean education", "To criticise Korean students"],
            correct: 1,
          },
          {
            text: "The passage implies that social media has a ______ influence on teenagers.",
            options: ["Positive", "Negative", "No", "Neutral"],
            correct: 1,
          },
          {
            text: "What can be inferred about the relationship between schools and bullying?",
            options: ["Schools completely prevent bullying", "Schools can be places where bullying occurs", "Bullying only happens online", "Teachers cause bullying"],
            correct: 1,
          },
          {
            text: "The passage structure (intro + three issues) suggests the author wants to:",
            options: ["Tell a personal story", "Present problems in an organised way", "Compare teenagers from different countries", "Argue that teenagers are lazy"],
            correct: 1,
          },
          {
            text: "From the passage, which statement is most accurate?",
            options: ["Teenagers only face one major issue", "Teenagers face multiple serious issues today", "Teenagers have no problems", "Only American teenagers face problems"],
            correct: 1,
          },
        ],
      },

      // ── Homework — Mixed MCQ ─────────────────────────────────────────────
      'hw': {
        questions: [
          // Gap-fill MCQ
          {
            text: "Social media is largely to ______ for teens' bad habits.",
            options: ["help", "blame", "support", "create"],
            correct: 1,
          },
          {
            text: "Drinking and smoking are presented as 'cool' and ______.",
            options: ["dangerous", "fashionable", "boring", "unhealthy"],
            correct: 1,
          },
          {
            text: "Victims of bullying suffer in ______.",
            options: ["anger", "happiness", "silence", "groups"],
            correct: 2,
          },
          {
            text: "Academic pressure and family ______ are the main reasons.",
            options: ["problems", "expectations", "holidays", "friends"],
            correct: 1,
          },
          // Word Meaning
          {
            text: "'Blame' means:",
            options: ["to praise someone", "to hold someone responsible", "to help someone", "to ignore someone"],
            correct: 1,
          },
          {
            text: "'Uncommon' means:",
            options: ["very popular", "not rare", "not usual", "always happening"],
            correct: 2,
          },
          {
            text: "'Violence' means:",
            options: ["peaceful behaviour", "using physical force to hurt", "playing sport", "studying hard"],
            correct: 1,
          },
          {
            text: "'Revising' means:",
            options: ["writing for the first time", "studying again for a test", "playing games", "sleeping"],
            correct: 1,
          },
          // Paraphrase
          {
            text: "'Social media is largely to blame' means:",
            options: ["Social media is mostly responsible", "Social media is not responsible", "Social media is helpful", "Social media is boring"],
            correct: 0,
          },
          {
            text: "'Schools might be among the most dangerous places' means:",
            options: ["Schools are always safe", "Schools can be unsafe", "Schools are the best places", "Schools have no problems"],
            correct: 1,
          },
          {
            text: "'Victims suffer in silence' means:",
            options: ["Victims talk about their problems", "Victims enjoy being quiet", "Victims endure pain without speaking up", "Victims make a lot of noise"],
            correct: 2,
          },
          {
            text: "'Students sleep only four hours per night' means:",
            options: ["Students get enough sleep", "Students sleep very little", "Students sleep too much", "Students don't need sleep"],
            correct: 1,
          },
        ],
      },
    },
  },



  //TODO ─── Information Scanning ──────────────────────────────────────────────────
  scanning: {
    levels: {

      //* ── Level 1 — Direct retrieval ────────────────────────────────────────
      1: {
        instruction: "Find the answer in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "What do many parents think is to blame for teens' bad habits?",
            answer: "Social media",
          },
          {
            text: "What fraction of secondary school students in the USA admitted drinking alcohol?",
            answer: "More than one out of five",
          },
          {
            text: "What are the main reasons for academic pressure?",
            answer: "Academic pressure and family expectations",
          },
        ],
      },

      //* ── Level 2 — Word-level scanning ─────────────────────────────────────
      2: {
        instruction: "Find the exact word or phrase in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "Find the two words that describe how drinking and smoking are presented on social media.",
            answer: '"cool" and "fashionable"',
          },
          {
            text: "What word describes the kind of violence teens experience at school?",
            answer: "physical (violence)",
          },
          {
            text: "How many hours per day do Korean students spend at school and educational centres?",
            answer: "between 12 to 16 hours",
          },
        ],
      },

      //* ── Level 3 — Phrase retrieval & paraphrase ───────────────────────────
      3: {
        instruction: "Find the answer in the passage using your own words where needed. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "Why do victims of bullying not report the problem?",
            answer: "They feel reporting a bully won't make a difference.",
          },
          {
            text: "What does the passage say about the daily life of students in Korea?",
            answer: "They spend between 12 to 16 hours per day at school and at an educational centre, and sleep only four hours per night.",
          },
          {
            text: "What three common issues facing teenagers are discussed in the passage?",
            answer: "Substance abuse (drinking and smoking influenced by social media), bullying and physical violence at school, and academic pressure from family expectations.",
          },
        ],
      },

      // ── Homework — Info Scanning ──────────────────────────────────────────
      'hw': {
        instruction: "Find the answer in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "What do parents blame for teens drinking and smoking?",
            answer: "social media",
          },
          {
            text: "How is drinking and smoking presented on social media?",
            answer: 'as "cool" and "fashionable"',
          },
          {
            text: "What can teenagers experience at school besides bullying?",
            answer: "physical violence",
          },
          {
            text: "Why do victims suffer in silence?",
            answer: "they feel reporting a bully won't make a difference",
          },
          {
            text: "How many hours do Korean students sleep per night?",
            answer: "only four hours",
          },
          {
            text: "Find a word that means 'hold responsible'.",
            answer: "blame",
          },
          {
            text: "Find a word that means 'studying again for a test'.",
            answer: "revising",
          },
        ],
      },
    },
  },

};
