import type { Metadata } from "next";
import Link from "next/link";
import { PranayamSubNavbar } from "../components/PranayamSubNavbar";
import { PranayamFooter } from "../components/PranayamFooter";
import { FileText, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Pranayam App",
  description:
    "Terms of service, content licence, fair reading guidelines, and disclaimers for Pranayam (പ്രണയം), the Malayalam romantic stories app.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function PranayamTermsPage() {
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
              <FileText className="w-3.5 h-3.5" />
              <span>Reading, Writing & Romance Guidelines</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white font-heading tracking-tight">
              Terms of Service
            </h1>
            <p className="text-zinc-400 text-sm">
              Effective Date: November 2026 • Pranayam (പ്രണയം)
            </p>
          </div>

          {/* Terms Document */}
          <div className="space-y-8 text-sm text-zinc-300 leading-relaxed font-body">

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                1. Acceptance of Terms
              </h2>
              <p className="text-zinc-400">
                By accessing or using Pranayam (via web, mobile, or embedded endpoints), you agree to be bound by these Terms of Service. If you disagree with any part of them, please close the chapter gently and stop using the app.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                2. Content Licence & Author Rights
              </h2>
              <p className="text-zinc-400">
                Every story on Pranayam is an original work owned by its author or licensed to us. Reading, bookmarking, and downloading stories <strong className="text-zinc-200">for personal, offline use</strong> is allowed. You must not:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-zinc-400">
                <li>Reproduce, republish, sell, or redistribute stories on other platforms.</li>
                <li>Remove author credits, watermarks, or attribution when sharing a link.</li>
                <li>Use automated scrapers or bots to extract the library in bulk.</li>
              </ul>
              <p className="text-zinc-400">
                Authors retain full copyright over their work. A licence to read is not a licence to publish.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                3. Age Guidance & Story Themes
              </h2>
              <p className="text-zinc-400">
                Pranayam is generally suitable for readers aged 13 and above. Stories that contain mature themes (strong language, intimate scenes, or heavy grief) are clearly labelled with a content note. Parental guidance is advised for younger readers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                4. Your Conduct as a Reader or Writer
              </h2>
              <p className="text-zinc-400">
                If you submit comments, reviews, or manuscripts, you must not post:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-zinc-400">
                <li>Hate speech, harassment, communal incitement, or targeted abuse of authors and readers.</li>
                <li>Obscene, plagiarised, or defamatory content that violates Indian law.</li>
                <li>Spam, promotional links, or malicious scripts against the service.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                5. Subscriptions, Stores & Credits
              </h2>
              <p className="text-zinc-400">
                Free stories stay free. Any premium coins, subscriptions, or in-app purchases are processed by Google Play or the Apple App Store, whose payment and refund rules apply. Store purchases are non-transferable between platforms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                6. Limitation of Liability
              </h2>
              <p className="text-zinc-400">
                Pranayam is provided for entertainment and reading pleasure. In no event shall the app, its authors, or its hosting infrastructure be held liable for emotional investment in fictional characters, lost sleep over a cliffhanger chapter, or real-life decisions made on the advice of a fictional lover. Stories and characters are works of fiction unless explicitly stated otherwise.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                7. Termination
              </h2>
              <p className="text-zinc-400">
                We may suspend or terminate accounts that violate these terms, misuse the platform, or harm the community, with notice where reasonably possible. You may delete your account and associated data at any time from settings.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                8. Governing Law & Jurisdiction
              </h2>
              <p className="text-zinc-400">
                These terms shall be governed by and construed in accordance with the laws of Kerala, India. Any dispute shall be settled before the competent courts in Kerala, or amicably resolved over a slow cup of chai and a longer conversation.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-white font-heading">
                9. Contact
              </h2>
              <p className="text-zinc-400">
                Questions about these terms? Write to us at
              </p>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-rose-400">
                legal@pranayam.app
              </div>
            </section>

          </div>

          {/* Quick Switch to Privacy */}
          <div className="pt-8 border-t border-white/[0.08] flex items-center justify-between">
            <span className="text-xs text-zinc-500">Curious about your data?</span>
            <Link
              href="/pranayam/privacy-policy"
              className="text-xs text-zinc-300 hover:text-white font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Read Privacy Policy</span>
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
