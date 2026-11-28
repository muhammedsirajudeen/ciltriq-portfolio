"use client";

import { useState } from "react";
import { PranayamNavbar } from "./components/PranayamNavbar";
import { PranayamHero } from "./components/PranayamHero";
import { PranayamStoryConsole } from "./components/PranayamStoryConsole";
import { PranayamStoriesMinimal } from "./components/PranayamStoriesMinimal";
import { PranayamDownloadMinimal } from "./components/PranayamDownloadMinimal";
import { PranayamFooter } from "./components/PranayamFooter";
import { sounds } from "./utils/soundEffects";

export function PranayamClientPage() {
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sounds.setSoundEnabled(next);
    if (next) sounds.playChime();
  };

  return (
    <div className="min-h-screen bg-[#0a0709] text-zinc-100 font-body antialiased selection:bg-rose-400 selection:text-zinc-950">
      {/* Minimal Header */}
      <PranayamNavbar soundEnabled={soundEnabled} onToggleSound={handleToggleSound} />

      {/* Main Flow: Hero -> Live Reader Console -> Stories -> Download */}
      <main>
        <PranayamHero />
        <PranayamStoryConsole />
        <PranayamStoriesMinimal />
        <PranayamDownloadMinimal />
      </main>

      {/* Minimal Footer */}
      <PranayamFooter />
    </div>
  );
}
