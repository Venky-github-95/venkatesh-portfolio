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
    <div className="max-w-3xl">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
        <span
          className={
            isLight
              ? "rounded-full bg-[#14151a] px-2.5 py-0.5 font-semibold text-teal-300"
              : "rounded-full bg-teal-400/15 px-2.5 py-0.5 font-semibold text-teal-300"
          }
        >
          {index}
        </span>
        <span className="text-slate-400">+</span>
        <span
          className={
            isLight ? "font-semibold text-[#1a2ffb]" : "text-teal-200"
          }
        >
          {eyebrow}
        </span>
      </div>

      <div className="overflow-hidden">
        <motion.h2
          initial={{ y: "24%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.7rem] lg:leading-[1.1] ${
            isLight ? "text-[#14151a]" : "text-white"
          }`}
        >
          {title}{" "}
          {accent && (
            <span className={isLight ? "text-[#1a2ffb]" : "text-teal-300"}>
              {accent}
            </span>
          )}
        </motion.h2>
      </div>

      {description && (
        <p
          className={`mt-3.5 text-base leading-relaxed sm:text-[17px] ${
            isLight ? "text-slate-600" : "text-slate-300"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
