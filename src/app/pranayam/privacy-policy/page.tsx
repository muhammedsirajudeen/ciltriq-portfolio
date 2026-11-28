import type { Metadata } from "next";
import Link from "next/link";
import { PranayamSubNavbar } from "../components/PranayamSubNavbar";
import { PranayamFooter } from "../components/PranayamFooter";
import { ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Pranayam App",
  description:
    "Privacy policy and data governance practices for Pranayam (പ്രണയം), the Malayalam romantic stories app. Zero data selling, on-device reading history, and reader-first privacy.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function PranayamPrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#0a0709] text-zinc-100 font-body antialiased selection:bg-rose-400 selection:text-zinc-950 flex flex-col justify-between">
      {/* Nested Navbar */}
      <PranayamSubNavbar />

      {/* Main Content */}
      <main className="pt-28 pb-20 sm:pt-36 sm:pb-24 flex-1">
        <div className="max-w-3xl mx-auto px-6 space-y-10">

          {/* Header */}
          <div className="space-y-3 pb-8 border-b border-white/[0.08]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Reader-First • Zero Data Selling</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white font-heading tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-zinc-400 text-sm">
              Effective Date: November 2026 • Pranayam (പ്രണയം)
            </p>
          </div>

          {/* Policy Document */}
          <div className="space-y-8 text-sm text-zinc-300 leading-relaxed font-body">

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                1. Our Core Privacy Philosophy
              </h2>
              <p className="text-zinc-400">
                Reading is a private act. Which story you opened at midnight, what you searched for, and how far you read is nobody's business but yours. Pranayam never sells personal information, never trains public models on your private notes or bookmarks, and never shares identifiable reading activity with advertising networks.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                2. Information We Do Not Collect
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-zinc-400">
                <li>
                  <strong className="text-zinc-200">Your Reading History on Our Servers:</strong> Stories you open, bookmarks, highlights, and search queries stay on your device. This data is used only to sync your own progress across your own signed-in devices — never for profiling or ad targeting.
                </li>
                <li>
                  <strong className="text-zinc-200">Microphone Recordings:</strong> The optional audio narration feature uses your device's text-to-speech engine. We never record, upload, or store your voice.
                </li>
                <li>
                  <strong className="text-zinc-200">Contacts, Location & Government IDs:</strong> Browsing and reading Pranayam requires none of these. We do not access your contact list or precise location.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                3. On-Device Storage & Reading Progress
              </h2>
              <p className="text-zinc-400">
                To remember your place in a chapter, your font and theme preferences, and your downloaded stories, Pranayam stores minimal state locally using standard <code className="text-rose-400 font-mono text-xs">LocalStorage</code> / <code className="text-rose-400 font-mono text-xs">IndexedDB</code> on web and local app storage on mobile. You can erase all of it at any time from app settings, or by clearing your browser data.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                4. Accounts & Notifications
              </h2>
              <p className="text-zinc-400">
                An account is optional. If you create one (email or sign-in provider), we store only your email address and auth token so sync can work. Chapter-update notifications are strictly opt-in and can be turned off at any time from your device settings or your profile.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                5. Anonymous Diagnostics & Server Health
              </h2>
              <p className="text-zinc-400">
                We may collect aggregated, non-personally identifiable diagnostics (such as crash counts, load times, and failed download counts) to keep the library fast and stable. These metrics are strictly aggregated and cannot be traced back to individual readers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                6. Third-Party App Store Platforms
              </h2>
              <p className="text-zinc-400">
                When installing Pranayam through Google Play or the Apple App Store, their platform-specific terms and privacy practices govern the transaction. We do not embed covert advertising SDKs or cross-app tracking trackers within the app.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                7. Children's Privacy
              </h2>
              <p className="text-zinc-400">
                Some stories carry mature themes and are labelled accordingly. Pranayam is not directed at children under 13, and we do not knowingly collect personal data from them. Parents can use device-level parental controls to manage access.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                8. Contact Our Privacy Desk
              </h2>
              <p className="text-zinc-400">
                Questions about this document, or want to verify data erasure procedures? Reach us at:
              </p>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-rose-400">
                privacy@pranayam.app
              </div>
            </section>

          </div>

          {/* Quick Switch to Terms */}
          <div className="pt-8 border-t border-white/[0.08] flex items-center justify-between">
            <span className="text-xs text-zinc-500">Need legal details?</span>
            <Link
              href="/pranayam/terms-of-service"
              className="text-xs text-zinc-300 hover:text-white font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Read Terms of Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </main>

      {/* Footer */}
      <PranayamFooter />
    </div>
  );
}
