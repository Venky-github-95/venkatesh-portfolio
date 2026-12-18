import React from "react";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { PageLoader } from "@/components/layout/PageLoader";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContributionsSection } from "@/components/sections/ContributionsSection";
import { FirefoxVipShowcase } from "@/components/sections/FirefoxVipShowcase";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <SmoothScrollProvider />
      <PageLoader />
      <CustomCursor />
      <Navbar />

      <main className="relative overflow-x-clip">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ContributionsSection />
        <FirefoxVipShowcase />
        <ProjectsSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
