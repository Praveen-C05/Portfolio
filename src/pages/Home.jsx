import React, { useState } from "react";
import { Preloader } from "../components/layout/Preloader";
import { CustomCursor } from "../components/layout/CustomCursor";
import { Navbar } from "../components/layout/Navbar";
import { HeroSection } from "../components/sections/HeroSection";
import { AboutSection } from "../components/sections/AboutSection";
import { SkillsSection } from "../components/sections/SkillsSection";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { ExperienceSection } from "../components/sections/ExperienceSection";
import { EducationSection } from "../components/sections/EducationSection";
import { ContactSection } from "../components/sections/ContactSection";
import { Footer } from "../components/Footer";

export const Home = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans overflow-x-clip selection:bg-[#0284C7] selection:text-white">
      
      {/* High-Tech Luxury Preloader Screen */}
      <Preloader onComplete={() => setIsLoaded(true)} sceneReady={true} />

      {/* Desktop Custom Cursor */}
      <CustomCursor />

      {/* Global Fixed Navbar with Scroll Progress */}
      <Navbar isLoaded={isLoaded} />

      {/* Main Narrative Chapters — Rendered immediately for SEO/LCP behind preloader curtain */}
      <main className="relative z-10 flex flex-col items-stretch w-full">
        <HeroSection isLoaded={isLoaded} />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
        <Footer />
      </main>

    </div>
  );
};

export default Home;
