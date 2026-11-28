import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  ArrowRight,
  ArrowLeft,
  X,
  Layers,
  CheckCircle2,
  Server,
  Sparkles,
  MousePointerClick,
  Maximize2,
} from "lucide-react";
import { featuredProjects } from "@/lib/portfolio-data";
import { CircularCarousel } from "../ui/CircularCarousel";
import { createProjectCardTexture } from "../ui/projectCardTextures";

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(featuredProjects[0]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [cardTextures, setCardTextures] = useState({});
  const [carouselDims, setCarouselDims] = useState({ cardWidth: 270, gap: 34 });

  useEffect(() => {
    const updateDims = () => {
      const w = window.innerWidth;
      if (w < 420) setCarouselDims({ cardWidth: 195, gap: 18 });
      else if (w < 640) setCarouselDims({ cardWidth: 215, gap: 22 });
      else if (w < 1024) setCarouselDims({ cardWidth: 240, gap: 28 });
      else setCarouselDims({ cardWidth: 270, gap: 34 });
    };
    updateDims();
    window.addEventListener("resize", updateDims);
    return () => window.removeEventListener("resize", updateDims);
  }, []);

  // Generate high-resolution canvas textures on client mount and preload actual project screenshots
  useEffect(() => {
    // 1. Initial fast generation with typographic layout
    const initialTextures = {};
    featuredProjects.forEach((project) => {
      initialTextures[project.id] = createProjectCardTexture(project);
    });
    setCardTextures(initialTextures);

    // 2. Preload actual project screenshot images and update textures
    featuredProjects.forEach((project) => {
      if (project.image) {
        const img = new Image();
        img.src = project.image;
        img.onload = () => {
          const updatedTexture = createProjectCardTexture(project, img);
          setCardTextures((prev) => ({
            ...prev,
            [project.id]: updatedTexture,
          }));
        };
      }
    });
  }, []);

  // Format items for CircularCarousel
  const carouselItems = useMemo(() => {
    return featuredProjects.map((project, idx) => ({
      id: project.id,
      src: cardTextures[project.id] || project.image || "/projects/monarc.svg",
      title: project.title,
      subtitle: project.category,
      alt: project.title,
      project: project,
      index: idx,
    }));
  }, [cardTextures]);

  // Handle card click from 3D carousel
  const handleCardClick = (item, index) => {
    const project = item?.project || featuredProjects[index];
    if (project) {
      setSelectedProject(project);
      setSelectedIndex(index);

      // Smoothly bring the details panel into comfortable view
      const detailsEl = document.getElementById("project-details-panel");
      if (detailsEl) {
        setTimeout(() => {
          detailsEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 120);
      }
    }
  };

  const handleNextProject = () => {
    const nextIdx = (selectedIndex + 1) % featuredProjects.length;
    setSelectedIndex(nextIdx);
    setSelectedProject(featuredProjects[nextIdx]);
  };

  const handlePrevProject = () => {
    const prevIdx = (selectedIndex - 1 + featuredProjects.length) % featuredProjects.length;
    setSelectedIndex(prevIdx);
    setSelectedProject(featuredProjects[prevIdx]);
  };

  return (
    <section id="projects" className="relative py-12 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 z-10 w-full overflow-hidden">

      {/* THE SINGLE UNIFIED CARD FOR THE ENTIRE SECTION */}
      <div className="relative w-full max-w-7xl mx-auto rounded-3xl sm:rounded-[36px] overflow-hidden glass-panel-elevated p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6">

        {/* Ambient Cyber Radial Light Effect */}
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_rgba(2,132,199,0.08)_0%,_transparent_70%)]"
          aria-hidden="true"
        />

        {/* Section Header & Tagline inside the card */}
        <div className="relative z-10 space-y-1.5 text-center md:text-left pt-1 px-1 sm:px-2">
          <div className="inline-flex items-center justify-center md:justify-start gap-2 text-xs font-mono tracking-widest text-[#0284C7] uppercase">
            <span>/03 — ENGINEERING WORK</span>
            <span className="w-8 h-px bg-[#0284C7]/40 hidden sm:inline-block" />
            <span className="text-slate-600 hidden sm:inline">ALL PROJECTS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-mono tracking-tight text-slate-900">
            Engineering <span className="text-[#0284C7]">Projects</span>
          </h2>
          <p className="text-xs sm:text-sm font-mono text-slate-600 max-w-2xl mx-auto md:mx-0">
            Production SaaS platforms, serverless healthcare APIs, IoT cloud telemetry, and database architectures
          </p>
        </div>

        {/* 3D ORBIT ARENA (Tightened vertical height to eliminate dead space) */}
        <div className="relative w-full h-[380px] min-[400px]:h-[410px] sm:h-[460px] md:h-[500px] lg:h-[540px] flex items-center justify-center overflow-visible">
          <CircularCarousel
            items={carouselItems}
            preset="orbit"
            intro="rise"
            cardWidth={carouselDims.cardWidth}
            aspectRatio={0.74}
            gap={carouselDims.gap}
            tilt={-14}
            speed={7}
            draggable={true}
            snap={true}
            selectedIndex={selectedIndex}
            onItemClick={handleCardClick}
            captions={false}
            className="w-full h-full"
          />
        </div>

        {/* Mobile Swipe Guidance Hint */}
        <div className="flex sm:hidden items-center justify-center gap-1.5 text-[11px] font-mono text-[#0284C7]/80 py-1">
          <span>⇄ Swipe horizontally to rotate 3D sphere</span>
        </div>

        {/* CRAWLABLE PROJECT DIRECTORY / QUICK SELECTOR */}
        <nav aria-label="Featured projects directory" className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
          {featuredProjects.map((project, idx) => {
            const isActive = selectedIndex === idx;
            return (
              <article
                key={project.id}
                data-nexus-project="true"
                className={`rounded-xl border transition-all text-left p-3 sm:p-3.5 backdrop-blur-md ${isActive
                  ? "border-[#0284C7]/60 bg-[#0284C7]/12 shadow-[0_0_25px_rgba(2,132,199,0.18)]"
                  : "border-slate-200 bg-white/85 hover:border-slate-300 hover:bg-white"
                  }`}
              >
                <button
                  type="button"
                  data-cursor="EXPLORE"
                  onClick={() => handleCardClick(null, idx)}
                  aria-pressed={isActive}
                  className="w-full text-left cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider">
                    <span className={isActive ? "text-[#0284C7]" : "text-slate-600"}>
                      0{idx + 1} · {project.category}
                    </span>
                    <span className="text-slate-500">{project.badge}</span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold font-mono text-slate-900 truncate">
                    {project.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 line-clamp-1">
                    {project.headline}
                  </p>
                </button>
              </article>
            );
          })}
        </nav>

        {/* ========================================================================= */}
        {/* EXPANDED PROJECT DETAILS SHOWCASE (DOWN OF THE ORBIT CAROUSEL) */}
        {/* ========================================================================= */}
        <AnimatePresence mode="wait">
          {selectedProject && (
            <motion.div
              id="project-details-panel"
              key={selectedProject.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full rounded-2xl sm:rounded-3xl border border-[#0284C7]/30 bg-white/92 backdrop-blur-2xl p-5 sm:p-8 md:p-10 text-left space-y-6 sm:space-y-8 shadow-[0_25px_60px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)]"
            >
              {/* Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2 sm:gap-3">
                  <span className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider bg-[#0284C7] text-white">
                    {selectedProject.badge}
                  </span>
                  <span className="text-slate-400">|</span>
                  <span className="text-xs font-mono text-slate-600 uppercase tracking-widest">
                    {selectedProject.category}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-xs font-mono text-[#0284C7] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#0284C7] animate-ping" />
                    <span>POPPED OUT &amp; ACTIVE</span>
                  </div>

                  {/* Prev / Next Quick Controls */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrevProject}
                      className="px-2.5 py-1 rounded-full liquid-glass border border-slate-200 text-xs text-slate-700 hover:text-slate-950 hover:bg-slate-900/[0.06] transition-colors flex items-center gap-1 cursor-pointer active:scale-95"
                      title="Previous Project"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      <span className="hidden sm:inline">Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextProject}
                      className="px-2.5 py-1 rounded-full liquid-glass border border-slate-200 text-xs text-slate-700 hover:text-slate-950 hover:bg-slate-900/[0.06] transition-colors flex items-center gap-1 cursor-pointer active:scale-95"
                      title="Next Project"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Title & Headline */}
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-mono leading-tight tracking-tight">
                  {selectedProject.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-[#0284C7] font-mono font-medium leading-relaxed">
                  {selectedProject.headline}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl pt-1">
                  {selectedProject.description}
                </p>
              </div>

              {/* Two-Column Deep Architectural Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 pt-2">
                {/* Column 1: Praveen's Key Contribution */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white/90 border border-slate-200 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#0284C7] uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>// PRAVEEN'S CONTRIBUTION &amp; IMPLEMENTATION</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line font-light">
                    {selectedProject.contribution}
                  </p>
                </div>

                {/* Column 2: Architectural Design & Cloud Deployment */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white/90 border border-slate-200 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-600 uppercase tracking-wider">
                    <Server className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>// ARCHITECTURAL DESIGN &amp; CLOUD DEPLOYMENT</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                    {selectedProject.technicalApproach}
                  </p>
                </div>
              </div>

              {/* Verified Metrics Grid */}
              {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-mono tracking-wider text-slate-500 uppercase">
                    // VERIFIED METRICS &amp; DELIVERABLES
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {selectedProject.metrics.map((metric, i) => (
                      <div
                        key={i}
                        className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs font-mono text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                        <span className="leading-snug">{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack Components */}
              {selectedProject.tags && selectedProject.tags.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  <h4 className="text-xs font-mono tracking-wider text-slate-500 uppercase">
                    // STACK COMPONENTS
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-50 text-slate-900 border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action CTA Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider bg-[#0284C7] text-white font-bold hover:bg-[#0369A1] transition-all active:scale-[0.98] shadow-lg shadow-[#00D2FF]/20 cursor-pointer text-center"
                    >
                      <span>LAUNCH LIVE APPLICATION</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-semibold uppercase tracking-wider border border-slate-300 text-slate-900 hover:border-[#0284C7] hover:text-[#0284C7] transition-all active:scale-[0.98] cursor-pointer text-center"
                    >
                      <Github className="w-4 h-4" />
                      <span>REPOSITORY / CODE</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveModalProject(selectedProject)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl font-mono text-xs font-semibold text-[#0284C7] border border-[#0284C7]/30 bg-[#0284C7]/10 hover:bg-[#0284C7]/20 transition-colors active:scale-[0.98] cursor-pointer text-center"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Architecture</span>
                  </button>
                </div>

                <div className="text-xs font-mono text-slate-400 text-center sm:text-right">
                  <span>Project {selectedIndex + 1} of {featuredProjects.length}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Fullscreen Case Study Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/45 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl border border-slate-300 bg-white p-5 sm:p-8 text-left space-y-5 sm:space-y-6 shadow-2xl">

            {/* Close Button — 44x44px touch target */}
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-3 right-3 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200 transition-colors cursor-pointer flex items-center justify-center active:scale-95 z-20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-1.5 sm:space-y-2 pr-10">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-[#0284C7] uppercase tracking-wider">
                  {activeModalProject.category}
                </span>
                <span className="text-slate-600">/</span>
                <span className="text-[11px] font-mono text-slate-700">
                  {activeModalProject.badge}
                </span>
              </div>
              <h3 className="text-xl sm:text-3xl font-extrabold text-slate-900 font-mono leading-tight">
                {activeModalProject.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-[#0284C7]">
                {activeModalProject.headline}
              </p>
            </div>

            {/* Modal Project Preview Image */}
            {activeModalProject.image && (
              <div className="relative w-full h-44 sm:h-72 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-2xl">
                <img
                  src={activeModalProject.image}
                  alt={`${activeModalProject.title} — ${activeModalProject.category}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/20 pointer-events-none" />
              </div>
            )}

            {/* Technical Approach & Contribution */}
            <div className="space-y-4 pt-2 border-t border-slate-200">
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono tracking-wider text-slate-600 uppercase">
                    // PRAVEEN'S CONTRIBUTION &amp; IMPLEMENTATION
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {activeModalProject.contribution}
                </p>
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xs font-mono tracking-wider text-slate-600 uppercase">
                    // ARCHITECTURAL DESIGN &amp; CLOUD DEPLOYMENT
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeModalProject.technicalApproach}
                </p>
              </div>
            </div>

            {/* Key Metrics / Highlights */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <h4 className="text-xs font-mono tracking-wider text-slate-600 uppercase">
                  // VERIFIED METRICS &amp; DELIVERABLES
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {activeModalProject.metrics.map((metric, i) => (
                  <div
                    key={i}
                    className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2 text-xs font-mono text-slate-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono tracking-wider text-slate-600 uppercase">
                  // STACK COMPONENTS
              </h4>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {activeModalProject.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] sm:text-xs font-mono px-2.5 sm:px-3 py-1 rounded-lg bg-slate-50 text-slate-900 border border-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                {activeModalProject.demoUrl && (
                  <a
                    href={activeModalProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase bg-[#0284C7] text-white font-bold hover:bg-[#0369A1] transition-colors"
                  >
                    <span>LAUNCH LIVE APPLICATION</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {activeModalProject.githubUrl && (
                  <a
                    href={activeModalProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-mono text-xs tracking-wider uppercase border border-white/25 text-slate-900 hover:border-[#0284C7] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>REPOSITORY / CODE</span>
                  </a>
                )}
              </div>

              <button
                onClick={() => setActiveModalProject(null)}
                className="text-xs font-mono text-slate-600 hover:text-slate-900 cursor-pointer text-center py-1 sm:py-0"
              >
                [ CLOSE ESC ]
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default ProjectsSection;
