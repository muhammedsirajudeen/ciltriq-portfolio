export type GenreId =
  | "first-love"
  | "slow-burn"
  | "second-chance"
  | "heartbreak"
  | "long-distance"
  | "friends-to-lovers";

export interface Genre {
  id: GenreId;
  label: string;
  labelMalayalam: string;
  emoji: string;
}

export const GENRES: Genre[] = [
  { id: "first-love", label: "First Love", labelMalayalam: "ആദ്യപ്രണയം", emoji: "💗" },
  { id: "slow-burn", label: "Slow Burn", labelMalayalam: "പതുക്കെ പൊട്ടിയെരിയുന്നത്", emoji: "🕯️" },
  { id: "second-chance", label: "Second Chance", labelMalayalam: "രണ്ടാം അവസരം", emoji: "🌿" },
  { id: "heartbreak", label: "Heartbreak", labelMalayalam: "നൊമ്പരം", emoji: "🌧️" },
  { id: "long-distance", label: "Long Distance", labelMalayalam: "അകലങ്ങൾ", emoji: "✈️" },
  { id: "friends-to-lovers", label: "Friends to Lovers", labelMalayalam: "ചങ്ങാത്തത്തിൽ നിന്ന്", emoji: "🫶" },
];

export interface Story {
  id: string;
  titleMalayalam: string;
  titleLatin: string;
  author: string;
  genre: GenreId;
  genreLabel: string;
  coverEmoji: string;
  coverGradient: string;
  accentColor: string;
  tagline: string;
  chapters: number;
  readTime: number; // minutes for the full story
  readers: string;
  trending?: boolean;
  excerpt?: string[];
}

export const STORIES: Story[] = [
  {
    id: "mazha-letter",
    titleMalayalam: "മഴയിൽ നിന്നൊരു കത്ത്",
    titleLatin: "Mazhayil Ninnoru Kathu",
    author: "മീരാ നായർ",
    genre: "first-love",
    genreLabel: "First Love",
    coverEmoji: "🌧️",
    coverGradient: "from-sky-500/20 to-indigo-600/30",
    accentColor: "#38BDF8",
    tagline: "A nameless letter, a bus-stop book, and a monsoon that refused to end.",
    chapters: 7,
    readTime: 18,
    readers: "24.1k",
    trending: true,
    excerpt: [
      "മഴ തുടങ്ങിയത് ബസ് സ്റ്റോപ്പിലെ ചെറിയ ചായക്കടയുടെ മേൽക്കൂരയ്ക്കടിയിൽ നിൽക്കുമ്പോഴാണ്. കുടയുമില്ലാതെ, ബാഗിലെ പരീക്ഷാപുസ്തകങ്ങൾ നനയാതെ കാത്ത് ഞാൻ ആ മേശപ്പുറത്തുള്ള പഴയ പുസ്തകം തുറന്നു.",
      "താളുകൾക്കിടയിൽ ഒരു കത്ത്. വിളിപ്പേരില്ല, ഒപ്പില്ല — ബാക്കിയുള്ളത് ഒരു വരി മാത്രം: «നീ വരുമ്പോൾ മഴ നിൽക്കുമായിരുന്നെങ്കിൽ…»",
      "ആ വരി വായിച്ചപ്പോൾ ചായക്കടയിലെ ലൈറ്റ് കത്തി. പുറത്ത് റോഡിലൂടെ ഒരു ബസ് കടന്നുപോയി; ജനാലയിലൂടെ ഒരു മുഖം — എന്നെപ്പോലെ തനിയെ.",
      "അടുത്ത ദിവസവും ഞാൻ അതേ സ്റ്റോപ്പിൽ ഇറങ്ങി. മഴ ഉണ്ടായിരുന്നില്ല. പക്ഷേ ആ പുസ്തകം അവിടെ ഉണ്ടായിരുന്നു — ഇത്തവണ ഒരു പുതിയ കത്തോടെ.",
      "അങ്ങനെ ഒരു മാസം. കത്തുകൾ നീളം കൂടി, പേരുകൾ വന്നു, ചിരികൾ വന്നു. ഒടുവിൽ ഒരു വെള്ളിയാഴ്ച അവൾ എഴുതി: «നാളെ മുതൽ മഴ വേണ്ട. നീ വന്നാൽ മതി.»",
      "അടുത്ത ദിവസം ഞാൻ കുടയുമായി പോയി. അവൾ അവിടെ ഉണ്ടായിരുന്നു. മഴയില്ലാത്ത ആ ദിവസം ഞങ്ങൾ ആദ്യം ഒരുമിച്ച് നടന്നു.",
    ],
  },
  {
    id: "seat-15",
    titleMalayalam: "ബസിലെ പതിനഞ്ചാം സീറ്റ്",
    titleLatin: "Busile Pathinjantham Seat",
    author: "ആർ. ജെ. തോമസ്",
    genre: "slow-burn",
    genreLabel: "Slow Burn",
    coverEmoji: "🚌",
    coverGradient: "from-amber-500/20 to-rose-600/30",
    accentColor: "#F59E0B",
    tagline: "Two minutes later, every single day. That was the whole love story.",
    chapters: 11,
    readTime: 26,
    readers: "18.7k",
    trending: true,
    excerpt: [
      "എല്ലാ ദിവസവും രാവിലെ 7:40-ന് പുറത്തേക്കുള്ള ബസിൽ പതിനഞ്ചാം സീറ്റ് കാലിയായിരുന്നു. കൃത്യമായി പറഞ്ഞാൽ, എനിക്കായി കാത്തിരുന്നു.",
      "ഒരു മാസം മുമ്പ് ഒരു പെൺകുട്ടി ആ സീറ്റിൽ ഇരുന്നു. കണ്ണാടിക്കുള്ളിലൂടെ ജനാലയ്ക്ക് പുറത്തുനോക്കി, ചിരിച്ചുകൊണ്ടിരുന്ന അവൾ എന്നെ കണ്ടില്ലെന്ന് ഞാൻ നടിച്ചു.",
      "പിന്നീട് ഞങ്ങൾ ഒരേ സ്റ്റോപ്പിൽ ഇറങ്ങി. ഒരു വാക്കുപോലും കൈമാറിയില്ല. പക്ഷേ ഓരോ ദിവസവും രണ്ടു മിനിറ്റ് കൂടി വൈകിയാണ് അവൾ ഇറങ്ങിയിരുന്നത്.",
      "ഒരു ശനിയാഴ്ച ബസ് വൈകി. ആ സീറ്റിൽ അവൾ മാത്രം. «ഈ സീറ്റിൽ ആരെങ്കിലും ഉണ്ടോ?» എന്ന ചോദ്യത്തിന് ഞാൻ പറഞ്ഞു: «ഇല്ല. ഇത് ആരുടേതും അല്ല.»",
      "അന്ന് മുതൽ പതിനഞ്ചാം സീറ്റ് ഞങ്ങളുടേതായി. ബസ് മാറി, വഴി മാറി, കാലം മാറി — പക്ഷേ ഇപ്പോഴും അവൾ അതേ സീറ്റിൽ ഇരിക്കാറുണ്ട്. ഇപ്പോൾ ഞങ്ങളുടെ മോനൊപ്പം.",
    ],
  },
  {
    id: "last-train",
    titleMalayalam: "അവസാന ട്രെയിൻ",
    titleLatin: "Avasanan Train",
    author: "ലക്ഷ്മി ശിവൻ",
    genre: "second-chance",
    genreLabel: "Second Chance",
    coverEmoji: "🚆",
    coverGradient: "from-emerald-500/20 to-teal-600/30",
    accentColor: "#10B981",
    tagline: "Fifteen years later, the same platform — and one envelope that never got opened.",
    chapters: 9,
    readTime: 22,
    readers: "31.5k",
    trending: true,
    excerpt: [
      "സ്റ്റേഷനിലെ അവസാന ട്രെയിൻ പുറപ്പെടാൻ പതിനഞ്ച് മിനിറ്റുണ്ടായിരുന്നു. പതിനഞ്ച് വർഷം മുമ്പുള്ള ഒരു യാത്രയുടെ അതേ പ്ലാറ്റ്ഫോമിൽ ഞാൻ നിന്നു.",
      "കയ്യിൽ ഒരു കവർ — അവൾ തിരിച്ചുതന്ന കത്തുകളും മടക്കിവച്ച ഫോട്ടോകളും. എല്ലാം തിരിച്ചേൽപ്പിക്കണമെന്ന ഒരു വാശി. വേറൊന്നുമല്ല, ആ വാശിക്കും പിന്നിൽ വേറെ എന്തോ ഉണ്ടായിരുന്നു.",
      "അനൗൺസ്മെന്റ് വന്നു. ഡോർ അടയുന്ന ശബ്ദം. അപ്പോഴാണ് പിന്നിലൂടെ ഒരു ശബ്ദം: «ആ കവർ തുറക്കാതെ പോയാൽ പോരേ?»",
      "തിരിഞ്ഞു നോക്കിയപ്പോൾ അവൾ. കുറച്ച് മെലിഞ്ഞു, കുറച്ച് വളർന്നു — പക്ഷേ ചിരിച്ചത് അതേപടി. «ഈ ട്രെയിൻ അടുത്ത സ്റ്റേഷനിൽ നിർത്തും. അവിടെ ഇറങ്ങിയാലോ?»",
      "ഞാൻ കവർ പൊട്ടിച്ചു. പഴയ കത്തുകൾക്കിടയിൽ ഒരു പുതിയ കത്ത്: «ഇത്തവണ ഞാൻ യാത്രയിലാണ്. നീ വരുമോ?»",
    ],
  },
  {
    id: "second-chai",
    titleMalayalam: "ചായക്കടയിലെ രണ്ടാം ചായ",
    titleLatin: "Chayakadayile Randaam Chaya",
    author: "നിഖിൽ രാഘവൻ",
    genre: "friends-to-lovers",
    genreLabel: "Friends to Lovers",
    coverEmoji: "☕",
    coverGradient: "from-orange-500/20 to-amber-600/30",
    accentColor: "#FB923C",
    tagline: "Ten years of friendship, one extra cup of tea, and a question nobody asked.",
    chapters: 6,
    readTime: 14,
    readers: "12.9k",
    trending: true,
  },
  {
    id: "sea-breeze-name",
    titleMalayalam: "കടൽക്കാറ്റിലെ പേര്",
    titleLatin: "Kadal Karathile Peru",
    author: "അനിയ മേരി",
    genre: "long-distance",
    genreLabel: "Long Distance",
    coverEmoji: "🌊",
    coverGradient: "from-cyan-500/20 to-blue-600/30",
    accentColor: "#22D3EE",
    tagline: "Three time zones, one shared playlist, and a promise to meet at the shore.",
    chapters: 14,
    readTime: 32,
    readers: "27.3k",
  },
  {
    id: "friday-evening",
    titleMalayalam: "ഒരു വെള്ളിയാഴ്ച വൈകുന്നേരം",
    titleLatin: "Oru Velichayazhcha Vayare",
    author: "ജെ. കെ. ദിവാകരൻ",
    genre: "heartbreak",
    genreLabel: "Heartbreak",
    coverEmoji: "🌥️",
    coverGradient: "from-violet-500/20 to-purple-600/30",
    accentColor: "#A78BFA",
    tagline: "The rain stopped before she did. A story about letting go kindly.",
    chapters: 5,
    readTime: 12,
    readers: "19.8k",
  },
  {
    id: "old-letters",
    titleMalayalam: "പഴയ കത്തുകൾ",
    titleLatin: "Pazha Kathukal",
    author: "മീരാ നായർ",
    genre: "second-chance",
    genreLabel: "Second Chance",
    coverEmoji: "✉️",
    coverGradient: "from-rose-500/20 to-pink-600/30",
    accentColor: "#FB7185",
    tagline: "They met again at the post office, sorting out everything they never said.",
    chapters: 8,
    readTime: 20,
    readers: "15.2k",
  },
];

export const READER_STORY_IDS = ["mazha-letter", "seat-15", "last-train"];

export const READER_STORIES = READER_STORY_IDS.map(
  (id) => STORIES.find((s) => s.id === id)!
).filter(Boolean);

export function genreOf(id: GenreId): Genre {
  return GENRES.find((g) => g.id === id) ?? GENRES[0];
}
