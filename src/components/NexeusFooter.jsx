import React from "react";
import { personalInfo } from "@/lib/portfolio-data";

export const NexeusFooter = () => {
  return (
    <footer
      id="footer"
      className="relative w-full bg-black border-t border-white/10 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-10 sm:py-14 flex flex-col gap-10">

        {/* Top Row: Brand + Navigation */}
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-16">

          {/* Brand Block */}
          <div className="flex flex-col gap-3 max-w-xs">
            <div className="flex items-center gap-3">
              <svg
                className="w-6 h-6 shrink-0"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M 45.13 1.28 L 54.87 1.28 L 54.87 42.42 L 45.13 38.09 Z" fill="#fff" />
                <path d="M 79.47 12.10 L 87.90 20.53 L 58.80 49.62 L 53.45 38.13 Z" fill="#fff" />
                <path d="M 98.72 45.13 L 98.72 54.87 L 57.58 54.87 L 61.91 45.13 Z" fill="#fff" />
                <path d="M 87.90 79.47 L 79.47 87.90 L 50.38 58.80 L 61.87 53.45 Z" fill="#fff" />
                <path d="M 54.87 98.72 L 45.13 98.72 L 45.13 57.58 L 54.87 61.91 Z" fill="#fff" />
                <path d="M 20.53 87.90 L 12.10 79.47 L 41.20 50.38 L 46.55 61.87 Z" fill="#fff" />
                <path d="M 1.28 54.87 L 1.28 45.13 L 42.42 45.13 L 38.09 54.87 Z" fill="#fff" />
                <path d="M 12.10 20.53 L 20.53 12.10 L 49.62 41.20 L 38.13 46.55 Z" fill="#fff" />
              </svg>
              <span className="text-lg sm:text-xl font-semibold tracking-wide font-mono">PRAVEEN</span>
            </div>
            <p className="text-xs sm:text-sm text-white/60 font-mono leading-relaxed">
              Cloud &amp; Full Stack Engineer. Building scalable web applications, serverless APIs, and modern cloud systems.
            </p>
          </div>

          {/* Navigation Columns */}
          <nav className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10" aria-label="Footer Navigation">
            <div className="flex flex-col gap-3">
              <h3 className="text-[10px] font-mono font-bold tracking-widest text-white/50 uppercase">Projects</h3>
              <ul className="flex flex-col gap-2">
                <li><a href="#projects" className="text-xs sm:text-sm text-white/80 hover:text-white font-mono transition-colors">MONARC ERP</a></li>
                <li><a href="#projects" className="text-xs sm:text-sm text-white/80 hover:text-white font-mono transition-colors">LUNA Health System</a></li>
                <li><a href="#projects" className="text-xs sm:text-sm text-white/80 hover:text-white font-mono transition-colors">Road Safety Monitor</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-[10px] font-mono font-bold tracking-widest text-white/50 uppercase">Stack</h3>
              <ul className="flex flex-col gap-2">
                <li><a href="#stack" className="text-xs sm:text-sm text-white/80 hover:text-white font-mono transition-colors">React &amp; Node.js</a></li>
                <li><a href="#stack" className="text-xs sm:text-sm text-white/80 hover:text-white font-mono transition-colors">AWS Lambda &amp; S3</a></li>
                <li><a href="#stack" className="text-xs sm:text-sm text-white/80 hover:text-white font-mono transition-colors">Java &amp; SQL</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-[10px] font-mono font-bold tracking-widest text-white/50 uppercase">Journey</h3>
              <ul className="flex flex-col gap-2">
                <li><a href="#about" className="text-xs sm:text-sm text-white/80 hover:text-white font-mono transition-colors">About Praveen</a></li>
                <li><a href="#experience" className="text-xs sm:text-sm text-white/80 hover:text-white font-mono transition-colors">Engineering Journey</a></li>
                <li><a href="#education" className="text-xs sm:text-sm text-white/80 hover:text-white font-mono transition-colors">BCA Cloud (8.1)</a></li>
                <li><a href="#contact" className="text-xs sm:text-sm text-white/80 hover:text-white font-mono transition-colors">Direct Inquiry</a></li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10" />

        {/* Bottom Row: Legal + Socials */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <p className="text-xs text-white/50 font-mono">
            © 2026 Praveen P. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {/* LinkedIn */}
            <a
              href={personalInfo.socials.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white/80 hover:text-white transition-all active:scale-95"
            >
              <svg viewBox="0 0 30 30" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path d="M24 0H6C2.7 0 0 2.7 0 6v18c0 3.3 2.7 6 6 6h18c3.3 0 6-2.7 6-6V6c0-3.3-2.7-6-6-6zM9 24.6H5V11.8h4v12.8zM7 9.8c-1.3 0-2.3-1-2.3-2.3S5.7 5.2 7 5.2s2.3 1 2.3 2.3-1 2.3-2.3 2.3zm18 14.8h-4v-6.3c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3v6.4h-4V11.8h3.8v1.7h.1c.5-1 1.8-2.1 3.8-2.1 4.1 0 4.8 2.7 4.8 6.2v7z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href={personalInfo.socials.github}
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white/80 hover:text-white transition-all active:scale-95"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            {/* Email */}
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white/80 hover:text-white transition-all active:scale-95"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default NexeusFooter;
