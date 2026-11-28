"use client";

import { ArrowRight, Heart } from "lucide-react";
import { sounds } from "../utils/soundEffects";

export function PranayamHero() {
  return (
    <section id="hero" className="pt-32 pb-14 sm:pt-40 sm:pb-20 relative overflow-hidden">
      {/* Soft rose glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[320px] bg-rose-500/10 blur-[120px] rounded-full" />

      <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative">

        {/* Subtle Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-400">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
          <span>Malayalam Romantic Stories • Audio Narration</span>
          <span className="text-zinc-600">/</span>
          <span className="text-rose-400/90 font-mono">പ്രണയം</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] font-heading">
          Fall in love, one <br className="hidden sm:inline" />
          chapter at a time.
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto font-body font-normal leading-relaxed">
          Handpicked <span className="text-zinc-200 font-medium">Malayalam romance</span> — first loves, slow burns and second chances. Read offline, listen at night, and let the endings stay with you.
        </p>

        {/* Primary CTAs */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#experience"
            onClick={() => sounds.playPop()}
            className="px-5 py-2.5 rounded-lg bg-white text-zinc-950 font-semibold text-sm hover:bg-zinc-200 transition-colors inline-flex items-center gap-2"
          >
            <span>Start Reading</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#download"
            onClick={() => sounds.playPop()}
            className="px-5 py-2.5 rounded-lg bg-white/[0.06] text-zinc-300 font-medium text-sm hover:bg-white/[0.1] hover:text-white border border-white/[0.08] transition-colors"
          >
            Get the App
          </a>
        </div>

        {/* Micro stats */}
        <div className="pt-4 flex items-center justify-center gap-5 text-[11px] text-zinc-500 font-mono">
          <span className="inline-flex items-center gap-1.5">
            <Heart className="w-3 h-3 text-rose-400" />
            120+ original stories
          </span>
          <span className="text-zinc-700">•</span>
          <span>മലയാളത്തിൽ</span>
          <span className="text-zinc-700">•</span>
          <span>Free to read</span>
        </div>

      </div>
    </section>
  );
}
