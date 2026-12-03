"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Globe, Layers, Zap } from "lucide-react";
import { ABOUT_STATS, DEVELOPER } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CAPABILITIES = [
  {
    icon: Zap,
    title: "Real-Time FinTech & Crypto Systems",
    text: "Built Spot & Futures trading interfaces, order books, and live ticker feeds powered by WebSockets and REST APIs.",
    color: "text-sky-400",
    border: "border-sky-500/25",
    bg: "bg-sky-500/10",
  },
  {
    icon: Layers,
    title: "End-to-End Full Stack Delivery",
    text: "Seamless execution across React/Next.js frontends, Laravel/Node.js backends, and MySQL/MongoDB persistence.",
    color: "text-violet-400",
    border: "border-violet-500/25",
    bg: "bg-violet-500/10",
  },
  {
    icon: Globe,
    title: "API Integration & Automation",
    text: "Connecting third-party exchange feeds, authentication flows, Telegram Mini Apps, and automated trading modules.",
    color: "text-emerald-400",
    border: "border-emerald-500/25",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Cpu,
    title: "Performance & Responsive Craft",
    text: "Pixel-accurate layouts engineered for speed, fluid state transitions, and crisp usability across every screen size.",
    color: "text-blue-400",
    border: "border-blue-500/25",
    bg: "bg-blue-500/10",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Scalable Web Systems with"
          highlight="FinTech Precision"
          description={DEVELOPER.intro}
        />

        {/* Animated Statistics Strip */}
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {ABOUT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-6"
            >
              <div
                className={`absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl ${
                  stat.accent === "blue"
                    ? "bg-blue-500/20"
                    : stat.accent === "violet"
                      ? "bg-violet-500/20"
                      : "bg-emerald-500/20"
                }`}
              />
              <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 font-display text-base font-semibold text-sky-300">
                {stat.label}
              </p>
              <p className="mt-1.5 text-sm text-slate-400">{stat.sublabel}</p>
            </motion.div>
          ))}
        </div>

        {/* Core Focus Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-panel glass-panel-hover flex items-start gap-4 rounded-2xl p-6"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${item.border} ${item.bg}`}
                >
                  <Icon className={`h-5 w-5 ${item.color}`} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {item.text}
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
