import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue, AnimatePresence } from "framer-motion";

export function CursorFollower() {
  const [isVisible, setIsVisible]   = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isOnText, setIsOnText]     = useState(false);
  const [isOnClose, setIsOnClose]   = useState(false);  // hovering modal close / backdrop
  const [modalOpen, setModalOpen]   = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const dotX  = useSpring(mouseX, { stiffness: 2000, damping: 80,  mass: 0.1 });
  const dotY  = useSpring(mouseY, { stiffness: 2000, damping: 80,  mass: 0.1 });
  const ringX = useSpring(mouseX, { stiffness: 180,  damping: 22,  mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 180,  damping: 22,  mass: 0.5 });
  const glowX = useSpring(mouseX, { stiffness: 80,   damping: 18,  mass: 1   });
  const glowY = useSpring(mouseY, { stiffness: 80,   damping: 18,  mass: 1   });

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Watch for modal open/close via body attribute set by ProjectCard
    const observer = new MutationObserver(() => {
      setModalOpen(document.body.hasAttribute("data-modal-open"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-modal-open"] });

    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement;

      const isClose =
        !!target.closest("[data-modal-close]") ||
        target.hasAttribute("data-modal-close") ||
        // backdrop click area
        target.hasAttribute("data-modal-backdrop");

      const isInteractive =
        !isClose && (
          target.matches("a, button, [role='button'], input, textarea, select, label, [tabindex]") ||
          !!target.closest("a, button, [role='button']")
        );

      const isText =
        !isClose &&
        !isInteractive &&
        target.matches("p, h1, h2, h3, h4, h5, h6, span, li");

      setIsOnClose(isClose);
      setIsHovering(isInteractive);
      setIsOnText(isText);
    };

    const enter = () => setIsVisible(true);
    const leave = () => setIsVisible(false);
    const down  = () => setIsClicking(true);
    const up    = () => setIsClicking(false);

    window.addEventListener("mousemove", move);
    document.body.addEventListener("mouseenter", enter);
    document.body.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    return () => {
      observer.disconnect();
      window.removeEventListener("mousemove", move);
      document.body.removeEventListener("mouseenter", enter);
      document.body.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [mouseX, mouseY]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  // ── derived sizes / colours ──────────────────────────────────────
  const zBase   = modalOpen ? 9999 : 97;   // always above modal when open
  const dotSize = isClicking ? 5 : 8;

  const ringSize = isOnClose
    ? 52
    : isClicking
    ? 30
    : isHovering
    ? 48
    : isOnText
    ? 3
    : 36;

  const dotColor = isOnClose
    ? "hsl(0 72% 55%)"           // red-ish for close/dismiss
    : isHovering
    ? "hsl(43 65% 47%)"          // gold for interactive
    : "hsl(0 0% 100%)";          // white default

  const ringColor = isOnClose
    ? "hsl(0 72% 55% / 0.9)"
    : isHovering
    ? "hsl(43 65% 47% / 0.9)"
    : isOnText
    ? "hsl(43 65% 47% / 0.3)"
    : "hsl(43 65% 47% / 0.5)";

  const ringGlow = isOnClose
    ? "0 0 16px hsl(0 72% 55% / 0.5), inset 0 0 16px hsl(0 72% 55% / 0.1)"
    : isHovering
    ? "0 0 12px hsl(43 65% 47% / 0.4), inset 0 0 12px hsl(43 65% 47% / 0.1)"
    : "none";

  return (
    <>
      {/* Glow blob */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none rounded-full"
        style={{
          x: glowX, y: glowY,
          translateX: "-50%", translateY: "-50%",
          zIndex: zBase,
          opacity: isVisible ? 1 : 0,
          width:  isOnClose ? 140 : isHovering ? 120 : 80,
          height: isOnClose ? 140 : isHovering ? 120 : 80,
          background: isOnClose
            ? "radial-gradient(circle, hsl(0 72% 55% / 0.12) 0%, transparent 70%)"
            : "radial-gradient(circle, hsl(43 65% 47% / 0.15) 0%, transparent 70%)",
          filter: "blur(8px)",
          transition: "width 0.3s ease, height 0.3s ease, opacity 0.2s ease, background 0.2s ease",
        }}
      />

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none rounded-full"
        style={{
          x: ringX, y: ringY,
          translateX: "-50%", translateY: "-50%",
          zIndex: zBase + 1,
          opacity: isVisible ? 1 : 0,
          width:  ringSize,
          height: ringSize,
          border: `1.5px solid ${ringColor}`,
          boxShadow: ringGlow,
          backgroundColor: isOnClose
            ? "hsl(0 72% 55% / 0.05)"
            : isHovering
            ? "hsl(43 65% 47% / 0.05)"
            : "transparent",
          transition:
            "width 0.25s cubic-bezier(0.34,1.56,0.64,1), height 0.25s cubic-bezier(0.34,1.56,0.64,1), border-color 0.15s ease, box-shadow 0.15s ease, opacity 0.2s ease",
        }}
      />

      {/* Dot — shows ✕ when on close target */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none rounded-full flex items-center justify-center"
        style={{
          x: dotX, y: dotY,
          translateX: "-50%", translateY: "-50%",
          zIndex: zBase + 3,
          opacity: isVisible ? (isOnText && !isOnClose ? 0 : 1) : 0,
          width:  isOnClose ? 20 : dotSize,
          height: isOnClose ? 20 : dotSize,
          backgroundColor: isOnClose ? "transparent" : dotColor,
          boxShadow: isOnClose
            ? "none"
            : isHovering
            ? `0 0 8px ${dotColor}`
            : "0 0 4px hsl(0 0% 100% / 0.5)",
          transition:
            "width 0.15s ease, height 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease, opacity 0.2s ease",
          color: "hsl(0 72% 55%)",
          fontSize: "14px",
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        {isOnClose ? "✕" : null}
      </motion.div>

      {/* Click ripple */}
      <AnimatePresence>
        {isClicking && (
          <motion.div
            key="ripple"
            className="fixed top-0 left-0 pointer-events-none rounded-full"
            style={{
              x: dotX, y: dotY,
              translateX: "-50%", translateY: "-50%",
              zIndex: zBase + 2,
              border: `1px solid ${isOnClose ? "hsl(0 72% 55% / 0.6)" : "hsl(43 65% 47% / 0.6)"}`,
            }}
            initial={{ width: 12, height: 12, opacity: 0.9 }}
            animate={{ width: 60, height: 60, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
