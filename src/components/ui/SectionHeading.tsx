"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  description,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl"
    >
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
        <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 text-cyan-300">
          {index}
        </span>
        <span className="text-slate-400">{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
        {title}{" "}
        {highlight && (
          <span className="text-gradient-workspace">{highlight}</span>
        )}
      </h2>

      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-slate-400 sm:text-[17px]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
