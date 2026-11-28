import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight, Github, Linkedin, Sparkles } from 'lucide-react';
import { personalInfo } from '@/lib/portfolio-data';

export const ContactSection = ({
  id = 'contact',
  onBookCallClick,
  onOurWorkClick,
}) => {
  const [copied, setCopied] = useState(false);

  const handleBookCallClick = (e) => {
    if (onBookCallClick) {
      e.preventDefault();
      onBookCallClick();
    }
  };

  const scrollToSection = (e, selector) => {
    e.preventDefault();
    if (selector === '#projects' && onOurWorkClick) {
      onOurWorkClick();
      return;
    }
    const target = document.querySelector(selector) || (selector === '#projects' ? document.querySelector('#about') : null);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyEmail = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const renderActionButtons = () => (
    <div className="flex flex-col gap-3 w-full lg:w-[280px] xl:w-[300px]">
      {/* 1. Email Me */}
      <a
        href={`mailto:${personalInfo.email}?subject=Software%20Engineering%20Opportunities%20%26%20Collaboration`}
        className="group w-full min-h-[48px] bg-black hover:bg-neutral-900 text-white border border-white/20 hover:border-white/40 px-4 sm:px-5 py-3.5 lg:py-3 text-sm rounded-xl cursor-pointer flex items-center justify-between font-mono transition-all duration-300 shadow-sm active:scale-[0.98]"
        data-cursor="CONTACT"
      >
        <div className="flex items-center gap-3">
          <Mail className="w-4 h-4 text-white shrink-0" />
          <span className="font-medium">Email Me</span>
        </div>
        <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
      </a>

      {/* 2. LinkedIn */}
      <a
        href={personalInfo.socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group w-full min-h-[48px] bg-black hover:bg-neutral-900 text-white border border-white/20 hover:border-white/40 px-4 sm:px-5 py-3.5 lg:py-3 text-sm rounded-xl cursor-pointer flex items-center justify-between font-mono transition-all duration-300 shadow-sm active:scale-[0.98]"
        data-cursor="LINKEDIN"
      >
        <div className="flex items-center gap-3">
          <Linkedin className="w-4 h-4 text-white shrink-0" />
          <span className="font-medium">LinkedIn</span>
        </div>
        <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
      </a>

      {/* 3. GitHub */}
      <a
        href={personalInfo.socials.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group w-full min-h-[48px] bg-black hover:bg-neutral-900 text-white border border-white/20 hover:border-white/40 px-4 sm:px-5 py-3.5 lg:py-3 text-sm rounded-xl cursor-pointer flex items-center justify-between font-mono transition-all duration-300 shadow-sm active:scale-[0.98]"
        data-cursor="GITHUB"
      >
        <div className="flex items-center gap-3">
          <Github className="w-4 h-4 text-white shrink-0" />
          <span className="font-medium">GitHub</span>
        </div>
        <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
      </a>

      {/* 4. Download Résumé */}
      <a
        href={personalInfo.resumePdf}
        target="_blank"
        rel="noopener noreferrer"
        className="group w-full min-h-[48px] bg-black hover:bg-neutral-900 text-white border border-white/20 hover:border-white/40 px-4 sm:px-5 py-3.5 lg:py-3 text-sm rounded-xl cursor-pointer flex items-center justify-between font-mono transition-all duration-300 shadow-sm active:scale-[0.98]"
        data-cursor="RESUME"
      >
        <div className="flex items-center gap-3">
          <ArrowRight className="w-4 h-4 text-white shrink-0" />
          <span className="font-medium">Download Résumé</span>
        </div>
        <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
      </a>
    </div>
  );

  return (
    <section
      id={id}
      className="relative w-full bg-black border-t border-white/10 overflow-hidden cursor-default"
    >
      {/* Unified Responsive Billboard (Mobile-first stack -> Desktop 3538/1216 split) */}
      <div className="relative w-full px-4 sm:px-8 pt-10 pb-8 lg:p-0 lg:flex lg:aspect-[3538/1216] lg:max-h-[85vh] lg:items-center overflow-hidden bg-black space-y-6 lg:space-y-0">

        {/* Banner Image – card on mobile, full-bleed background on desktop */}
        <div className="relative w-full aspect-[3538/1216] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black lg:absolute lg:inset-0 lg:z-0 lg:aspect-auto lg:rounded-none lg:border-0 lg:shadow-none">
          <img
            src="/cta.png"
            alt="Portrait of Praveen P, Cloud and Full Stack Engineer"
            width={3538}
            height={1216}
            className="w-full h-full object-contain object-center pointer-events-none select-none"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Desktop Scrim Gradients – black left scrim so text stays readable over the portrait */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 via-40% to-transparent pointer-events-none z-[1]" aria-hidden="true" />
        <div className="hidden lg:block absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black to-transparent pointer-events-none z-[1]" aria-hidden="true" />
        <div className="hidden lg:block absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black to-transparent pointer-events-none z-[1]" aria-hidden="true" />

        {/* Content Block: Mobile-first Vertical Stack -> Desktop Left Narrative + Right Stacked Buttons */}
        <div className="relative z-10 w-full lg:h-full flex flex-col lg:flex-row items-start lg:items-center justify-between px-0 lg:px-8 xl:px-12 py-0 gap-6 sm:gap-8 text-left">

          {/* LEFT SIDE OF SCREEN: Narrative & Title */}
          <div className="w-full lg:max-w-[360px] xl:max-w-[420px] flex flex-col justify-center space-y-2.5 sm:space-y-3">
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/20 text-white/80 text-[10px] sm:text-[11px] xl:text-xs font-mono uppercase tracking-widest shadow-sm w-fit max-w-full">
              <Sparkles className="w-3.5 h-3.5 text-white/80 shrink-0" />
              <span className="truncate">/07 — CONTACT · LET'S BUILD TOGETHER</span>
            </div>

            {/* Main Heading */}
            <h2 className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-extrabold uppercase font-mono tracking-tight text-white leading-[1.08]">
              LET'S BUILD <span className="text-white">TOGETHER.</span>
            </h2>

            {/* Subheading */}
            <p className="text-white/80 text-sm sm:text-base font-light font-serif italic">
              I build scalable applications, backend systems, and cloud-powered solutions.
            </p>

            {/* Description */}
            <p className="text-white/60 text-xs sm:text-sm font-light leading-relaxed">
              I'm open to full-time software engineering opportunities and technical collaborations. Let's connect and build something meaningful.
            </p>
          </div>

          {/* RIGHT SIDE OF SCREEN: Vertically Stacked Buttons */}
          <div className="w-full lg:w-auto flex justify-start lg:justify-end">
            {renderActionButtons()}
          </div>

        </div>
      </div>

      {/* Direct Contact Details Strip across the bottom – Mobile-first grid -> Desktop flex */}
      <div className="w-full border-t border-white/10 bg-black pt-5 pb-[max(20px,env(safe-area-inset-bottom,20px))] px-4 sm:px-8 md:px-12 lg:px-12 xl:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row lg:flex-wrap items-start lg:items-center justify-between gap-3.5 sm:gap-4 lg:gap-6 text-xs text-white/60 font-mono">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-white/70 shrink-0" />
            <span className="truncate">Bengaluru, Karnataka, India</span>
          </div>

          <div className="flex items-center gap-2 min-w-0">
            <Mail className="w-3.5 h-3.5 text-white/70 shrink-0" />
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-white/70 hover:text-white hover:underline transition-colors cursor-pointer truncate py-0.5"
            >
              {personalInfo.email}
            </a>
          </div>

          <div className="flex items-center gap-2 min-w-0">
            <Phone className="w-3.5 h-3.5 text-white/70 shrink-0" />
            <a
              href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
              className="text-white/70 hover:text-white hover:underline transition-colors cursor-pointer py-0.5"
            >
              {personalInfo.phone}
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border border-white/15 transition-colors cursor-pointer active:scale-95"
            >
              <Github className="w-3.5 h-3.5 text-white/80" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border border-white/15 transition-colors cursor-pointer active:scale-95"
            >
              <Linkedin className="w-3.5 h-3.5 text-white/80" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-1">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.3)] shrink-0" />
            <span className="text-white/80 font-medium">Available for Full-time Roles &amp; Cloud Projects</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
