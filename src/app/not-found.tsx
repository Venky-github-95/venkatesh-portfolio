import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0c0d10] px-4 text-center">
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="editorial-panel relative z-10 max-w-lg rounded-2xl p-8 sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-[#c8f560]/35 bg-[#0c0d10] text-[#c8f560]">
          <Terminal className="h-7 w-7" />
        </div>

        <p className="mt-6 font-mono text-xs uppercase tracking-[0.28em] text-[#c8f560]">
          404 · Route Not Found
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#f3efe6] sm:text-5xl">
          Path Unresolved
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          The requested path does not exist in this portfolio workspace. Return
          to the main engineering overview.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#c8f560] px-6 py-3 text-sm font-semibold text-[#0c0d10] transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
