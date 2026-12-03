"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Verified Learning &"
          highlight="Certifications"
          description="Continuous learning across modern AI-assisted engineering workflows, frontend styling systems, and version control fundamentals."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      cert.accent === "violet"
                        ? "border-violet-500/35 bg-violet-500/15 text-violet-300"
                        : cert.accent === "emerald"
                          ? "border-emerald-500/35 bg-emerald-500/15 text-emerald-300"
                          : "border-blue-500/35 bg-blue-500/15 text-sky-300"
                    }`}
                  >
                    <Award className="h-5 w-5" />
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-[10px] text-slate-300">
                    <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                    Certified
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-5 border-t border-slate-800/80 pt-4">
                <p className="text-xs font-medium text-sky-300">{cert.issuer}</p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                  {cert.domain}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
