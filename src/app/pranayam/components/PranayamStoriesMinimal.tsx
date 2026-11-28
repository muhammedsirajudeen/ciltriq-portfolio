"use client";

import { STORIES } from "../utils/pranayamData";

export function PranayamStoriesMinimal() {
  const stories = STORIES.filter((s) => s.trending).slice(0, 4);

  return (
    <section id="stories" className="py-16 sm:py-24 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading">
            This Week's Beloved Stories
          </h2>
          <p className="text-zinc-400 text-sm">
            Written in Malayalam by indie authors, narrated with feeling, and updated every week.
          </p>
        </div>

        {/* 4 Clean Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stories.map((story) => (
            <div
              key={story.id}
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-rose-400/25 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${story.coverGradient} border border-white/[0.08] flex items-center justify-center text-lg`}>
                      {story.coverEmoji}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{story.titleMalayalam}</h3>
                      <div className="text-[11px] text-zinc-500">{story.author}</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono">
                    {story.genreLabel}
                  </span>
                </div>

                <p className="text-xs text-zinc-300 font-normal leading-relaxed">
                  “{story.tagline}”
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-white/[0.04] flex items-center justify-between text-[11px] text-zinc-500 font-mono">
                <span>{story.chapters} chapters • {story.readTime} min</span>
                <span className="text-rose-400/90">♥ {story.readers}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
