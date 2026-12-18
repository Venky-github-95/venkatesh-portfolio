"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Compass, Menu, X } from "lucide-react";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "Dossier" },
  { id: "skills", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "crypto-tma", label: "Crypto & TMA" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [scrollRatio, setScrollRatio] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollRatio(total > 0 ? Math.min(1, y / total) : 0);

      if (y < 160) {
        setActiveId("hero");
        return;
      }

      const distances = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, dist: Number.POSITIVE_INFINITY };
        return {
          id: item.id,
          dist: Math.abs(el.getBoundingClientRect().top - 130),
        };
      });
      distances.sort((a, b) => a.dist - b.dist);
      if (distances[0]) setActiveId(distances[0].id);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const jumpTo = (id: string) => {
    setPaletteOpen(false);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="h-[2px] w-full bg-[#0c1210]/40">
          <div
            className="h-full bg-gradient-to-r from-[#3ee07f] to-[#e89b3c] transition-[width] duration-75"
            style={{ width: `${Math.round(scrollRatio * 100)}%` }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary Navigation"
            className={cn(
              "flex items-center justify-between rounded-full px-4 py-2 transition-all duration-300",
              scrolled
                ? "border border-[#3ee07f]/25 bg-[#0c1210]/94 backdrop-blur-xl shadow-2xl"
                : "border border-[#a3b0a8]/20 bg-[#0c1210]/80 backdrop-blur-md"
            )}
          >
            <a
              href="#hero"
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3ee07f]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3ee07f] font-mono text-xs font-bold text-[#0c1210]">
                VM
              </span>
              <span className="hidden sm:inline font-mono text-xs text-[#f3f1ea]">
                venkatesh
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={cn(
                      "relative shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[11px] transition-colors",
                      active
                        ? "text-[#0c1210] font-semibold"
                        : "text-[#d4ddd8] hover:text-[#3ee07f]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="obsidian-pill-nav"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#3ee07f]"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="hidden lg:flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#a3b0a8]/25 bg-[#131c18] px-3 py-1.5 font-mono text-[11px] text-[#f3f1ea] transition-colors hover:border-[#3ee07f] hover:text-[#3ee07f]"
                aria-label="Open section navigator"
              >
                <Command className="h-3 w-3 text-[#3ee07f]" />
                <span>Map</span>
                <kbd className="hidden xl:inline rounded bg-[#1d2b24] px-1.5 text-[10px] text-[#a3b0a8]">
                  Ctrl+K
                </kbd>
              </button>
              <ResumeButton variant="compact" />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#a3b0a8]/30 bg-[#131c18] text-[#f3f1ea] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </nav>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ y: -8 }}
                animate={{ y: 0 }}
                exit={{ y: -8 }}
                transition={{ duration: 0.18 }}
                className="mt-2 rounded-2xl border border-[#3ee07f]/30 bg-[#0c1210] p-3 shadow-2xl lg:hidden"
              >
                <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "block rounded-xl px-3 py-2 font-mono text-xs transition-colors",
                          activeId === item.id
                            ? "bg-[#3ee07f] font-semibold text-[#0c1210]"
                            : "text-[#f3f1ea] hover:bg-[#192420]"
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 border-t border-[#a3b0a8]/15 pt-2.5">
                  <ResumeButton variant="compact" className="w-full" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Bruno Simon-inspired Quick Teleport World Map Modal */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[90] flex items-start justify-center bg-[#070b0a]/80 px-4 pt-24 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Chapter quick-teleport map"
          >
            <motion.div
              initial={{ scale: 0.96, y: -8 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: -8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-2xl border border-[#3ee07f]/30 bg-[#0f1714] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#a3b0a8]/15 px-4 py-3 font-mono text-xs text-[#a3b0a8]">
                <span className="flex items-center gap-2 text-[#3ee07f]">
                  <Compass className="h-3.5 w-3.5" />
                  Quick Chapter Teleport
                </span>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className="rounded border border-[#a3b0a8]/25 px-1.5 py-0.5 text-[10px] hover:text-white"
                >
                  ESC
                </button>
              </div>
              <div className="divide-y divide-[#a3b0a8]/10 p-2">
                {NAV_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left font-mono text-xs text-[#f3f1ea] transition-colors hover:bg-[#3ee07f]/15 hover:text-[#3ee07f]"
                  >
                    <span>
                      0{idx + 1} · {item.label}
                    </span>
                    <span className="text-[10px] text-[#8a9991]">#{item.id}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
