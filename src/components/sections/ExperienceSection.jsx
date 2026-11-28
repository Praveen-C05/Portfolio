import React from "react";
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight } from "lucide-react";
import { experienceData } from "@/lib/portfolio-data";

export const ExperienceSection = () => {
  return (
    <section id="experience" className="relative py-16 sm:py-24 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 z-10 w-full">
      <div className="w-full max-w-7xl mx-auto space-y-10 sm:space-y-16">

        {/* Section Header */}
        <div className="space-y-3 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#0284C7] uppercase">
            <span>/04 — EXPERIENCE</span>
            <span className="w-8 h-px bg-[#0284C7]/40" />
            <span className="text-slate-600">ENGINEERING JOURNEY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl leading-tight">
            Engineering Journey
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Hands-on internships delivering production web platforms, enterprise CMS architectures, and serverless healthcare APIs.
          </p>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative border-l border-slate-300 ml-2.5 sm:ml-4 pl-4 sm:pl-10 space-y-8 sm:space-y-12 text-left">

          {experienceData.map((exp, index) => (
            <div key={exp.company} className="relative group">

              {/* Timeline Technical Node Marker — centered directly on vertical border line */}
              <div className="absolute -left-[26px] sm:-left-[50px] top-6 z-10 w-5 h-5 rounded-full bg-white border-2 border-[#0284C7] flex items-center justify-center shadow-[0_0_12px_rgba(2,132,199,0.35)]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
              </div>

              {/* Timeline Card — Luxury Frosted Glass */}
              <div className="p-4 sm:p-8 rounded-2xl glass-panel hover:border-[#0284C7]/40 transition-all duration-300 space-y-4 sm:space-y-5">

                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 border-b border-slate-200 pb-3 sm:pb-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-bold tracking-wider text-[#0284C7] uppercase">
                      {exp.role}
                    </span>
                    <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 font-mono">
                      {exp.company}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-700" />
                      <span>{exp.period}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-700" />
                      <span>{exp.location}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0284C7]/10 text-[#0284C7] border border-[#0284C7]/30 font-semibold backdrop-blur-xs">
                      {exp.status}
                    </span>
                  </div>
                </div>

                {/* Overview */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {exp.overview}
                </p>

                {/* Key Deliverables */}
                <div className="space-y-2 sm:space-y-2.5">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase text-slate-600 tracking-wider">
                    // KEY DELIVERABLES & IMPACT
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-2.5">
                    {exp.deliverables.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <ChevronRight className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="text-[10px] sm:text-[11px] font-mono text-slate-600 mr-1 sm:mr-2">TECH //</span>
                  {exp.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] sm:text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
