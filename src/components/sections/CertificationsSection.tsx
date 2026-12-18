"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { CERTIFICATIONS_AND_ACHIEVEMENTS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative border-t border-slate-300/60 bg-[#f8fafc] py-24 text-[#14151a] sm:py-28"
    >
      <div className="bg-light-crosshair-grid pointer-events-none absolute inset-0 opacity-80" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Certifications & Achievements"
          title="Honors, Mentorship &"
          accent="Verified Credentials"
          description="Recognitions including Q4 2025 OKR Winner, Technical Mentor at GDG Madurai BUILD WITH AI 2025, Claude Academy, and IIT Spoken Tutorial certifications."
          tone="light"
        />

        <div className="sibling-dim-group mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS_AND_ACHIEVEMENTS.map((item, idx) => {
            const isAchievement = item.kind === "Achievement";
            return (
              <motion.div
                key={item.title}
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="sibling-dim-item editorial-light-card flex flex-col justify-between rounded-3xl p-6 hover:-translate-y-0.5 hover:border-[#1a2ffb]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        isAchievement
                          ? "bg-amber-100 text-amber-700"
                          : "bg-teal-100 text-[#0d9488]"
                      }`}
                    >
                      {isAchievement ? (
                        <Trophy className="h-5 w-5" />
                      ) : (
                        <Award className="h-5 w-5" />
                      )}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold ${
                        isAchievement
                          ? "bg-amber-100 text-amber-800"
                          : "bg-[#14151a] text-teal-300"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#14151a]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  <p className="font-mono text-xs font-semibold text-[#1a2ffb]">
                    {item.issuer}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
