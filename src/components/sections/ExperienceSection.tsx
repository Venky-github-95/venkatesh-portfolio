"use client";

import React, { useEffect, useRef, useState } from "react";
import { Briefcase, Calendar, CheckCircle2, ChevronDown } from "lucide-react";
import { WORK_EXPERIENCE } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [showInternships, setShowInternships] = useState(true);
  const [primary, ...internships] = WORK_EXPERIENCE;

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    (async () => {
      const gsapModule = await import("gsap");
      const scrollModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      gsap.registerPlugin(scrollModule.ScrollTrigger);

      if (!sectionRef.current) return;
      ctx = gsap.context(() => {
        gsap.from(".exp-step", {
          x: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      }, sectionRef);
    })();

    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative border-t border-white/[0.08] bg-[#101217] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Professional Experience"
          title="FinTech & Cryptocurrency"
          accent="Engineering Timeline"
          description="Production full-stack engineering across cryptocurrency exchange systems, automated trading workflows, and real-time dashboards."
        />

        {/* Sticky Split Experience Layout */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Sticky Left Column — Company & Duration */}
          <div className="lg:col-span-5">
            <div className="editorial-panel lg:sticky lg:top-24 rounded-2xl p-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#c8f560] px-2.5 py-1 font-semibold text-[#0c0d10]">
                  <Briefcase className="h-3.5 w-3.5" />
                  {primary.company}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-1 text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-[#c8f560]" />
                  {primary.period}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#f3efe6]">
                {primary.role}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-amber-300">
                {primary.domain}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {primary.overview}
              </p>

              <div className="mt-5 border-t border-white/[0.08] pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Platforms &amp; Systems Worked On
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {primary.platforms.map((plat) => (
                    <li
                      key={plat}
                      className="font-mono text-xs text-[#f3efe6]"
                    >
                      → {plat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                {primary.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-white/10 bg-[#0c0d10] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Progressive Contributions + Earlier Internships */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Verified Engineering Contributions
              </p>
              {primary.contributions.map((item, idx) => (
                <div
                  key={item}
                  className="exp-step editorial-panel flex items-start gap-3.5 rounded-xl p-4 sm:p-5"
                >
                  <span className="mt-0.5 font-mono text-xs text-[#c8f560]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-zinc-200">{item}</p>
                </div>
              ))}
            </div>

            {/* Earlier Internships Accordion */}
            <div className="editorial-panel rounded-2xl p-5">
              <button
                type="button"
                onClick={() => setShowInternships((prev) => !prev)}
                aria-expanded={showInternships}
                className="flex w-full items-center justify-between text-left"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Prior Foundation (2021 – 2025)
                  </p>
                  <h4 className="mt-0.5 font-display text-lg font-bold text-[#f3efe6]">
                    Earlier Web Development Internships
                  </h4>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-[#c8f560] transition-transform ${
                    showInternships ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showInternships && (
                <div className="mt-5 space-y-4 border-t border-white/[0.08] pt-5">
                  {internships.map((intern) => (
                    <div
                      key={`${intern.company}-${intern.period}`}
                      className="rounded-xl border border-white/[0.07] bg-[#0c0d10] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-base font-semibold text-[#f3efe6]">
                          {intern.company}
                        </span>
                        <span className="font-mono text-xs text-[#c8f560]">
                          {intern.period}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                        {intern.role} · {intern.domain}
                      </p>
                      <ul className="mt-2.5 space-y-1">
                        {intern.contributions.map((c) => (
                          <li
                            key={c}
                            className="flex items-start gap-2 text-xs text-zinc-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c8f560]" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
