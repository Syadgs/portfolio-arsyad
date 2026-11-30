"use client";

import { useCallback, useState } from "react";
import { usePortfolio } from "@/components/providers/portfolio-provider";
import { WelcomeIntro } from "@/components/portfolio/welcome-intro";
import { Navbar } from "@/components/portfolio/navbar";
import { ScrollEffects } from "@/components/portfolio/scroll-effects";
import { HeroSection } from "@/components/portfolio/hero-section";
import { AboutAndTickerSection } from "@/components/portfolio/about-ticker-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { PublicationsAndExperienceSection } from "@/components/portfolio/publications-experience-section";
import { SkillsCertsConnectSection } from "@/components/portfolio/skills-certs-connect-section";

const RAIL_SECTIONS = [
  { id: "hero", label: "Intro" },
  { id: "projects", label: "Projects" },
  { id: "publications", label: "Publications" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "connect", label: "Contact" },
];

export function HomePageClient() {
  const { t } = usePortfolio();
  const [activeSection, setActiveSection] = useState("hero");
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const handleSectionChange = useCallback((id: string) => {
    setActiveSection(id);
  }, []);

  const handleChapterChange = useCallback((idx: number) => {
    setActiveStageIdx(idx);
  }, []);

  return (
    <>
      <WelcomeIntro />
      <a href="#main-content" className="skip-link">
        {t.skipToMain}
      </a>

      <ScrollEffects
        onSectionChange={handleSectionChange}
        onChapterChange={handleChapterChange}
        enableAmbientVideo
      />

      {/* Side Section Indicator (Desktop) */}
      <aside className="section-rail" aria-label="Navigasi bagian halaman">
        {RAIL_SECTIONS.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={`rail-dot${activeSection === sec.id ? " is-active" : ""}`}
            aria-label={sec.label}
          >
            <span>{sec.label}</span>
          </a>
        ))}
      </aside>

      <Navbar mode="home" activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <AboutAndTickerSection />
        <ProjectsSection
          activeStageIdx={activeStageIdx}
          onSelectStage={setActiveStageIdx}
        />
        <PublicationsAndExperienceSection />
        <SkillsCertsConnectSection />
      </main>
    </>
  );
}
