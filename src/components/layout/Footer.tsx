"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/TechLogos";

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-white/[0.08] bg-[#0a0b0e] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#c8f560]/35 bg-[#13151b] font-mono text-xs font-bold text-[#c8f560]">
              VM
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-[#f3efe6]">
                {DEVELOPER.name}
              </p>
              <p className="font-mono text-[11px] text-zinc-400">
                {DEVELOPER.role} · {DEVELOPER.company}
              </p>
            </div>
          </div>

          <p className="font-mono text-[11px] text-zinc-500">
            Next.js · TypeScript · Tailwind CSS · GSAP · Framer Motion
          </p>

          <div className="flex items-center gap-2.5">
            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#13151b] text-zinc-400 transition-colors hover:border-[#c8f560]/50 hover:text-[#c8f560]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#13151b] text-zinc-400 transition-colors hover:border-[#c8f560]/50 hover:text-[#c8f560]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${DEVELOPER.email}`}
              aria-label="Email Venkatesh M"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#13151b] text-zinc-400 transition-colors hover:border-[#c8f560]/50 hover:text-[#c8f560]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-[#c8f560]/40 bg-[#13151b]/95 text-[#c8f560] shadow-lg backdrop-blur-md transition-colors hover:bg-[#c8f560] hover:text-[#0c0d10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8f560]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
