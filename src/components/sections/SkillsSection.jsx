import React, { useState } from "react";
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiMysql,
  SiAmazonwebservices,
  SiGit,
  SiGithub,
  SiPostman,
  SiJira,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa6";
import { Terminal, CheckCircle2, Layers, Cpu, Database, ShieldCheck, Wrench, Code2, Box } from "lucide-react";
import { skillsCategories } from "@/lib/portfolio-data";

export const SkillsSection = () => {
  const [selectedSkill, setSelectedSkill] = useState(skillsCategories[0].items[0]);
  const [activeCategory, setActiveCategory] = useState(skillsCategories[0].category);

  // Helper for matching icons
  const getIcon = (name) => {
    switch (name) {
      case "Java":
      case "Java 8+":
        return <FaJava className="text-[#ED8B00]" />;
      case "JavaScript":
      case "JavaScript (ES6+)":
        return <SiJavascript className="text-[#F7DF1E]" />;
      case "TypeScript":
        return <SiTypescript className="text-[#3178C6]" />;
      case "C":
        return <Code2 className="text-[#A8B9CC]" />;
      case "PHP":
        return <Terminal className="text-[#777BB4]" />;
      case "SQL":
        return <Database className="text-[#00758F]" />;
      case "React":
      case "React.js 18+":
        return <SiReact className="text-[#61DAFB]" />;
      case "Next.js":
        return <SiNextdotjs className="text-slate-900" />;
      case "Node.js":
        return <SiNodedotjs className="text-[#68A063]" />;
      case "Express":
      case "Express.js":
        return <SiExpress className="text-slate-700" />;
      case "Tailwind CSS":
        return <SiTailwindcss className="text-[#38BDF8]" />;
      case "Payload CMS":
        return <Box className="text-[#0284C7]" />;
      case "Spring Boot":
      case "Spring MVC":
        return <Terminal className="text-[#6DB33F]" />;
      case "REST APIs":
        return <Layers className="text-[#0284C7]" />;
      case "HTML5 & CSS3":
        return <SiHtml5 className="text-[#E34F26]" />;
      case "AWS Lambda":
        return <SiAmazonwebservices className="text-[#FF9900]" />;
      case "Amazon S3":
        return <FaAws className="text-[#569A31]" />;
      case "Amazon API Gateway":
        return <FaAws className="text-[#FF4F8B]" />;
      case "AWS EC2":
        return <FaAws className="text-[#FF9900]" />;
      case "Serverless":
        return <Cpu className="text-[#0284C7]" />;
      case "PostgreSQL":
        return <SiPostgresql className="text-[#4169E1]" />;
      case "Prisma ORM":
        return <SiPrisma className="text-[#2D3748]" />;
      case "MongoDB":
        return <SiMongodb className="text-[#47A248]" />;
      case "MySQL":
        return <SiMysql className="text-[#4479A1]" />;
      case "Amazon DynamoDB":
        return <FaAws className="text-[#4053D6]" />;
      case "Git":
        return <SiGit className="text-[#F05032]" />;
      case "GitHub":
      case "Git & GitHub":
        return <SiGithub className="text-slate-900" />;
      case "Postman":
        return <SiPostman className="text-[#FF6C37]" />;
      case "Turborepo & pnpm":
        return <Wrench className="text-[#EF4444]" />;
      case "Jira":
        return <SiJira className="text-[#0052CC]" />;
      case "JWT":
      case "RBAC":
      case "JWT & RBAC":
      case "Authentication & RBAC":
        return <ShieldCheck className="text-[#0284C7]" />;
      case "SaaS Architecture":
        return <Layers className="text-[#61DAFB]" />;
      case "DSA":
      case "Data Structures & Algos":
        return <Cpu className="text-[#0284C7]" />;
      default:
        return <Cpu className="text-[#0284C7]" />;
    }
  };

  return (
    <section id="stack" className="relative py-16 sm:py-24 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 z-10 w-full">
      <div className="w-full max-w-7xl mx-auto space-y-10 sm:space-y-16">

        {/* Section Header */}
        <div className="space-y-3 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#0284C7] uppercase">
            <span>/05 — STACK</span>
            <span className="w-8 h-px bg-[#0284C7]/40" />
            <span className="text-slate-600">TECHNICAL EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl leading-tight">
            Technical Expertise
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Organized across languages, frontend &amp; backend, cloud infrastructure, databases, and core concepts. Tap any component for practical production context.
          </p>
        </div>

        {/* Mobile Active Skill Quick Preview (Sticky at top of section during mobile scroll) */}
        <div className="lg:hidden sticky top-20 z-20 p-4 rounded-xl border border-[#0284C7]/40 bg-white/95 backdrop-blur-2xl text-left flex items-start gap-3 shadow-2xl transition-all">
          <div className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-xl shrink-0 mt-0.5">
            {getIcon(selectedSkill.name)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-slate-900 font-mono truncate">{selectedSkill.name}</p>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#0284C7]/15 text-[#0284C7] border border-[#0284C7]/30 shrink-0 font-bold">{selectedSkill.level}</span>
            </div>
            <p className="text-xs text-slate-600 mt-1 font-sans line-clamp-2">{selectedSkill.use}</p>
          </div>
        </div>

        {/* Main Stack Explorer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">

          {/* Left Columns: Categories and Skills Grid */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            {skillsCategories.map((category) => (
              <div
                key={category.category}
                className="p-4 sm:p-6 rounded-2xl glass-panel space-y-3 sm:space-y-4 text-left"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-slate-200 pb-2.5 sm:pb-3">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 font-mono tracking-wide shrink-0">
                    {category.category}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-600 sm:text-right">
                    {category.description}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5 sm:gap-3">
                  {category.items.map((skill) => {
                    const isSelected = selectedSkill.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        onClick={() => {
                          setSelectedSkill(skill);
                          setActiveCategory(category.category);
                        }}
                        className={`group p-2.5 sm:p-3.5 rounded-xl border text-left transition-all duration-200 flex items-center justify-between cursor-pointer min-w-0 ${isSelected
                          ? "bg-[#0284C7]/15 border-[#0284C7] shadow-[0_0_20px_rgba(2,132,199,0.25)]"
                          : "bg-white/85 border-slate-200 hover:border-slate-300 hover:bg-sky-50/70 backdrop-blur-sm"
                          }`}
                      >
                        <div className="flex items-center gap-2 truncate min-w-0">
                          <span className="text-base sm:text-lg shrink-0">
                            {getIcon(skill.name)}
                          </span>
                          <span className="text-xs font-semibold text-slate-900 truncate font-mono">
                            {skill.name}
                          </span>
                        </div>
                        <span
                          className={`text-[9px] font-mono px-1.5 py-0.5 rounded border shrink-0 ml-1.5 ${isSelected
                            ? "bg-[#0284C7] text-white border-[#0284C7] font-bold"
                            : "border-slate-200 text-slate-600"
                            }`}
                        >
                          {skill.level}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Compact Context Explanation Panel */}
          <div className="lg:col-span-4 sticky top-24 space-y-4">
            <div className="p-5 sm:p-6 rounded-2xl glass-panel-elevated text-left space-y-4 sm:space-y-5">

              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-2xl shrink-0">
                    {getIcon(selectedSkill.name)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-base font-bold text-slate-900 font-mono truncate">
                      {selectedSkill.name}
                    </h4>
                    <span className="text-[11px] font-mono text-[#0284C7]">
                      {activeCategory}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#0284C7]/15 text-[#0284C7] border border-[#0284C7]/30 shrink-0">
                  {selectedSkill.level}
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-mono text-slate-600 uppercase tracking-wider">
                  // PRACTICAL ARCHITECTURAL ROLE
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
                  {selectedSkill.use}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200 text-[11px] font-mono text-slate-600 flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                <span>Integrated in verified production deliverables</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
