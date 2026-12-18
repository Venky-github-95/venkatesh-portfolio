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
    <motion.div
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl"
    >
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
        <span
          className={
            isLight
              ? "rounded bg-[#0a192f] px-2 py-0.5 font-semibold text-sky-300"
              : "rounded bg-sky-400/15 px-2 py-0.5 font-semibold text-sky-300"
          }
        >
          {index}
        </span>
        <span className={isLight ? "text-slate-600" : "text-teal-300"}>
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] ${
          isLight ? "text-[#0a192f]" : "text-white"
        }`}
      >
        {title}{" "}
        {accent && (
          <span className={isLight ? "text-[#0369a1]" : "text-sky-400"}>
            {accent}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-3.5 text-base leading-relaxed sm:text-[17px] ${
            isLight ? "text-slate-600" : "text-slate-300"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
