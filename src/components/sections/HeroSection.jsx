import React, { useState, useEffect, useRef, useCallback } from "react";
import { ArrowDown, Check, Copy, ExternalLink, FileText, Mail, Sparkles, Terminal } from "lucide-react";
import { personalInfo } from "@/lib/portfolio-data";
import SideRays from "../ui/SideRays";

// Typewriter hook matching the AI Studio specification
function useTypewriter(
  text,
  speed = 34,
  startDelay = 400,
  enabled = true
) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let timeoutId;
    let intervalId;
    let currentIndex = 0;

    timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        if (currentIndex < text.length) {
          currentIndex++;
          setDisplayed(text.slice(0, currentIndex));
        } else {
          setDone(true);
          clearInterval(intervalId);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay, enabled]);

  return { displayed, done };
}

export const HeroSection = ({ isLoaded = false }) => {
  const [buttonsVisible, setButtonsVisible] = useState(false);

  const [copied, setCopied] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  // Video mouse scrubbing references
  const videoRef = useRef(null);
  const prevXRef = useRef(null);
  const targetTimeRef = useRef(0);
  const isSeekingRef = useRef(false);
  const lastSeekTimeRef = useRef(0);

  // Typewriter hook for hero message — triggered only after preloader unmasks
  const { displayed, done } = useTypewriter(
    "Building scalable web applications, secure backend systems, and cloud-powered products.",
    34,
    450,
    isLoaded
  );

  // Buttons become visible 350ms after preloader reveals content
  useEffect(() => {
    if (!isLoaded) return;
    const timer = setTimeout(() => {
      setButtonsVisible(true);
    }, 350);
    return () => clearTimeout(timer);
  }, [isLoaded]);


  // Handle video seeked event
  const handleSeeked = useCallback(() => {
    isSeekingRef.current = false;
  }, []);

  // Initialize video frame once metadata loaded
  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      targetTimeRef.current = 0;
      video.currentTime = 0.001;
    }
  }, []);

  // Scrub video on horizontal mouse movement & touch with hardware-friendly throttling
  useEffect(() => {
    let animId = null;

    const performSeek = (nextTarget) => {
      const now = performance.now();
      if (now - lastSeekTimeRef.current < 60) return; // Cap seeking at ~16fps to prevent decoder lock
      lastSeekTimeRef.current = now;

      if (!isSeekingRef.current) {
        isSeekingRef.current = true;
        animId = requestAnimationFrame(() => {
          const video = videoRef.current;
          if (video && !Number.isNaN(nextTarget)) {
            if (typeof video.fastSeek === "function") {
              video.fastSeek(nextTarget);
            } else {
              video.currentTime = nextTarget;
            }
          }
        });
      }
    };

    const handleMouseMove = (e) => {
      if (window.scrollY > window.innerHeight) return;

      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) {
        prevXRef.current = e.clientX;
        return;
      }

      if (prevXRef.current === null) {
        prevXRef.current = e.clientX;
        return;
      }

      const delta = e.clientX - prevXRef.current;
      prevXRef.current = e.clientX;

      const SENSITIVITY = 0.6;
      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      let nextTarget = targetTimeRef.current + timeOffset;
      nextTarget = Math.max(0, Math.min(video.duration, nextTarget));
      targetTimeRef.current = nextTarget;

      performSeek(nextTarget);
    };

    const handleTouchMove = (e) => {
      if (window.scrollY > window.innerHeight) return;
      if (e.touches.length === 0) return;
      const clientX = e.touches[0].clientX;
      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) {
        prevXRef.current = clientX;
        return;
      }

      if (prevXRef.current === null) {
        prevXRef.current = clientX;
        return;
      }

      const delta = clientX - prevXRef.current;
      prevXRef.current = clientX;

      const SENSITIVITY = 0.6;
      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      let nextTarget = targetTimeRef.current + timeOffset;
      nextTarget = Math.max(0, Math.min(video.duration, nextTarget));
      targetTimeRef.current = nextTarget;

      performSeek(nextTarget);
    };

    const handleTouchEnd = () => {
      prevXRef.current = null;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  // Copy email to clipboard
  const handleCopyEmail = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100dvh] overflow-hidden select-none bg-[#F8FAFC] text-[#0F172A] flex flex-col justify-between text-left"
      style={{
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Mobile Hero Character Graphic (moblie.png) — strictly for mobile view, centered and anchored at bottom */}
      <div className="block md:hidden absolute inset-x-0 bottom-0 h-[46vh] min-h-[300px] max-h-[440px] pointer-events-none z-0 flex justify-center items-end">
        <img
          src="/projects/moblie.png"
          alt="Praveen P"
          className="h-full w-auto max-w-none object-contain object-bottom pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Desktop Background Video (mouse-scrub controlled on desktop) */}
      <video
        ref={videoRef}
        src="/hero-video.mp4?v=2"
        className="hidden md:block absolute inset-0 z-0 w-full h-full object-cover pointer-events-none md:object-[70%_center] md:translate-y-0 md:scale-100"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        onLoadedMetadata={handleLoadedMetadata}
        onSeeked={handleSeeked}
      />

      {/* Soft light top gradient on mobile for flawless text contrast & seamless blend */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-white/90 via-white/40 to-transparent pointer-events-none z-[1] md:hidden" aria-hidden="true" />

      {/* Volumetric SideRays Light Beams — in Hero Section only */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden" aria-hidden="true">
        <SideRays
          origin="top-right"
          rayColor1="#FFC46B"
          rayColor2="#96c8ff"
          blend={0.6}
          speed={2.5}
          intensity={2}
          spread={2}
          density={5}
          sharpness={0.5}
          falloff={1.6}
          glow={1}
          saturation={1}
          dust={0.2}
          followMouse={true}
          mouseInfluence={0.5}
          opacity={0.85}
          className="w-full h-full"
        />
      </div>

      {/* Subtle bottom gradient to blend into light portfolio chapters & provide contrast for bottom indicators */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/70 to-transparent pointer-events-none z-[2]" />

      {/* TOP SPACER for Fixed Floating Navbar */}
      <div className="w-full h-20 sm:h-24 pointer-events-none shrink-0" aria-hidden="true" />

      {/* HERO MAIN INTERACTIVE CONTENT */}
      <div className="relative z-[3] w-full flex-1 flex flex-col justify-start md:justify-center px-4 sm:px-8 md:px-12 pointer-events-none">
        <div className="max-w-xl md:max-w-2xl relative z-10 pointer-events-auto w-full flex flex-col items-center text-center md:items-start md:text-left mx-auto md:mx-0">
          
          {/* 1. Identity & Role Intro */}
          <div className="mb-2 sm:mb-4 flex flex-col items-center md:items-start">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono bg-white/40 text-black border border-black/10 backdrop-blur-md mb-2.5 sm:mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Full Stack Developer · Cloud Specialist</span>
            </div>
            <h1 className="text-[36px] min-[380px]:text-[44px] sm:text-5xl md:text-6xl font-serif text-black font-bold tracking-tight leading-[1.05] text-center md:text-left">
              Praveen P
              <span className="sr-only"> — Cloud &amp; Full Stack Engineer</span>
            </h1>
          </div>

          {/* 2. Typewriter Headline (full text always in DOM for SEO & screen readers) */}
          <p
            className="text-black/90 mb-5 sm:mb-6 font-normal leading-snug sm:leading-relaxed text-[15px] sm:text-base md:text-xl text-center md:text-left max-w-[340px] sm:max-w-md md:max-w-xl mx-auto md:mx-0"
            style={{ minHeight: "44px" }}
          >
            <span className="sr-only">
              Building scalable web applications, secure backend systems, and cloud-powered products.
            </span>
            <span aria-hidden="true">
              {displayed}
              {!done && (
                <span className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] animate-blink" />
              )}
            </span>
          </p>

          {/* 3. Action Pill Links — Matches exact mobile reference layout */}
          <div
            className="flex flex-col items-center md:items-start justify-center md:justify-start gap-2.5 max-w-lg w-full"
            style={{
              opacity: buttonsVisible ? 1 : 0,
              transform: buttonsVisible ? "translateY(0)" : "translateY(8px)",
              transition: "opacity 0.4s ease, transform 0.4s ease",
            }}
          >
            {/* Row 1: Featured Projects + Work Experience */}
            <div className="flex items-center justify-center gap-2.5 w-full md:w-auto">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("projects");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center bg-white text-black border border-black/25 rounded-full text-[13px] sm:text-[14px] font-medium px-4 sm:px-6 py-2.5 whitespace-nowrap hover:bg-black hover:text-white transition-all duration-200 cursor-pointer shadow-xs active:scale-95"
              >
                Featured Projects ✦
              </a>

              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("experience");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center bg-white text-black border border-black/25 rounded-full text-[13px] sm:text-[14px] font-medium px-4 sm:px-6 py-2.5 whitespace-nowrap hover:bg-black hover:text-white transition-all duration-200 cursor-pointer shadow-xs active:scale-95"
              >
                Work Experience
              </a>
            </div>

            {/* Row 2: View CV / Resume */}
            <div className="flex items-center justify-center w-full md:w-auto">
              <a
                href={personalInfo.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-white text-black border border-black/25 rounded-full text-[13px] sm:text-[14px] font-medium px-6 py-2.5 whitespace-nowrap hover:bg-black hover:text-white transition-all duration-200 cursor-pointer shadow-xs active:scale-95"
              >
                <span>View CV / Resume</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>

            {/* Row 3: Email copy pill */}
            <div className="flex items-center justify-center w-full md:w-auto">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="relative group inline-flex items-center justify-center bg-black text-white border border-black rounded-full text-[13px] sm:text-[14px] font-mono px-6 py-2.5 gap-2 hover:bg-black/85 transition-all duration-200 cursor-pointer shadow-md active:scale-95 max-w-full"
                title="Click to copy email address"
              >
                <span className="truncate">{personalInfo.email}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#00D2FF] shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-white/70 group-hover:text-white shrink-0" />
                )}

                {/* Copied feedback badge */}
                {copied && (
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-[#00D2FF] font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-[#00D2FF]/30 shadow-lg pointer-events-none animate-bounce">
                    Copied!
                  </span>
                )}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* BOTTOM SCROLL INDICATOR */}
      <div className="relative z-[3] pb-[max(16px,env(safe-area-inset-bottom,16px))] pt-2 px-4 sm:px-8 flex items-center justify-between w-full pointer-events-auto">
        <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-slate-600">
          <span>→ Drag horizontally to scrub visuals</span>
        </div>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("about");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-slate-300 bg-white/85 hover:bg-white backdrop-blur-md text-slate-900 text-[10px] sm:text-xs font-mono tracking-wider transition-all cursor-pointer shadow-md active:scale-95"
        >
          <span>EXPLORE ARCHITECTURE</span>
          <ArrowDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0284C7] group-hover:translate-y-0.5 transition-transform animate-bounce" />
        </a>
      </div>

      {/* INTERACTIVE DETAIL MODAL */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white text-black p-5 sm:p-8 rounded-2xl max-w-lg w-full shadow-2xl relative border border-black/10 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4 border-b border-black/10 pb-3">
              <div className="flex items-center gap-2">
                <span
                  className="text-xl sm:text-2xl tracking-tight text-black font-semibold"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {activeModal}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-black/60 hover:text-black text-2xl leading-none p-1 cursor-pointer transition-colors"
                aria-label="Close dialog"
              >
                ✕
              </button>
            </div>

            <div className="text-sm sm:text-base text-black/85 mb-6 leading-relaxed space-y-3 font-normal">
              <p>
                <strong>Praveen P</strong> is a Cloud &amp; Full Stack Engineer based in Bengaluru, Karnataka, India. Specializing in MERN stack, Spring Boot, serverless AWS Lambda architectures, and database optimization.
              </p>
              <div className="p-3.5 rounded-xl bg-black/5 border border-black/10 text-xs font-mono space-y-1">
                <div>• Capstone: MONARC SaaS ERP (Multi-Tenant, 1000+ Concurrent Users)</div>
                <div>• Production: 15+ REST APIs deployed with AWS Lambda &amp; DynamoDB</div>
                <div>• Academics: BCA Cloud Computing, CMR University (CGPA 8.1) · NPTEL Elite</div>
              </div>
              <p className="text-xs text-black/60 font-mono">
                Direct Contact: {personalInfo.email} · Bengaluru, Karnataka, India
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-end gap-2 sm:gap-3 pt-3 border-t border-black/10">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 text-xs uppercase tracking-wider text-black/70 hover:text-black border border-black/20 rounded-full cursor-pointer hover:bg-black/5 transition-colors text-center"
              >
                Close
              </button>

              <a
                href={personalInfo.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs uppercase tracking-wider border border-black rounded-full cursor-pointer hover:bg-black hover:text-white transition-colors text-center"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View CV</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setActiveModal(null);
                  const el = document.getElementById("projects");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs uppercase tracking-wider bg-black text-white rounded-full cursor-pointer hover:bg-black/85 transition-colors text-center"
              >
                <span>Explore Projects</span>
              </button>

              <a
                href={`mailto:${personalInfo.email}?subject=Project%20Collaboration`}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2 text-xs uppercase tracking-wider bg-black text-white rounded-full cursor-pointer hover:bg-black/85 transition-colors font-medium text-center"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Praveen</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
