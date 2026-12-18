"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Menu, Terminal, X } from "lucide-react";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Featured" },
  { id: "other-projects", label: "Other" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);

      if (y < 220) {
        setActiveId("home");
        return;
      }

      const distances = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, dist: Number.POSITIVE_INFINITY };
        return {
          id: item.id,
          dist: Math.abs(el.getBoundingClientRect().top - 150),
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
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Top Workspace Scroll Progress Line */}
        <div className="h-[2px] w-full bg-white/[0.04]">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400 transition-[width] duration-75"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary Navigation"
            className={cn(
              "flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300",
              scrolled
                ? "workspace-card bg-[#070a12]/90 backdrop-blur-xl shadow-2xl"
                : "border border-transparent bg-transparent"
            )}
          >
            {/* Brand + Workspace Path */}
            <a
              href="#home"
              className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs font-bold text-cyan-300 transition-transform group-hover:scale-105">
                VM
              </span>
              <div className="hidden sm:flex items-center gap-1.5 font-mono text-xs">
                <span className="font-semibold text-white">venkatesh</span>
                <span className="text-slate-600">/</span>
                <span className="text-cyan-400">{activeId}</span>
              </div>
            </a>

            {/* Desktop Links */}
            <ul className="hidden xl:flex items-center gap-0.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-1">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={cn(
                        "relative rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
                        active
                          ? "text-white"
                          : "text-slate-400 hover:text-slate-100"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="workspace-nav-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 -z-10 rounded-lg border border-cyan-400/30 bg-cyan-400/10"
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right Utility Actions */}
            <div className="hidden lg:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open quick navigation palette"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                <Command className="h-3 w-3 text-cyan-400" />
                <span>Jump</span>
                <kbd className="rounded bg-white/10 px-1 text-[10px] text-slate-400">
                  Ctrl+K
                </kbd>
              </button>
              <ResumeButton variant="compact" />
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </nav>

          {/* Mobile / Tablet Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="workspace-card mt-2 rounded-2xl p-3 xl:hidden"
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
                            ? "bg-cyan-400/15 text-cyan-300 border border-cyan-400/30"
                            : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-3">
                  <ResumeButton variant="compact" />
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-950"
                  >
                    Contact Me
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Command Palette Quick Jump */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[85] flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Workspace quick navigation"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              onClick={(e) => e.stopPropagation()}
              className="workspace-card w-full max-w-md overflow-hidden rounded-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Workspace Navigator</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className="rounded p-1 text-slate-400 hover:text-white"
                  aria-label="Close palette"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-1 p-2">
                {NAV_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-slate-200 transition-colors hover:bg-cyan-400/10 hover:text-white"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-slate-500">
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
