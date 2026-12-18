import React from "react";
import { AmbientWorldCanvas } from "@/components/canvas/AmbientWorldCanvas";
import { PageLoader } from "@/components/layout/PageLoader";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CryptoAndTmaShowcase } from "@/components/sections/CryptoAndTmaShowcase";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <AmbientWorldCanvas />
      <PageLoader />
      <CustomCursor />
      <Navbar />

      <main className="relative z-10 overflow-x-clip">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <CryptoAndTmaShowcase />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
