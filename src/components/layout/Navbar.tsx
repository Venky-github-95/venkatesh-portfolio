"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Menu, Terminal, X } from "lucide-react";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contributions", label: "Work Items" },
  { id: "firefox-vip", label: "firefox.vip" },
  { id: "projects", label: "Personal" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Awards" },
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
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollRatio(total > 0 ? Math.min(1, y / total) : 0);

      if (y < 180) {
        setActiveId("hero");
        return;
      }

      const distances = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, dist: Number.POSITIVE_INFINITY };
        return {
          id: item.id,
          dist: Math.abs(el.getBoundingClientRect().top - 140),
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
        <div className="h-[2px] w-full bg-slate-900/30">
          <div
            className="h-full bg-gradient-to-r from-teal-300 via-sky-400 to-[#1a2ffb] transition-[width] duration-75"
            style={{ width: `${Math.round(scrollRatio * 100)}%` }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary Navigation"
            className={cn(
              "flex items-center justify-between rounded-full px-4 py-2 transition-all duration-300",
              scrolled
                ? "border border-slate-400/25 bg-[#0f1b2d]/92 backdrop-blur-xl shadow-2xl"
                : "border border-slate-400/15 bg-[#0f1b2d]/75 backdrop-blur-md"
            )}
          >
            <a
              href="#hero"
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-300 font-mono text-xs font-bold text-[#0f1b2d]">
                VM
              </span>
              <span className="hidden sm:inline font-mono text-xs text-slate-200">
                venkatesh
                <span className="hidden 2xl:inline text-slate-500"> / </span>
                <span className="hidden 2xl:inline text-teal-300">{activeId}</span>
              </span>
            </a>

            <div className="hidden xl:flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={cn(
                      "relative shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 font-mono text-[11px] transition-colors",
                      active
                        ? "text-[#0f1b2d] font-semibold"
                        : "text-slate-200 hover:text-white"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="live-pill-nav"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-teal-300"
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
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-500/35 bg-[#16253a] px-3 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-teal-300 hover:text-teal-300"
                aria-label="Open section navigator"
              >
                <Command className="h-3 w-3 text-teal-300" />
                <span>Jump</span>
                <kbd className="hidden 2xl:inline rounded bg-slate-800 px-1.5 text-[10px] text-slate-400">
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
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-500/35 bg-[#16253a] text-slate-100 xl:hidden"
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
                className="mt-2 rounded-2xl border border-slate-500/35 bg-[#081322] p-3 shadow-2xl xl:hidden"
              >
                <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "block rounded-xl px-3 py-2 font-mono text-xs transition-colors",
                          activeId === item.id
                            ? "bg-teal-300 font-semibold text-[#0f1b2d]"
                            : "text-slate-200 hover:bg-slate-800/60"
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-slate-700/60 pt-3">
                  <ResumeButton variant="compact" />
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full bg-teal-300 px-4 py-1.5 font-mono text-xs font-semibold text-[#0f1b2d]"
                  >
                    Contact
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[90] flex items-start justify-center bg-[#060f1a]/80 px-4 pt-24 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Quick section navigator"
          >
            <motion.div
              initial={{ scale: 0.96, y: -10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: -10 }}
              onClick={(e) => e.stopPropagation()}
              className="hud-panel w-full max-w-md overflow-hidden rounded-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-700/60 px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-200">
                  <Terminal className="h-3.5 w-3.5 text-teal-300" />
                  <span>Workspace Navigator</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  aria-label="Close navigator"
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-1 p-2">
                {NAV_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2 text-left text-sm text-slate-200 transition-colors hover:bg-teal-400/15 hover:text-teal-300"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {String(idx + 1).padStart(2, "0")} · #{item.id}
                    </span>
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
