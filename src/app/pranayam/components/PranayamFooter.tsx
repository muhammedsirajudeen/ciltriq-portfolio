"use client";

import Link from "next/link";
import { sounds } from "../utils/soundEffects";

export function PranayamFooter() {
  return (
    <footer className="border-t border-white/[0.06] py-10 bg-[#0a0709] text-zinc-500 text-xs">
      <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Brand & Line */}
        <div className="flex items-center gap-2">
          <Link
            href="/pranayam"
            onClick={() => sounds.playPop()}
            className="font-bold text-zinc-300 font-heading hover:text-white transition-colors"
          >
            pranayam.app
          </Link>
          <span>•</span>
          <span>Original Malayalam romance, written with care.</span>
        </div>

        {/* Links */}
        <div className="flex items-center flex-wrap gap-4 text-zinc-400">
          <Link
            href="/pranayam#experience"
            onClick={() => sounds.playPop()}
            className="hover:text-white transition-colors"
          >
            Reader
          </Link>
          <Link
            href="/pranayam#stories"
            onClick={() => sounds.playPop()}
            className="hover:text-white transition-colors"
          >
            Stories
          </Link>
          <Link
            href="/pranayam/privacy-policy"
            onClick={() => sounds.playPop()}
            className="hover:text-white transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/pranayam/terms-of-service"
            onClick={() => sounds.playPop()}
            className="hover:text-white transition-colors"
          >
            Terms of Service
          </Link>
          <Link
            href="/pranayam#download"
            onClick={() => sounds.playPop()}
            className="hover:text-white transition-colors"
          >
            Download
          </Link>
        </div>

      </div>
    </footer>
  );
}
