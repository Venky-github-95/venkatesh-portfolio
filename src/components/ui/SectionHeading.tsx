"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl"
    >
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
        <span className="text-[#c8f560]">[{index}]</span>
        <span className="h-px w-8 bg-white/15" />
        <span className="text-zinc-400">{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-[#f3efe6] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}{" "}
        {accent && <span className="text-[#c8f560]">{accent}</span>}
      </h2>

      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-zinc-400 sm:text-[17px]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
