import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Mail,
  MapPin,
  Linkedin,
  Github,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  FileText,
  Quote,
} from 'lucide-react';
import { DeveloperLanyard } from '../ui/DeveloperLanyard';
import { personalInfo } from '@/lib/portfolio-data';

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      ref={ref}
      id="about"
      className="relative w-full bg-[#F8FAFC] py-16 sm:py-24 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 overflow-hidden border-t border-slate-200"
    >
      {/* Dynamic ambient background glow */}
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_rgba(2,132,199,0.06)_0%,_transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-7xl mx-auto">
        {/* Interactive 3D Lanyard Experience + Executive Profile */}
        <div className="relative w-full flex flex-col lg:min-h-[85vh] lg:flex-row lg:items-center gap-6 lg:gap-0">

          {/* 3D Lanyard WebGL Layer: Dedicated stacked block on mobile, full background layer on desktop */}
          <div className="relative w-full h-[430px] sm:h-[500px] lg:h-auto lg:absolute lg:-inset-x-16 xl:-inset-x-20 2xl:-inset-x-24 lg:top-0 lg:bottom-0 z-0 overflow-hidden pointer-events-auto rounded-3xl lg:rounded-none border border-slate-200/80 lg:border-none bg-white/50 lg:bg-transparent">
            <DeveloperLanyard
              defaultFinish="glossy"
              metal="silver"
              anchor="left"
              size={0.68}
              className="w-full h-full"
            />
          </div>

          {/* FOREGROUND: Profile Content */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pointer-events-none lg:py-16">

            {/* Left Column Spacer: Direct open touch zone for the hanging 3D card on desktop */}
            <div className="hidden lg:block lg:col-span-5 min-h-[460px] pointer-events-none" />

            {/* Right Column: Clear, Focused Executive Narrative */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 text-left pointer-events-none p-5 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-xl border border-slate-200 shadow-xl lg:p-0 lg:bg-transparent lg:backdrop-blur-none lg:border-none lg:shadow-none">

              {/* Header: Role Badge, Name, Headline */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill text-[11px] sm:text-xs mb-3 sm:mb-4 font-mono max-w-full pointer-events-auto"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                  <span className="truncate">02 / ABOUT — EXECUTIVE PROFILE</span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 25 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-900 tracking-tight leading-[0.95] font-serif break-words "
                >
                  Praveen P
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  transition={{ duration: 0.7, delay: 0.15 }}
                  className="text-base sm:text-lg md:text-xl text-slate-700 font-light mt-3 max-w-2xl leading-relaxed "
                >
                  Full Stack Developer · Cloud Specialist
                </motion.p>
              </div>

              {/* Verified Links & Location Bar */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 border-y border-slate-200 text-xs text-slate-600 pointer-events-auto"
              >
                <div className="flex items-center gap-1.5 text-slate-500 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>Bengaluru, Karnataka, India</span>
                </div>
                <span className="text-slate-300">|</span>

                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-950 flex items-center gap-1.5 transition-colors group"
                >
                  <Linkedin className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-950" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <span className="text-slate-300">·</span>

                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-950 flex items-center gap-1.5 transition-colors group"
                >
                  <Github className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-950" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <span className="text-slate-300">·</span>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="hover:text-slate-950 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#0284C7]" /> : <Mail className="w-3.5 h-3.5 text-slate-600" />}
                  <span>{copiedEmail ? 'Copied!' : 'Email'}</span>
                </button>
                <span className="text-slate-300">·</span>

                <a
                  href={personalInfo.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-950 flex items-center gap-1.5 transition-colors group"
                >
                  <FileText className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-950" />
                  <span>Download Résumé</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </motion.div>

              {/* Short, High-Impact About Me Narrative */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#0284C7] animate-pulse shrink-0" />
                  <span className="text-slate-500 text-xs font-mono uppercase tracking-widest">
                    About Me
                  </span>
                </div>

                <div className="text-slate-800 text-sm sm:text-base md:text-lg leading-relaxed font-light space-y-3 ">
                  <p>
                    I'm a Full Stack Developer with hands-on experience building modern web applications, backend services, and cloud-based solutions.
                  </p>
                  <p>
                    My experience spans the MERN stack, RESTful API development, serverless architecture using AWS, and secure application design.
                  </p>
                  <p>
                    I enjoy solving engineering problems through clean architecture, maintainable code, and practical software development.
                  </p>
                </div>
              </div>

              {/* Exactly 4 Performance Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-5 border-t border-slate-200">
                <div>
                  <span className="text-3xl sm:text-4xl md:text-5xl font-serif italic text-slate-900 block mb-1 ">
                    8.1
                  </span>
                  <span className="text-[11px] sm:text-xs text-slate-500 uppercase tracking-wider font-mono block leading-tight">
                    BCA CGPA
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono block mt-1">
                    CMR University
                  </span>
                </div>

                <div>
                  <span className="text-3xl sm:text-4xl md:text-5xl font-serif italic text-slate-900 block mb-1 ">
                    15+
                  </span>
                  <span className="text-[11px] sm:text-xs text-slate-500 uppercase tracking-wider font-mono block leading-tight">
                    REST APIs
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono block mt-1">
                    Pytheos Health Systems
                  </span>
                </div>

                <div>
                  <span className="text-3xl sm:text-4xl md:text-5xl font-serif italic text-slate-900 block mb-1 ">
                    4
                  </span>
                  <span className="text-[11px] sm:text-xs text-slate-500 uppercase tracking-wider font-mono block leading-tight">
                    Major Platforms
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono block mt-1">
                    Incrito / Shrestha
                  </span>
                </div>

                <div>
                  <span className="text-3xl sm:text-4xl md:text-5xl font-serif italic text-slate-900 block mb-1 ">
                    1st
                  </span>
                  <span className="text-[11px] sm:text-xs text-slate-500 uppercase tracking-wider font-mono block leading-tight">
                    Inter-College Award
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono block mt-1">
                    CMR University
                  </span>
                </div>
              </div>

              {/* Engineering Philosophy Quote */}
              <div className="pt-4 pointer-events-auto">
                <div className="p-4 sm:p-5 rounded-2xl liquid-glass border border-slate-200 flex items-center gap-3.5">
                  <Quote className="w-5 h-5 text-slate-400 shrink-0 rotate-180" />
                  <p className="text-xs sm:text-sm font-mono text-slate-700 italic tracking-wide">
                    &ldquo;Build with clarity. Improve with consistency. Deliver with purpose.&rdquo;
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
