"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, CheckCircle2, FolderOpen, GraduationCap } from "lucide-react";
import {
  CERTIFICATIONS_AND_ACHIEVEMENTS,
  DEVELOPER,
  EDUCATION,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type DossierTab = "overview" | "focus" | "education" | "credentials";

const DOSSIER_TABS = [
  { id: "overview" as const, label: "01 · Identity", icon: FolderOpen },
  { id: "focus" as const, label: "02 · Core Focus", icon: Briefcase },
  { id: "education" as const, label: "03 · Education", icon: GraduationCap },
  { id: "credentials" as const, label: "04 · Honors & Certs", icon: Award },
];

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<DossierTab>("overview");

  return (
    <section
      id="about"
      className="relative z-10 border-t border-stone-300 bg-[#f3f1ea] py-20 text-[#101714] sm:py-24"
    >
      <div className="bg-stone-grid pointer-events-none absolute inset-0 opacity-85" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            eyebrow="Interactive Profile Dossier"
            title="Engineering Experience &"
            accent="Verified Background"
            description="Select a dossier folder below to explore my background, development focus, academic credentials, and honors."
            tone="light"
          />

          <div
            role="tablist"
            aria-label="About dossier folders"
            className="flex flex-wrap gap-2"
          >
            {DOSSIER_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-xs font-semibold transition-colors",
                    active
                      ? "border-[#101714] bg-[#101714] text-[#3ee07f]"
                      : "border-stone-300 bg-white text-[#47544d] hover:border-[#15803d] hover:text-[#15803d]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeTab}
          initial={{ y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.22 }}
          className="stone-card mt-8 rounded-3xl p-6 sm:p-8"
        >
          {activeTab === "overview" && (
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-7">
                <span className="inline-block rounded-full bg-[#eae6da] px-3 py-1 font-mono text-[11px] font-semibold text-[#15803d]">
                  DEVELOPER SUMMARY · ~1.5 YEARS EXPERIENCE
                </span>
                <p className="font-display text-xl font-bold leading-snug text-[#101714] sm:text-2xl">
                  {DEVELOPER.professionalSummary}
                </p>
                <p className="text-sm leading-relaxed text-[#47544d]">
                  Based in {DEVELOPER.location}, focused on writing reliable UI architectures, synchronized WebSocket experiences, and atomic database workflows across FinTech and independent MERN/PHP applications.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                {[
                  { k: "Total Experience", v: DEVELOPER.experienceYears },
                  { k: "Previous Employer", v: DEVELOPER.company },
                  { k: "Employment Dates", v: DEVELOPER.employmentPeriod },
                  { k: "OKR Recognition", v: "Q4 2025 Winner" },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="rounded-2xl border border-stone-200 bg-[#f3f1ea] p-4"
                  >
                    <p className="font-mono text-[10px] uppercase text-[#47544d]">
                      {stat.k}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-[#101714]">
                      {stat.v}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "focus" && (
            <div className="sibling-dim-group grid gap-4 sm:grid-cols-2">
              {DEVELOPER.aboutHighlights.map((highlight, idx) => (
                <div
                  key={highlight}
                  className="sibling-dim-item flex items-start gap-3 rounded-2xl border border-stone-200 bg-[#f3f1ea] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803d]" />
                  <div>
                    <span className="font-mono text-[10px] uppercase text-[#b45309]">
                      Focus 0{idx + 1}
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-[#101714]">
                      {highlight}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "education" && (
            <div className="sibling-dim-group divide-y divide-stone-200">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="sibling-dim-item flex flex-col justify-between gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#101714]">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-[#47544d]">{edu.institution}</p>
                    {edu.highlight && (
                      <p className="mt-1 font-mono text-[11px] font-medium text-[#15803d]">
                        {edu.highlight}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5 font-mono text-xs">
                    <span className="rounded-full bg-[#101714] px-3 py-1 font-semibold text-[#3ee07f]">
                      {edu.score}
                    </span>
                    <span className="rounded-full border border-stone-300 bg-[#f3f1ea] px-3 py-1 text-[#101714]">
                      {edu.period}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "credentials" && (
            <div className="sibling-dim-group grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS_AND_ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="sibling-dim-item rounded-2xl border border-stone-200 bg-[#f3f1ea] p-4"
                >
                  <span
                    className={cn(
                      "inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold",
                      item.kind === "Achievement"
                        ? "bg-[#e89b3c]/25 text-[#b45309]"
                        : "bg-[#101714] text-[#3ee07f]"
                    )}
                  >
                    {item.badge}
                  </span>
                  <h3 className="mt-2.5 font-display text-sm font-bold leading-snug text-[#101714]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#47544d]">
                    {item.detail}
                  </p>
                  <p className="mt-2 font-mono text-[10px] font-semibold text-[#15803d]">
                    {item.issuer}
                  </p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
