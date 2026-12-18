import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0c1210] px-4 text-center">
      <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="obsidian-card relative z-10 max-w-lg rounded-3xl p-8 sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#3ee07f]/40 bg-[#131c18] text-[#3ee07f]">
          <Terminal className="h-7 w-7" />
        </div>

        <p className="mt-6 font-mono text-xs uppercase tracking-[0.28em] text-[#3ee07f]">
          404 · Route Not Found
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#f3f1ea] sm:text-4xl">
          Path Unresolved
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#a3b0a8]">
          The requested page does not exist in this portfolio. Return to the main interactive experience.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#3ee07f] px-6 py-3 text-sm font-semibold text-[#0c1210] transition-colors hover:bg-[#5ce895]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
