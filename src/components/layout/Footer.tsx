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
      <footer className="border-t border-slate-700/50 bg-[#0b1824] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-400/40 bg-[#101b2d] font-mono text-xs font-bold text-teal-300">
              VM
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-white">
                {DEVELOPER.name}
              </p>
              <p className="font-mono text-[11px] text-slate-300">
                Full-Stack Web Developer · ~1.5 Years Experience
              </p>
            </div>
          </div>

          <p className="font-mono text-[11px] text-slate-400">
            Next.js · TypeScript · Tailwind CSS · GSAP · Lenis · Framer Motion
          </p>

          <div className="flex items-center gap-2.5">
            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-600/50 bg-[#101b2d] text-slate-300 transition-colors hover:border-teal-300 hover:text-teal-300"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-600/50 bg-[#101b2d] text-slate-300 transition-colors hover:border-teal-300 hover:text-teal-300"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${DEVELOPER.email}`}
              aria-label="Email Venkatesh M"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-600/50 bg-[#101b2d] text-slate-300 transition-colors hover:border-sky-300 hover:text-sky-300"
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
            initial={{ scale: 0.85, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-teal-300/50 bg-[#101b2d] text-teal-300 shadow-lg transition-colors hover:bg-teal-300 hover:text-[#101b2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
