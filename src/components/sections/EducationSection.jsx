import React from "react";
import { GraduationCap, Award, BookOpen, FileDown, ArrowUpRight, Trophy } from "lucide-react";
import { educationData, personalInfo } from "@/lib/portfolio-data";

export const EducationSection = () => {
  return (
    <section id="education" className="relative py-16 sm:py-24 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 z-10 w-full">
      <div className="w-full max-w-7xl mx-auto space-y-10 sm:space-y-16">

        {/* Section Header */}
        <div className="space-y-3 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#0284C7] uppercase">
            <span>/06 — EDUCATION &amp; HONORS</span>
            <span className="w-8 h-px bg-[#0284C7]/40" />
            <span className="text-slate-600">CMR UNIVERSITY · CERTIFICATIONS · AWARDS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl leading-tight">
            Education &amp; Honors
          </h2>
        </div>

        {/* Grid: Degree Card + Achievements & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 text-left">

          {/* Main Degree Card — Luxury Frosted Glass */}
          <div className="lg:col-span-6 p-5 sm:p-8 rounded-2xl glass-panel space-y-5 sm:space-y-6 flex flex-col justify-between">
            <div className="space-y-4 sm:space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 sm:p-3 rounded-xl bg-slate-100 border border-[#0284C7]/30 shrink-0">
                    <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284C7]" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono text-slate-600 uppercase">{educationData.specialization}</span>
                    <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 font-mono">
                      {educationData.degree}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs sm:text-sm font-mono px-3 py-1 rounded-full bg-[#0284C7]/15 text-[#0284C7] border border-[#0284C7]/30 font-bold">
                    {educationData.cgpa}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    {educationData.period}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <div className="text-sm sm:text-base font-semibold text-slate-700">
                  {educationData.institution} — {educationData.location}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Rigorous computer applications curriculum focused on cloud architecture, distributed systems, backend engineering, virtualization, and database management.
                </p>
              </div>

              {/* Achievements Showcase */}
              <div className="space-y-3 pt-3 border-t border-slate-200">
                <span className="text-[10px] sm:text-[11px] font-mono uppercase text-[#0284C7] tracking-wider flex items-center gap-2">
                  <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0284C7]" />
                  <span>COMPETITIVE ACADEMIC ACHIEVEMENTS</span>
                </span>

                <div className="space-y-2.5">
                  {educationData.achievements.map((item, i) => (
                    <div
                      key={i}
                      className="p-3 sm:p-3.5 rounded-xl bg-slate-50/90 border border-slate-200 space-y-1"
                    >
                      <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-1 text-xs font-mono font-bold">
                        <span className="text-slate-900">{item.title}</span>
                        <span className="text-[#0284C7] shrink-0">{item.badge}</span>
                      </div>
                      <p className="text-xs text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <a
                href={personalInfo.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono tracking-wider text-[#0284C7] hover:underline"
              >
                <span>VERIFY ACADEMIC CERTIFICATES VIA OFFICIAL RÉSUMÉ</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Certifications & Résumé Action */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5 sm:space-y-6">

            {/* Certifications Box */}
            <div className="p-5 sm:p-8 rounded-2xl glass-panel space-y-5 sm:space-y-6 flex-1">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3 sm:pb-4">
                <div className="p-2 sm:p-2.5 rounded-xl bg-slate-100 border border-slate-200 shrink-0">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#0284C7]" />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
                    Professional Certifications
                  </h4>
                  <span className="text-[10px] sm:text-[11px] font-mono text-slate-600">VERIFIED CREDENTIALS</span>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {educationData.certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 rounded-xl bg-slate-50/90 border border-slate-200 space-y-1"
                  >
                    <div className="flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-1">
                      <span className="text-xs sm:text-sm font-bold font-mono text-slate-900">
                        {cert.title}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#0284C7]/10 text-[#0284C7] border border-[#0284C7]/30 shrink-0 w-fit">
                        {cert.issuer}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">
                      {cert.type}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {cert.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recruiter Action Box */}
            <div className="p-4 sm:p-6 rounded-2xl glass-panel-elevated space-y-3">
              <div className="text-xs font-mono font-bold text-slate-900 uppercase">
                RECRUITER ASSET // VERIFIED RÉSUMÉ PDF
              </div>
              <p className="text-xs text-slate-600">
                Direct access to comprehensive academic marks, internship achievements, and contact details.
              </p>
              <a
                href={personalInfo.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs font-mono tracking-wider uppercase ice-button cursor-pointer"
                data-cursor="DOWNLOAD"
              >
                <FileDown className="w-4 h-4" />
                <span>OPEN OFFICIAL RESUME (PDF)</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
