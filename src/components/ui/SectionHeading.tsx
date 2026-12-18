"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  tone?: "dark" | "light";
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  tone = "dark",
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div className="max-w-2xl">
      <div className="mb-2.5 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
        <span
          className={
            isLight
              ? "rounded-full bg-[#101714] px-2.5 py-0.5 font-semibold text-[#3ee07f]"
              : "rounded-full bg-[#3ee07f]/15 px-2.5 py-0.5 font-semibold text-[#3ee07f]"
          }
        >
          {index}
        </span>
        <span className={isLight ? "text-stone-400" : "text-[#47544d]"}>/</span>
        <span
          className={
            isLight ? "font-semibold text-[#15803d]" : "text-[#e89b3c]"
          }
        >
          {eyebrow}
        </span>
      </div>

      <div className="overflow-hidden">
        <motion.h2
          initial={{ y: "22%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-[2.15rem] lg:leading-[1.15] ${
            isLight ? "text-[#101714]" : "text-[#f3f1ea]"
          }`}
        >
          {title}{" "}
          {accent && (
            <span className={isLight ? "text-[#15803d]" : "text-[#3ee07f]"}>
              {accent}
            </span>
          )}
        </motion.h2>
      </div>

      {description && (
        <p
          className={`mt-2.5 text-sm leading-relaxed sm:text-[15px] ${
            isLight ? "text-[#47544d]" : "text-[#a3b0a8]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
