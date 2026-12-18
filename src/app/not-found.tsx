import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#16253a] px-4 text-center">
      <div className="bg-atelier-dark-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="atelier-dark-panel relative z-10 max-w-lg rounded-2xl p-8 sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-teal-300/40 bg-[#101b2d] text-teal-300">
          <Terminal className="h-7 w-7" />
        </div>

        <p className="mt-6 font-mono text-xs uppercase tracking-[0.28em] text-teal-300">
          404 · Route Not Found
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
          Path Unresolved
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          The requested page does not exist in this portfolio. Return to the
          main developer overview.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-300 px-6 py-3 text-sm font-semibold text-[#101b2d] transition-colors hover:bg-teal-200"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
