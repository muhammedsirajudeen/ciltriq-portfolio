"use client";

import { useState } from "react";
import {
  BookOpen,
  Heart,
  Library,
  Search,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Sparkles,
} from "lucide-react";
import {
  STORIES,
  READER_STORIES,
  GENRES,
  GenreId,
  Story,
} from "../utils/pranayamData";
import { sounds } from "../utils/soundEffects";

type TabMode = "reader" | "moods" | "library";

export function PranayamStoryConsole() {
  const [activeTab, setActiveTab] = useState<TabMode>("reader");

  // Reader State
  const [storyIdx, setStoryIdx] = useState(0);
  const [paraIdx, setParaIdx] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [previewDone, setPreviewDone] = useState(false);

  // Moods / Library State
  const [mood, setMood] = useState<GenreId | "all">("all");
  const [libraryFilter, setLibraryFilter] = useState<GenreId | "all">("all");
  const [search, setSearch] = useState("");

  const readerStory = READER_STORIES[storyIdx];
  const paragraphs = readerStory.excerpt ?? [];
  const total = paragraphs.length;
  const finished = previewDone || paraIdx >= total;

  const switchTab = (tab: TabMode) => {
    sounds.stopSpeaking();
    setSpeaking(false);
    sounds.playPop();
    setActiveTab(tab);
  };

  const selectReaderStory = (idx: number) => {
    sounds.playPage();
    sounds.stopSpeaking();
    setSpeaking(false);
    setStoryIdx(idx);
    setParaIdx(0);
    setPreviewDone(false);
  };

  const goNext = () => {
    if (paraIdx + 1 < total) {
      sounds.playPage();
      setParaIdx((i) => i + 1);
    } else {
      sounds.playChime();
      setPreviewDone(true);
    }
  };

  const goPrev = () => {
    if (paraIdx > 0) {
      sounds.playPage();
      setParaIdx((i) => i - 1);
    }
  };

  const toggleSpeak = () => {
    if (speaking) {
      sounds.stopSpeaking();
      setSpeaking(false);
      return;
    }
    sounds.playPop();
    sounds.speakLine(paragraphs[paraIdx]);
    setSpeaking(true);
  };

  const restartReader = () => {
    sounds.playPage();
    setPreviewDone(false);
    setParaIdx(0);
  };

  const moodStories =
    mood === "all" ? STORIES : STORIES.filter((s) => s.genre === mood);

  const libraryStories = STORIES.filter((s) => {
    const matchesGenre = libraryFilter === "all" || s.genre === libraryFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      s.titleMalayalam.includes(search.trim()) ||
      s.titleLatin.toLowerCase().includes(q) ||
      s.author.toLowerCase().includes(q) ||
      s.tagline.toLowerCase().includes(q);
    return matchesGenre && matchesSearch;
  });

  const tabClass = (tab: TabMode) =>
    `px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
      activeTab === tab
        ? "bg-white text-zinc-950 font-semibold shadow-sm"
        : "text-zinc-400 hover:text-white"
    }`;

  return (
    <section id="experience" className="py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Unified Console Container */}
        <div className="rounded-2xl bg-[#100a0e] border border-white/[0.08] shadow-2xl overflow-hidden">

          {/* Header Bar with Segmented Control */}
          <div className="px-4 py-3 sm:px-6 sm:py-4 border-b border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0d080b]">

            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300 font-mono">
                Live Reader Preview
              </span>
            </div>

            {/* Segmented Control */}
            <div className="inline-flex p-1 rounded-xl bg-white/[0.05] border border-white/[0.08]">
              <button onClick={() => switchTab("reader")} className={tabClass("reader")}>
                <BookOpen className="w-3.5 h-3.5" />
                <span>Reader</span>
              </button>
              <button onClick={() => switchTab("moods")} className={tabClass("moods")}>
                <Heart className="w-3.5 h-3.5" />
                <span>Moods</span>
              </button>
              <button onClick={() => switchTab("library")} className={tabClass("library")}>
                <Library className="w-3.5 h-3.5" />
                <span>Library</span>
              </button>
            </div>

          </div>

          {/* TAB 1: READER */}
          {activeTab === "reader" && (
            <div className="flex flex-col h-[520px]">

              {/* Story selection bar */}
              <div className="px-4 py-2.5 bg-black/30 border-b border-white/[0.06] flex items-center gap-2 overflow-x-auto scrollbar-none">
                <span className="text-[11px] text-zinc-500 font-mono uppercase shrink-0">Story:</span>
                {READER_STORIES.map((s, idx) => {
                  const isSel = idx === storyIdx;
                  return (
                    <button
                      key={s.id}
                      onClick={() => selectReaderStory(idx)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all shrink-0 flex items-center gap-1.5 ${
                        isSel
                          ? "bg-rose-400 text-zinc-950 font-bold"
                          : "bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]"
                      }`}
                    >
                      <span>{s.coverEmoji}</span>
                      <span>{s.titleLatin}</span>
                    </button>
                  );
                })}
              </div>

              {/* Reading Pane */}
              <div className="flex-1 overflow-y-auto px-5 sm:px-10 py-6 bg-gradient-to-b from-transparent to-black/20">
                {!finished ? (
                  <div className="max-w-xl mx-auto space-y-5">

                    {/* Story meta */}
                    <div className="space-y-1.5 text-center">
                      <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-mono">
                        {readerStory.genreLabel} • {readerStory.author}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                        {readerStory.titleMalayalam}
                      </h3>
                      <span className="text-[11px] text-zinc-600 font-mono">
                        Chapter {Math.min(paraIdx + 1, readerStory.chapters)} • Preview {paraIdx + 1} / {total}
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full bg-rose-400 transition-all duration-500"
                        style={{ width: `${((paraIdx + 1) / total) * 100}%` }}
                      />
                    </div>

                    {/* Paragraph */}
                    <p className="text-sm sm:text-[15px] leading-[1.9] text-zinc-200 font-body text-justify">
                      {paragraphs[paraIdx]}
                    </p>

                    {/* Controls */}
                    <div className="pt-2 flex items-center justify-between">
                      <button
                        onClick={goPrev}
                        disabled={paraIdx === 0}
                        className="px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/[0.08] text-zinc-300 text-xs font-medium disabled:opacity-30 hover:bg-white/[0.1] hover:text-white transition-colors inline-flex items-center gap-1.5"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Back</span>
                      </button>

                      <button
                        onClick={toggleSpeak}
                        title={speaking ? "Stop narration" : "Listen to this paragraph"}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
                          speaking
                            ? "bg-rose-400/15 border-rose-400/40 text-rose-300"
                            : "bg-white/[0.06] border-white/[0.08] text-zinc-300 hover:bg-white/[0.1] hover:text-white"
                        }`}
                      >
                        {speaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        <span>{speaking ? "Stop" : "Listen"}</span>
                      </button>

                      <button
                        onClick={goNext}
                        className="px-4 py-1.5 rounded-lg bg-white text-zinc-950 font-semibold text-xs hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{paraIdx + 1 < total ? "Next Page" : "End Preview"}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                ) : (
                  /* Finished State */
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-5 py-10">
                    <div className="text-4xl">{readerStory.coverEmoji}</div>
                    <div className="space-y-1.5 max-w-sm">
                      <h3 className="text-lg font-bold text-white font-heading inline-flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-rose-400" />
                        <span>End of preview</span>
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        <span className="text-zinc-200 font-medium">{readerStory.titleMalayalam}</span> has {readerStory.chapters} chapters and takes about {readerStory.readTime} minutes. Continue inside the app — free, offline, no ads mid-chapter.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      <a
                        href="#download"
                        onClick={() => sounds.playChime()}
                        className="px-4 py-2 rounded-lg bg-white text-zinc-950 font-semibold text-xs hover:bg-zinc-200 transition-colors"
                      >
                        Continue in App
                      </a>
                      <button
                        onClick={restartReader}
                        className="px-4 py-2 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-semibold transition-colors"
                      >
                        Read Preview Again
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom meta strip */}
              <div className="px-4 py-2.5 bg-black/40 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-zinc-500 font-mono">
                <span>{readerStory.chapters} chapters • {readerStory.readTime} min read</span>
                <span className="text-rose-400/90">♥ {readerStory.readers} readers</span>
              </div>

            </div>
          )}

          {/* TAB 2: MOODS */}
          {activeTab === "moods" && (
            <div className="p-4 sm:p-6 min-h-[520px]">
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-mono">
                    Pick today's mood
                  </span>
                  <h3 className="text-lg font-bold text-white font-heading">
                    What are we feeling tonight?
                  </h3>
                </div>

                {/* Mood chips */}
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setMood("all");
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      mood === "all"
                        ? "bg-rose-400 text-zinc-950 font-bold"
                        : "bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]"
                    }`}
                  >
                    ✨ Everything
                  </button>
                  {GENRES.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        sounds.playPop();
                        setMood(g.id);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        mood === g.id
                          ? "bg-rose-400 text-zinc-950 font-bold"
                          : "bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08]"
                      }`}
                    >
                      <span>{g.emoji}</span> {g.label}
                    </button>
                  ))}
                </div>

                {/* Recommendations */}
                <div className="space-y-2.5">
                  {moodStories.slice(0, 4).map((s) => (
                    <div
                      key={s.id}
                      className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:border-rose-400/30 transition-colors flex items-center gap-3.5"
                    >
                      <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${s.coverGradient} border border-white/[0.08] flex items-center justify-center text-lg shrink-0`}>
                        {s.coverEmoji}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white truncate">{s.titleMalayalam}</h4>
                          {s.trending && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 font-mono uppercase shrink-0">Hot</span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-500 truncate">{s.tagline}</p>
                      </div>
                      <div className="text-[10px] text-zinc-500 font-mono text-right shrink-0">
                        <div>{s.chapters} ch</div>
                        <div>{s.readTime} min</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: LIBRARY */}
          {activeTab === "library" && (
            <div className="p-4 sm:p-6 min-h-[520px]">
              <div className="space-y-4">

                {/* Search */}
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search stories, authors, moods..."
                    className="w-full bg-white/[0.04] border border-white/[0.08] focus:border-rose-400/50 rounded-xl pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
                  />
                </div>

                {/* Genre filters */}
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setLibraryFilter("all");
                    }}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all ${
                      libraryFilter === "all"
                        ? "bg-white text-zinc-950 font-bold"
                        : "bg-white/[0.04] text-zinc-400 hover:text-white"
                    }`}
                  >
                    All
                  </button>
                  {GENRES.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        sounds.playPop();
                        setLibraryFilter(g.id);
                      }}
                      className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all ${
                        libraryFilter === g.id
                          ? "bg-white text-zinc-950 font-bold"
                          : "bg-white/[0.04] text-zinc-400 hover:text-white"
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>

                {/* Story Grid */}
                {libraryStories.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {libraryStories.map((s: Story) => (
                      <div
                        key={s.id}
                        className="p-4 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:border-rose-400/30 transition-colors flex gap-3"
                      >
                        <div className={`w-12 h-14 rounded-lg bg-gradient-to-br ${s.coverGradient} border border-white/[0.08] flex items-center justify-center text-xl shrink-0`}>
                          {s.coverEmoji}
                        </div>
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-white truncate">{s.titleMalayalam}</h4>
                            {s.trending && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 font-mono uppercase shrink-0">Hot</span>
                            )}
                          </div>
                          <div className="text-[11px] text-zinc-500 font-mono">
                            {s.genreLabel} • {s.author}
                          </div>
                          <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{s.tagline}</p>
                          <div className="text-[10px] text-zinc-600 font-mono pt-0.5">
                            {s.chapters} chapters • {s.readTime} min • ♥ {s.readers}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-16 text-center space-y-2">
                    <div className="text-3xl">🍂</div>
                    <p className="text-sm text-zinc-400">No stories match that search yet.</p>
                    <button
                      onClick={() => {
                        sounds.playPop();
                        setSearch("");
                        setLibraryFilter("all");
                      }}
                      className="text-xs text-rose-400 hover:text-rose-300 font-semibold"
                    >
                      Clear filters
                    </button>
                  </div>
                )}

                <div className="pt-2 text-center text-xs text-zinc-500 font-mono">
                  {libraryStories.length} of {STORIES.length} stories shown • 120+ in the full library
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
