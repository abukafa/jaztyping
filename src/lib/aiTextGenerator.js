// AI-assisted Practice Text Generator & Curriculum Extender
// Dynamically generates 1-2 paragraphs of practice text matching target keys and section theme

// Curated vocabulary banks sorted by key accessibility
const WORD_BANK = {
  home_row: [
    "all", "fall", "sad", "glad", "had", "ask", "flash", "hall", "gash", "hash",
    "half", "lag", "flag", "sag", "jag", "lad", "lass", "flask", "salsa", "slash",
    "fada", "gala", "halls", "lads", "lags", "jags", "dash", "gaga", "ah", "ha",
    "sha", "las", "fad", "fads", "dada", "jass", "alfa", "alfalfa", "glass"
  ],
  top_row: [
    "quiet", "power", "report", "output", "purity", "quote", "type", "try", "our",
    "out", "row", "root", "tree", "tire", "wire", "tour", "write", "error", "territory",
    "property", "euro", "route", "voice", "poured", "upper", "yell", "yellow",
    "writer", "poetry", "proper", "pottery", "rope", "poor", "pour", "trip", "wire"
  ],
  bottom_row: [
    "van", "man", "move", "view", "box", "can", "come", "call", "cool", "comb",
    "cave", "cram", "bomb", "mob", "mix", "fox", "zoo", "zone", "maximum", "combat",
    "vacuum", "bronze", "nam", "cab", "bacon", "cabin", "vocal", "comma", "common"
  ],
  all_keys_paragraphs: [
    "Technology allows humans to communicate across vast oceans in milliseconds through high speed fiber optic networks.",
    "Learning to type with all ten fingers creates a smooth cognitive flow between your ideas and the digital screen.",
    "Practice consistency every day to build lasting muscle memory and effortless keyboard navigation for any project.",
    "Modern computers process billions of instructions per second while helping artists design colorful digital worlds.",
    "The quick brown fox jumps over the lazy dog while searching for an adventure in the peaceful green forest.",
    "Good ergonomics and elevated wrists keep your hands relaxed and comfortable during long writing sessions."
  ]
};

/**
 * Filter words from dictionary that can be typed strictly using allowedKeys
 */
function getWordsForKeySet(allowedKeys) {
  if (!allowedKeys || allowedKeys.length === 0) return [];

  // Normalize allowed keys to lowercase
  const charSet = new Set(
    allowedKeys.map((k) => k.toLowerCase()).filter((k) => k !== " " && k !== "shift")
  );

  // Collect all possible words across all banks that fit charSet
  const allWords = [
    ...WORD_BANK.home_row,
    ...WORD_BANK.top_row,
    ...WORD_BANK.bottom_row,
    ...WORD_BANK.all_keys_paragraphs.join(" ").toLowerCase().replace(/[^a-z ]/g, "").split(" ")
  ];

  const uniqueWords = Array.from(new Set(allWords));
  const validWords = uniqueWords.filter((word) => {
    if (word.length < 2) return false;
    for (let i = 0; i < word.length; i++) {
      if (!charSet.has(word[i])) return false;
    }
    return true;
  });

  return validWords;
}

/**
 * Generates 1-2 paragraphs of practice text tailored to targetKeys and category
 */
export function generateAIExtension({ targetKeys, category, baseText = "" }) {
  // 1. If it's an "All Keys", "Review", "Word Practice", or "Advanced All" lesson with > 15 keys
  const isFullKeyboard = targetKeys && targetKeys.length >= 15;

  if (isFullKeyboard || category?.includes("all") || category?.includes("word")) {
    // Pick 1-2 rich AI paragraphs
    const paragraphs = WORD_BANK.all_keys_paragraphs;
    const p1 = paragraphs[Math.floor(Math.random() * paragraphs.length)];
    const p2 = paragraphs[Math.floor(Math.random() * paragraphs.length)];
    const extended = p1 !== p2 ? `${p1} ${p2}` : p1;
    return `${baseText} ${extended}`.trim();
  }

  // 2. For specific row or character subsets (Home Row, Top Row, Bottom Row, 2-4 keys)
  const validWords = getWordsForKeySet(targetKeys);

  // If we have valid dictionary words for these keys, generate 1-2 paragraphs (approx 16-24 words)
  if (validWords.length >= 2) {
    const wordList = [];
    const targetWordCount = 20; // Enough for ~2 rich paragraphs

    for (let i = 0; i < targetWordCount; i++) {
      const randomWord = validWords[Math.floor(Math.random() * validWords.length)];
      wordList.push(randomWord);
    }

    const aiParagraph = wordList.join(" ");
    return `${baseText} ${aiParagraph}`.trim();
  }

  // 3. Fallback for extremely restricted 2-key lessons (e.g. F and J only)
  // Generate rhythmic 2-4 character syllable drills
  const chars = targetKeys.filter((k) => k !== " " && k.length === 1).map((k) => k.toLowerCase());
  if (chars.length > 0) {
    const drillWords = [];
    for (let i = 0; i < 14; i++) {
      let word = "";
      const len = 2 + (i % 3);
      for (let j = 0; j < len; j++) {
        word += chars[Math.floor(Math.random() * chars.length)];
      }
      drillWords.push(word);
    }
    return `${baseText} ${drillWords.join(" ")}`.trim();
  }

  return baseText;
}

/**
 * Wraps a curriculum lesson object to automatically extend all screen practice texts
 * Only Review lessons, Word Practice, Personalized Practice, and All-Keys lessons get AI Extended text.
 * Regular basic key lessons remain concise and bite-sized.
 */
export function getEnhancedLessonData(lesson) {
  if (!lesson || !lesson.screens) return lesson;

  const isReviewOrPractice =
    lesson.id?.toLowerCase().includes("review") ||
    lesson.id?.toLowerCase().includes("practice") ||
    lesson.id?.toLowerCase().includes("word") ||
    lesson.id?.toLowerCase().includes("assessment") ||
    lesson.category?.toLowerCase().includes("word") ||
    lesson.category?.toLowerCase().includes("personalized") ||
    (lesson.targetKeys && lesson.targetKeys.length >= 15);

  if (!isReviewOrPractice) {
    return {
      ...lesson,
      screens: lesson.screens.map((screen) => ({
        ...screen,
        isAiExtended: false,
      })),
    };
  }

  const enhancedScreens = lesson.screens.map((screen) => {
    let targetKeysToUse = lesson.targetKeys || [];

    // If personalized practice, merge error keys from localStorage
    if (
      typeof window !== "undefined" &&
      (lesson.id?.includes("personalized") || lesson.category?.includes("personalized"))
    ) {
      try {
        const rawErrors = localStorage.getItem("jaz_typing_error_keys");
        const errorKeys = rawErrors ? JSON.parse(rawErrors) : [];
        if (errorKeys.length > 0) {
          targetKeysToUse = [...new Set([...targetKeysToUse, ...errorKeys])];
        }
      } catch (e) {
        console.error("Failed loading error keys for personalized practice", e);
      }
    }

    const extendedText = generateAIExtension({
      targetKeys: targetKeysToUse,
      category: lesson.category,
      baseText: screen.text || "",
    });

    return {
      ...screen,
      text: extendedText,
      isAiExtended: true,
    };
  });

  return {
    ...lesson,
    screens: enhancedScreens,
  };
}
