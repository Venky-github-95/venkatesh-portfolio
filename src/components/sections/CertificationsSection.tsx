"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative border-t border-white/[0.06] bg-[#080a11] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          eyebrow="Certifications"
          title="Verified Credentials &"
          highlight="Training"
          description="Certifications spanning AI engineering foundations, core web & version control tools, database training, and industry internships."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="workspace-card workspace-card-interactive flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <Award className="h-4 w-4" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    <BadgeCheck className="h-3 w-3" />
                    {cert.year ?? cert.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-white">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-4 border-t border-white/[0.06] pt-3">
                <p className="text-xs font-medium text-cyan-300">{cert.issuer}</p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                  {cert.category}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
