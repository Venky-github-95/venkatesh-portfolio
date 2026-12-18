"use client";

import React, { useEffect, useRef } from "react";
import { DEVELOPER } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SPEC_ITEMS = [
  { label: "Role", value: DEVELOPER.role },
  { label: "FinTech Domain", value: "Crypto Exchanges & Trading Systems" },
  { label: "Flagship Platform", value: "firefox.vip (Pixel Web Solutions)" },
  { label: "Core Focus", value: "Full-Stack APIs & Real-Time UIs" },
];

export function AboutSection() {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    (async () => {
      const gsapModule = await import("gsap");
      const scrollModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      gsap.registerPlugin(scrollModule.ScrollTrigger);

      if (!containerRef.current) return;
      ctx = gsap.context(() => {
        gsap.from(".about-reveal", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 78%",
            once: true,
          },
        });
      }, containerRef);
    })();

    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative border-t border-white/[0.08] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering Real-World"
          accent="Full-Stack Systems"
        />

        {/* Editorial Statement + Narrative Split (No Repetitive Boxes) */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="about-reveal lg:col-span-6">
            <blockquote className="font-display text-2xl font-semibold leading-snug tracking-tight text-[#f3efe6] sm:text-3xl">
              &ldquo;{DEVELOPER.aboutStatement}&rdquo;
            </blockquote>
          </div>

          <div className="about-reveal space-y-5 text-base leading-relaxed text-zinc-300 lg:col-span-6">
            {DEVELOPER.aboutBody.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        {/* Architectural Spec Strip */}
        <div className="about-reveal mt-14 grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {SPEC_ITEMS.map((item) => (
            <div key={item.label} className="px-0 py-5 sm:px-6 first:sm:pl-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-sm font-semibold text-[#f3efe6] sm:text-base">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
