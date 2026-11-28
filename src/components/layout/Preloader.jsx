import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const MIN_DISPLAY_TIME = 1450; // ~1.5s–2.5s cinematic window
const MAX_WAIT_TIME = 2500;

const LETTERS = ["P", "R", "A", "V", "E", "E", "N"];

// Minimal atmospheric particles for desktop only (not busy)
const DESKTOP_PARTICLES = [
  { id: 1, x: "18%", y: "24%", size: 3, delay: 0.2, duration: 7, color: "#C6FF00" },
  { id: 2, x: "76%", y: "18%", size: 2, delay: 0.8, duration: 9, color: "#5DEBFF" },
  { id: 3, x: "62%", y: "72%", size: 3, delay: 0.5, duration: 8, color: "#C6FF00" },
  { id: 4, x: "32%", y: "78%", size: 2, delay: 1.1, duration: 10, color: "#5DEBFF" },
];

const getStatusLabel = (progress) => {
  if (progress >= 98) return "READY";
  if (progress >= 65) return "SYNCHRONIZING";
  if (progress >= 30) return "CALIBRATING";
  return "INITIALIZING";
};

/**
 * Custom Brushed-Metal Chrome "P" Monogram
 * Assembles from two moving geometric chrome shapes (vertical stem + curved bowl)
 */
const ChromeMonogram = ({ size = 96, reducedMotion = false }) => {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size * 1.65, height: size * 1.65 }}
    >
      {/* Slowly rotating orbital ring (1000ms onward) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{
          opacity: 1,
          scale: 1,
          rotate: reducedMotion ? 0 : 360,
        }}
        transition={{
          opacity: { duration: 0.5, delay: 0.75 },
          scale: { duration: 0.7, delay: 0.75, ease: [0.16, 1, 0.3, 1] },
          rotate: { duration: 14, repeat: Infinity, ease: "linear", delay: 0.9 },
        }}
        className="absolute inset-0 rounded-full border border-white/15"
      >
        {/* Orbital Accent Nodes */}
        <span className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C6FF00] shadow-[0_0_10px_#C6FF00]" />
        <span className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#5DEBFF] shadow-[0_0_10px_#5DEBFF]" />
      </motion.div>

      {/* Inner subtle cyan precision ring */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute inset-3 rounded-full border border-[#5DEBFF]/20"
      />

      {/* Brushed Chrome "P" SVG assembling from two shapes */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="chromeStem" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="32%" stopColor="#B8C0CC" />
            <stop offset="55%" stopColor="#F8FAFC" />
            <stop offset="80%" stopColor="#525A65" />
            <stop offset="100%" stopColor="#D1D5DB" />
          </linearGradient>
          <linearGradient id="chromeBowl" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="35%" stopColor="#94A3B8" />
            <stop offset="60%" stopColor="#FFFFFF" />
            <stop offset="88%" stopColor="#475569" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="limeEdge" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C6FF00" />
            <stop offset="100%" stopColor="#5DEBFF" />
          </linearGradient>
        </defs>

        {/* Shape 1: Vertical Chrome Stem — slides up & in (400ms–900ms) */}
        <motion.path
          d="M24 14 H39 V86 H24 Z"
          fill="url(#chromeStem)"
          initial={reducedMotion ? { opacity: 1 } : { y: 26, x: -12, opacity: 0 }}
          animate={{ y: 0, x: 0, opacity: 1 }}
          transition={{ duration: 0.52, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Shape 2: Curved Chrome P Bowl — slides down & left to lock with stem (450ms–950ms) */}
        <motion.path
          d="M39 14 H60 C75.5 14 86 24 86 38.5 C86 53 75.5 63 60 63 H39 V49 H58.5 C66.5 49 71.5 44.5 71.5 38.5 C71.5 32.5 66.5 28 58.5 28 H39 V14 Z"
          fill="url(#chromeBowl)"
          initial={reducedMotion ? { opacity: 1 } : { y: -22, x: 16, opacity: 0 }}
          animate={{ y: 0, x: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Micro Electric Accent Seam */}
        <motion.rect
          x="39"
          y="14"
          width="1.8"
          height="72"
          fill="url(#limeEdge)"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 0.85 }}
          transition={{ duration: 0.4, delay: 0.85, ease: "easeOut" }}
          style={{ transformOrigin: "39px 50px" }}
        />
      </svg>
    </div>
  );
};

export const Preloader = ({ onComplete, sceneReady = false }) => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const reducedMotion = useReducedMotion();

  const callbackRef = useRef(onComplete);
  const readyRef = useRef(false);
  const completedRef = useRef(false);
  const startTimeRef = useRef(0);
  const previousOverflowRef = useRef("");

  useEffect(() => {
    callbackRef.current = onComplete;
  }, [onComplete]);

  // Readiness tracking (window load + fonts + WebGL scene + safety cap)
  useEffect(() => {
    let windowLoaded = document.readyState === "complete";
    let fontsLoaded = !document.fonts?.ready;
    let sceneLoaded = sceneReady;
    let disposed = false;

    startTimeRef.current = performance.now();
    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const checkReady = () => {
      if (disposed) return;
      if (windowLoaded && fontsLoaded && sceneLoaded) {
        readyRef.current = true;
        setIsReady(true);
      }
    };

    const handleWindowLoad = () => {
      windowLoaded = true;
      checkReady();
    };

    const handleSceneReady = () => {
      sceneLoaded = true;
      checkReady();
    };

    if (!windowLoaded) {
      window.addEventListener("load", handleWindowLoad, { once: true });
    }
    window.addEventListener("threejs-scene-ready", handleSceneReady, { once: true });

    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          fontsLoaded = true;
          checkReady();
        })
        .catch(() => {
          fontsLoaded = true;
          checkReady();
        });
    }

    checkReady();

    // Never delay the portfolio indefinitely
    const safetyTimeout = window.setTimeout(() => {
      if (disposed) return;
      readyRef.current = true;
      setIsReady(true);
    }, MAX_WAIT_TIME);

    return () => {
      disposed = true;
      window.removeEventListener("load", handleWindowLoad);
      window.removeEventListener("threejs-scene-ready", handleSceneReady);
      window.clearTimeout(safetyTimeout);
      document.body.style.overflow = previousOverflowRef.current;
    };
  }, [sceneReady]);

  // Smooth progress counter without getting stuck at 99%
  useEffect(() => {
    const interval = window.setInterval(() => {
      const elapsed = performance.now() - startTimeRef.current;
      const minElapsed = elapsed >= MIN_DISPLAY_TIME;

      setProgress((prev) => {
        if (readyRef.current && minElapsed) {
          const next = Math.min(100, prev + 7);
          if (next >= 100) {
            window.clearInterval(interval);
            window.setTimeout(() => {
              setIsExiting(true);
            }, 140);
          }
          return next;
        }
        // Smooth climb up to 88% while awaiting scene/assets
        const step = prev < 50 ? 2.4 : prev < 75 ? 1.5 : 0.7;
        return Math.min(88, Math.round(prev + step));
      });
    }, 30);

    return () => window.clearInterval(interval);
  }, [isReady]);

  const handleExitComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = previousOverflowRef.current;
    callbackRef.current?.();
  }, []);

  const statusLabel = getStatusLabel(progress);

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {!isExiting && (
        <motion.div
          key="digital-ignition-preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: reducedMotion ? 0 : "-100%",
            opacity: reducedMotion ? 0 : 1,
            transition: reducedMotion
              ? { duration: 0.15 }
              : { duration: 0.65, ease: [0.76, 0, 0.24, 1], delay: 0.12 },
          }}
          className="fixed inset-0 z-[9999] overflow-hidden bg-[#F8FAFC] text-[#0F172A] select-none"
          aria-label="Loading portfolio"
        >
          {/* ============================================================== */}
          {/* SHARED TEXTURE: Subtle Technical Grid + Film Grain + Ambient   */}
          {/* ============================================================== */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {/* Subtle Technical Grid */}
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(15,23,42,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.22) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
              }}
            />
            {/* Soft Electric Cyan & Lime Ambient Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(2,132,199,0.08),transparent_55%),radial-gradient(circle_at_75%_25%,rgba(132,204,22,0.08),transparent_45%)]" />
            {/* Subtle SVG Noise Grain */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              }}
            />
          </div>

          {/* ============================================================== */}
          {/* 0–400ms: INITIAL LIME ENERGY IGNITION LINE                     */}
          {/* ============================================================== */}
          {!reducedMotion && (
            <motion.div
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: 1, opacity: [1, 1, 0] }}
              transition={{ duration: 0.48, times: [0, 0.55, 1], ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 bg-[#C6FF00] shadow-[0_0_24px_#C6FF00] z-30 pointer-events-none origin-left"
              aria-hidden="true"
            />
          )}

          {/* ============================================================== */}
          {/* EXIT: PORTAL LIME ENERGY WIPE                                  */}
          {/* ============================================================== */}
          {!reducedMotion && (
            <motion.div
              initial={{ scaleY: 0 }}
              exit={{
                scaleY: 1,
                transition: { duration: 0.32, ease: [0.76, 0, 0.24, 1] },
              }}
              className="fixed inset-0 bg-[#C6FF00] z-40 pointer-events-none origin-bottom"
              aria-hidden="true"
            />
          )}

          {/* ============================================================== */}
          {/* 1. DESKTOP COMPOSITION — Cinematic Wide-Screen Asymmetrical    */}
          {/* ============================================================== */}
          <div className="hidden md:flex relative z-10 flex-col justify-between w-full h-full px-10 lg:px-16 py-10">
            {/* Desktop Minimal Floating Particles (only 4) */}
            {!reducedMotion &&
              DESKTOP_PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: [0, 0.6, 0], y: [-10, 14, -10] }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    left: p.x,
                    top: p.y,
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color,
                    boxShadow: `0 0 8px ${p.color}`,
                  }}
                />
              ))}

            {/* TOP ROW: TOP LEFT -> P / PORTFOLIO */}
            <header className="flex items-center justify-between w-full">
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.35 }}
                className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-slate-800 uppercase"
              >
                <span className="w-2 h-2 rounded-full bg-[#84CC16] shadow-[0_0_10px_#84CC16]" />
                <span>P / PORTFOLIO</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.45 }}
                className="font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase"
              >
                DIGITAL IGNITION
              </motion.div>
            </header>

            {/* MIDDLE STAGE: Left Oversized PRAVEEN | Center Chrome P | Right Live % */}
            <div className="grid grid-cols-12 items-center w-full my-auto gap-4">
              {/* LEFT: Oversized Staggered PRAVEEN Typography */}
              <div className="col-span-5 flex flex-col justify-center overflow-hidden">
                <div className="flex items-baseline overflow-hidden">
                  {LETTERS.map((letter, index) => (
                    <motion.span
                      key={index}
                      initial={reducedMotion ? { opacity: 1 } : { y: 65, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.42 + index * 0.055,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="text-5xl lg:text-7xl xl:text-[5.5rem] font-black tracking-tighter text-[#0F172A] leading-none font-sans"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="h-[2px] w-24 bg-gradient-to-r from-[#84CC16] to-[#0284C7] mt-3 origin-left"
                />
              </div>

              {/* CENTER: Custom Chrome P Monogram inside Rotating Orbital Ring */}
              <div className="col-span-3 flex items-center justify-center">
                <ChromeMonogram size={88} reducedMotion={!!reducedMotion} />
              </div>

              {/* RIGHT: Live Loading Percentage & Short Status Text */}
              <div className="col-span-4 flex flex-col items-end justify-center text-right">
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="flex items-baseline gap-1 font-mono"
                >
                  <span className="text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-[#0F172A] tabular-nums">
                    {String(progress).padStart(2, "0")}
                  </span>
                  <span className="text-2xl lg:text-3xl font-bold text-[#0284C7]">%</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  className="mt-2 flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      statusLabel === "READY" ? "bg-[#84CC16]" : "bg-[#0284C7] animate-pulse"
                    }`}
                  />
                  <span className={statusLabel === "READY" ? "text-[#0284C7] font-bold" : "text-slate-500"}>
                    {statusLabel}
                  </span>
                </motion.div>
              </div>
            </div>

            {/* BOTTOM ROW: Thin Electric Lime Progress Track + BOTTOM RIGHT Caption */}
            <footer className="w-full space-y-3">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                <span>CLOUD &amp; FULL STACK ARCHITECTURE</span>
                <span className="text-slate-700">BUILDING DIGITAL EXPERIENCES</span>
              </div>

              {/* Thin Full-Width Electric Lime Progress Track */}
              <div className="w-full h-[2px] bg-slate-200 overflow-hidden relative rounded-full">
                <div
                  className="h-full bg-gradient-to-r from-[#0284C7] via-[#84CC16] to-[#84CC16] transition-all duration-100 ease-out shadow-[0_0_16px_#84CC16]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </footer>
          </div>

          {/* ============================================================== */}
          {/* 2. MOBILE COMPOSITION — Vertical App Launch Screen             */}
          {/* ============================================================== */}
          <div className="flex md:hidden relative z-10 flex-col justify-between items-center w-full h-full px-6 pt-[max(28px,env(safe-area-inset-top,28px))] pb-[max(32px,env(safe-area-inset-bottom,32px))] overflow-hidden">
            {/* Diagonal Light Sweep Background Animation */}
            {!reducedMotion && (
              <motion.div
                initial={{ x: "-120%", y: "-120%" }}
                animate={{ x: "140%", y: "140%" }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
                className="absolute inset-0 pointer-events-none -rotate-45 w-[200%] h-32 bg-gradient-to-b from-transparent via-[#0284C7]/[0.08] to-transparent blur-xl"
                aria-hidden="true"
              />
            )}

            {/* Top Brand Micro Label */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="w-full flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase"
            >
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#84CC16]" />
                <span>P / PORTFOLIO</span>
              </span>
              <span className="text-[#0284C7]">IGNITION</span>
            </motion.div>

            {/* Upper-Middle: Chrome P Monogram + Vertical P / PRAVEEN Lockup */}
            <div className="flex flex-col items-center justify-center my-auto space-y-6">
              <ChromeMonogram size={76} reducedMotion={!!reducedMotion} />

              {/* Large Vertical P / PRAVEEN Typographic Lockup */}
              <div className="flex flex-col items-center text-center space-y-1">
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.45 }}
                  className="font-mono text-xs tracking-[0.35em] text-[#0284C7] font-bold uppercase"
                >
                  P /
                </motion.span>
                <div className="flex items-center justify-center overflow-hidden">
                  {LETTERS.map((letter, idx) => (
                    <motion.span
                      key={idx}
                      initial={reducedMotion ? { opacity: 1 } : { y: 36, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.42 + idx * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="text-4xl min-[380px]:text-5xl font-black tracking-tighter text-[#0F172A] font-sans leading-none"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom: Bold Oversized Percentage + Compact Progress Bar */}
            <div className="w-full flex flex-col items-center space-y-4">
              <div className="flex items-baseline gap-1 font-mono">
                <span className="text-6xl font-black tracking-tight text-[#0F172A] tabular-nums leading-none">
                  {String(progress).padStart(2, "0")}
                </span>
                <span className="text-2xl font-bold text-[#0284C7]">%</span>
              </div>

              {/* Compact Bottom Progress Bar */}
              <div className="w-full max-w-[260px] h-[3px] bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#0284C7] to-[#84CC16] transition-all duration-100 ease-out shadow-[0_0_12px_#0284C7]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="font-mono text-xs tracking-[0.22em] uppercase flex items-center gap-2">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    statusLabel === "READY" ? "bg-[#84CC16]" : "bg-[#0284C7] animate-pulse"
                  }`}
                />
                <span className={statusLabel === "READY" ? "text-[#0284C7] font-bold" : "text-slate-600"}>
                  {statusLabel}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
