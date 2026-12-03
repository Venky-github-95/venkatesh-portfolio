import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#040711] px-4 text-center">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="glass-panel relative z-10 max-w-lg rounded-3xl p-8 sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/35 bg-blue-500/10 text-sky-400">
          <Terminal className="h-7 w-7" />
        </div>

        <p className="mt-6 font-mono text-xs uppercase tracking-[0.28em] text-sky-400">
          Error 404 · Route Not Found
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
          Signal Lost
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          The page or route you requested does not exist on this portfolio. Let&apos;s
          return to the main engineering overview.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:shadow-blue-500/40"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
