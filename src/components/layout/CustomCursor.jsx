import { useEffect, useRef, useState } from "react";

/**
 * NEXUS — The Interactive Energy System
 * Desktop: rAF-driven dual-position magnetic morph cursor (zero per-move React re-renders)
 * Mobile/Touch: lightweight cyan touch ripple + card/button energy flash
 */
export const CustomCursor = () => {
  const [hoverMeta, setHoverMeta] = useState({
    active: false,
    kind: "default", // "default" | "button" | "image" | "project" | "link" | "input"
    label: "",
  });

  const desktopLayerRef = useRef(null);
  const coreRef = useRef(null);
  const frameRef = useRef(null);
  const pulseRef = useRef(null);
  const touchLayerRef = useRef(null);

  // Mutable animation state (no React re-renders during pointer movement)
  const stateRef = useRef({
    visible: false,
    isMouse: false,
    pointerX: -100,
    pointerY: -100,
    frameX: -100,
    frameY: -100,
    frameW: 42,
    frameH: 42,
    frameR: 21,
    targetX: -100,
    targetY: -100,
    targetW: 42,
    targetH: 42,
    targetR: 21,
    hovering: false,
    clicked: false,
    lastKey: "",
    hoveredEl: null,
  });

  useEffect(() => {
    let rafId = 0;
    let clickTimer = 0;

    // Initialize desktop mouse mode if fine pointer is available
    const hasFine = window.matchMedia("(pointer: fine)").matches || window.matchMedia("(any-pointer: fine)").matches;
    stateRef.current.isMouse = hasFine;

    const showDesktopCursor = () => {
      if (desktopLayerRef.current) {
        desktopLayerRef.current.classList.add("nexus-cursor-visible");
      }
    };

    const hideDesktopCursor = () => {
      stateRef.current.visible = false;
      if (desktopLayerRef.current) {
        desktopLayerRef.current.classList.remove("nexus-cursor-visible");
      }
    };

    const getCursorTarget = (element) => {
      if (!(element instanceof Element)) return null;
      return element.closest(
        "[data-cursor], a, button, [role='button'], input, textarea, select, img"
      );
    };

    const classifyTarget = (target) => {
      const customLabel = target.getAttribute("data-cursor");
      const tag = target.tagName.toLowerCase();

      if (customLabel === "EXPLORE" || target.hasAttribute("data-nexus-project")) {
        return { kind: "project", label: customLabel || "EXPLORE" };
      }
      if (tag === "img") {
        return { kind: "image", label: customLabel || "VIEW" };
      }
      if (customLabel !== null) {
        return {
          kind: tag === "a" ? "link" : "button",
          label: customLabel,
        };
      }
      if (tag === "a") return { kind: "link", label: "OPEN" };
      if (tag === "button" || target.getAttribute("role") === "button") {
        return { kind: "button", label: "CLICK" };
      }
      if (["input", "textarea", "select"].includes(tag)) {
        return { kind: "input", label: "TYPE" };
      }
      return { kind: "button", label: "" };
    };

    const syncTargetRect = (target) => {
      const rect = target.getBoundingClientRect();
      const computed = window.getComputedStyle(target);
      const parsedRadius = parseFloat(computed.borderRadius);
      const radius = Number.isFinite(parsedRadius)
        ? Math.min(parsedRadius, Math.min(rect.width, rect.height) / 2)
        : 12;

      const s = stateRef.current;
      s.targetX = rect.left + rect.width / 2;
      s.targetY = rect.top + rect.height / 2;
      s.targetW = rect.width;
      s.targetH = rect.height;
      s.targetR = Math.max(8, radius);
    };

    const spawnTouchRipple = (x, y) => {
      const container = touchLayerRef.current;
      if (!container) return;

      const ripple = document.createElement("span");
      ripple.className = "nexus-touch-ripple";
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      container.appendChild(ripple);

      window.setTimeout(() => {
        ripple.remove();
      }, 460);
    };

    const triggerTouchFeedback = (event) => {
      spawnTouchRipple(event.clientX, event.clientY);
      if (!(event.target instanceof Element)) return;

      const projectEl = event.target.closest("article, [data-nexus-project]");
      if (projectEl) {
        projectEl.classList.remove("nexus-tap-project");
        void projectEl.offsetWidth;
        projectEl.classList.add("nexus-tap-project");
        window.setTimeout(() => {
          projectEl.classList.remove("nexus-tap-project");
        }, 360);
        return;
      }

      const buttonEl = event.target.closest("button, a, [role='button']");
      if (buttonEl) {
        buttonEl.classList.remove("nexus-tap-flash");
        void buttonEl.offsetWidth;
        buttonEl.classList.add("nexus-tap-flash");
        window.setTimeout(() => {
          buttonEl.classList.remove("nexus-tap-flash");
        }, 280);
      }
    };

    const handlePointerMove = (event) => {
      // If user is using touch, suppress desktop cursor
      if (event.pointerType === "touch") {
        stateRef.current.isMouse = false;
        hideDesktopCursor();
        return;
      }

      const s = stateRef.current;
      s.isMouse = true;
      s.pointerX = event.clientX;
      s.pointerY = event.clientY;

      if (!s.visible) {
        s.visible = true;
        s.frameX = event.clientX;
        s.frameY = event.clientY;
        showDesktopCursor();
      }

      const target = getCursorTarget(event.target);

      if (target) {
        s.hovering = true;
        s.hoveredEl = target;
        syncTargetRect(target);

        const { kind, label } = classifyTarget(target);
        const nextKey = `1:${kind}:${label}`;
        if (s.lastKey !== nextKey) {
          s.lastKey = nextKey;
          setHoverMeta({ active: true, kind, label });
        }
      } else {
        s.hovering = false;
        s.hoveredEl = null;
        s.targetX = event.clientX;
        s.targetY = event.clientY;
        s.targetW = 42;
        s.targetH = 42;
        s.targetR = 21;

        if (s.lastKey !== "0:default:") {
          s.lastKey = "0:default:";
          setHoverMeta({ active: false, kind: "default", label: "" });
        }
      }
    };

    const handleScroll = () => {
      const s = stateRef.current;
      if (s.isMouse && s.hovering && s.hoveredEl && document.contains(s.hoveredEl)) {
        syncTargetRect(s.hoveredEl);
      }
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === "touch") {
        stateRef.current.isMouse = false;
        hideDesktopCursor();
        triggerTouchFeedback(event);
        return;
      }

      const s = stateRef.current;
      s.isMouse = true;
      s.clicked = true;
      window.clearTimeout(clickTimer);

      if (pulseRef.current) {
        pulseRef.current.classList.remove("nexus-pulse-active");
        void pulseRef.current.offsetWidth;
        pulseRef.current.classList.add("nexus-pulse-active");
      }
    };

    const handlePointerUp = (event) => {
      if (event.pointerType === "touch") return;
      clickTimer = window.setTimeout(() => {
        stateRef.current.clicked = false;
      }, 120);
    };

    const handlePointerLeave = () => {
      hideDesktopCursor();
    };

    const tick = () => {
      const s = stateRef.current;
      if (s.isMouse && s.visible) {
        // Core tracks pointer immediately
        if (coreRef.current) {
          const coreScale = s.clicked ? 0.75 : s.hovering ? 0.65 : 1;
          coreRef.current.style.transform = `translate3d(${s.pointerX}px, ${s.pointerY}px, 0) translate(-50%, -50%) scale(${coreScale})`;
        }

        // Frame follows with spring-like lerp delay & element-aware sizing
        const posEase = s.hovering ? 0.22 : 0.28;
        const sizeEase = 0.22;

        s.frameX += (s.targetX - s.frameX) * posEase;
        s.frameY += (s.targetY - s.frameY) * posEase;
        s.frameW += (s.targetW - s.frameW) * sizeEase;
        s.frameH += (s.targetH - s.frameH) * sizeEase;
        s.frameR += (s.targetR - s.frameR) * sizeEase;

        if (frameRef.current) {
          const frameScale = s.clicked ? (s.hovering ? 0.96 : 0.84) : 1;
          frameRef.current.style.width = `${s.frameW}px`;
          frameRef.current.style.height = `${s.frameH}px`;
          frameRef.current.style.borderRadius = `${s.frameR}px`;
          frameRef.current.style.transform = `translate3d(${s.frameX}px, ${s.frameY}px, 0) translate(-50%, -50%) scale(${frameScale})`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(clickTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  const isExpanded = hoverMeta.active;
  const isImage = hoverMeta.kind === "image";
  const isProject = hoverMeta.kind === "project";

  return (
    <>
      {/* Mobile / Touch Ripple Layer */}
      <div
        ref={touchLayerRef}
        className="nexus-touch-layer"
        aria-hidden="true"
      />

      {/* Desktop NEXUS Magnetic Cursor Layer */}
      <div
        ref={desktopLayerRef}
        className="custom-cursor-layer"
        aria-hidden="true"
      >
        {/* Independent Core — tracks pointer immediately */}
        <div
          ref={coreRef}
          className={`cursor-core ${isExpanded ? "cursor-core-dimmed" : ""}`}
        />

        {/* Spring-delayed Morphing Outer Frame */}
        <div
          ref={frameRef}
          className={`cursor-frame ${isExpanded ? "cursor-frame-expanded" : ""} ${isImage ? "cursor-frame-image" : ""
            } ${isProject ? "cursor-frame-project" : ""}`}
        >
          {/* Default State: Broken Cyan Orbital Ring + Chrome Detail + Lime Energy Point */}
          {!isExpanded && (
            <>
              <div className="cursor-chrome-ring" />
              <div className="cursor-orbit">
                <span />
              </div>
            </>
          )}

          {/* Image Hover: 4 Corner Brackets */}
          {isExpanded && isImage && (
            <>
              <span className="nexus-bracket nexus-bracket-tl" />
              <span className="nexus-bracket nexus-bracket-tr" />
              <span className="nexus-bracket nexus-bracket-bl" />
              <span className="nexus-bracket nexus-bracket-br" />
            </>
          )}

          {/* Context Label */}
          {isExpanded && hoverMeta.label && (
            <span
              className={`cursor-label ${isImage ? "cursor-label-lime" : ""
                }`}
            >
              <span>{hoverMeta.label}</span>
              {isProject && (
                <span className="nexus-explore-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          )}

          {/* Click Energy Ripple */}
          <span ref={pulseRef} className="cursor-click-pulse" />
        </div>
      </div>
    </>
  );
};

export default CustomCursor;
