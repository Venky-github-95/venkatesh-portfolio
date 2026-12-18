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
      className="relative border-t border-slate-700/40 bg-[#0c1829] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Certifications & Achievements"
          title="Honors, Mentorship &"
          accent="Verified Credentials"
          description="Recognitions from my resume including Q4 2025 OKR Winner, Technical Mentor at GDG Madurai BUILD WITH AI 2025, and Claude Academy & IIT certifications."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS_AND_ACHIEVEMENTS.map((item, idx) => {
            const isAchievement = item.kind === "Achievement";
            return (
              <motion.div
                key={item.title}
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="navy-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-sky-400/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isAchievement
                          ? "border-amber-400/40 bg-amber-400/15 text-amber-300"
                          : "border-sky-400/35 bg-sky-400/15 text-sky-300"
                      }`}
                    >
                      {isAchievement ? (
                        <Trophy className="h-5 w-5" />
                      ) : (
                        <Award className="h-5 w-5" />
                      )}
                    </span>

                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        isAchievement
                          ? "border-amber-400/35 bg-amber-400/10 text-amber-200"
                          : "border-teal-400/35 bg-teal-400/10 text-teal-200"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-600/35 pt-3">
                  <p className="font-mono text-xs text-sky-300">{item.issuer}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
