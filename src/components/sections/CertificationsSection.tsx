"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import { CERTIFICATIONS, type CertificationRecord } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const GROUPS: Array<"All" | CertificationRecord["group"]> = [
  "All",
  "AI & Engineering",
  "Core Technical",
  "Internships & Workshops",
];

export function CertificationsSection() {
  const [group, setGroup] = useState<"All" | CertificationRecord["group"]>("All");

  const items =
    group === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.group === group);

  return (
    <section
      id="certifications"
      className="relative border-t border-white/[0.08] bg-[#101217] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="08"
            eyebrow="Certifications"
            title="Verified Learning &"
            accent="Credentials"
            description="Training across modern AI-assisted workflows, core web & version control tools, database foundations, and industry internships."
          />

          <div className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#0c0d10] p-1">
            {GROUPS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setGroup(item)}
                className={cn(
                  "rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors",
                  group === item
                    ? "bg-[#c8f560] font-semibold text-[#0c0d10]"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((cert, idx) => (
            <motion.div
              key={cert.title}
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="editorial-panel editorial-panel-hover flex flex-col justify-between rounded-xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c8f560]/30 bg-[#0c0d10] text-[#c8f560]">
                    <Award className="h-4 w-4" />
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400">
                    <BadgeCheck className="h-3.5 w-3.5 text-[#c8f560]" />
                    {cert.year ?? cert.group}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-[#f3efe6]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-4 border-t border-white/[0.07] pt-3">
                <p className="font-mono text-xs text-[#c8f560]">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
