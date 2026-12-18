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
      <footer className="relative z-10 border-t border-[#a3b0a8]/15 bg-[#090e0c] py-9">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3ee07f]/40 bg-[#131c18] font-mono text-xs font-bold text-[#3ee07f]">
              VM
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-[#f3f1ea]">
                {DEVELOPER.name}
              </p>
              <p className="font-mono text-[11px] text-[#a3b0a8]">
                Full-Stack Web Developer · ~1.5 Years Experience
              </p>
            </div>
          </div>

          <p className="font-mono text-[11px] text-[#8a9991]">
            Next.js · TypeScript · Three.js · Framer Motion · Tailwind CSS
          </p>

          <div className="flex items-center gap-2.5">
            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#a3b0a8]/25 bg-[#131c18] text-[#d4ddd8] transition-colors hover:border-[#3ee07f] hover:text-[#3ee07f]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#a3b0a8]/25 bg-[#131c18] text-[#d4ddd8] transition-colors hover:border-[#3ee07f] hover:text-[#3ee07f]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${DEVELOPER.email}`}
              aria-label="Email Venkatesh M"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#a3b0a8]/25 bg-[#131c18] text-[#d4ddd8] transition-colors hover:border-[#e89b3c] hover:text-[#e89b3c]"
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
            className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[#3ee07f]/45 bg-[#131c18] text-[#3ee07f] shadow-lg transition-colors hover:bg-[#3ee07f] hover:text-[#0c1210]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
