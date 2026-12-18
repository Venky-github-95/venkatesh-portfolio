"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Menu, Terminal, X } from "lucide-react";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Expertise" },
  { id: "firefox-vip", label: "firefox.vip" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Featured" },
  { id: "archive", label: "Archive" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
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

      if (y < 220) {
        setActiveId("home");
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
        {/* Hairline Scroll Progress */}
        <div className="h-[2px] w-full bg-white/[0.04]">
          <div
            className="h-full bg-[#c8f560] transition-[width] duration-75"
            style={{ width: `${Math.round(scrollRatio * 100)}%` }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary Navigation"
            className={cn(
              "flex items-center justify-between rounded-xl px-4 py-2.5 transition-all duration-300",
              scrolled
                ? "border border-white/10 bg-[#0c0d10]/90 backdrop-blur-xl shadow-2xl"
                : "border border-transparent bg-transparent"
            )}
          >
            <a
              href="#home"
              className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8f560]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#c8f560]/40 bg-[#13151b] font-mono text-xs font-bold text-[#c8f560]">
                VM
              </span>
              <span className="hidden sm:inline font-mono text-xs text-zinc-400">
                venkatesh.m <span className="text-zinc-600">/</span>{" "}
                <span className="text-[#f3efe6]">{activeId}</span>
              </span>
            </a>

            <div className="hidden xl:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={cn(
                      "relative rounded-lg px-2.5 py-1.5 font-mono text-[11px] transition-colors",
                      active
                        ? "text-[#0c0d10]"
                        : "text-zinc-400 hover:text-[#f3efe6]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-chip"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-lg bg-[#c8f560]"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#13151b] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-[#c8f560]/50 hover:text-[#c8f560]"
                aria-label="Open command navigation"
              >
                <Command className="h-3 w-3 text-[#c8f560]" />
                <span>Index</span>
                <kbd className="rounded bg-white/10 px-1 text-[10px] text-zinc-400">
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
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#13151b] text-[#f3efe6] xl:hidden"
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
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="editorial-panel mt-2 rounded-xl p-3 xl:hidden"
              >
                <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "block rounded-lg px-3 py-2 font-mono text-xs transition-colors",
                          activeId === item.id
                            ? "bg-[#c8f560] font-semibold text-[#0c0d10]"
                            : "text-zinc-300 hover:bg-white/[0.04]"
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-3">
                  <ResumeButton variant="compact" />
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg bg-[#c8f560] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0c0d10]"
                  >
                    Contact
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Command Index Modal */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[90] flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Quick section jump"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-panel w-full max-w-md overflow-hidden rounded-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
                  <Terminal className="h-3.5 w-3.5 text-[#c8f560]" />
                  <span>Navigation Index</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  aria-label="Close index"
                  className="text-zinc-400 hover:text-white"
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
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-zinc-200 transition-colors hover:bg-[#c8f560]/10 hover:text-[#c8f560]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      0{idx + 1} · #{item.id}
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
