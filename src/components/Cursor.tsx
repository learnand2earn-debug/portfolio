import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function Cursor() {
  const [hovered, setHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(
        window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0
      );
    };
    checkTouch();
  }, []);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs to animate the outer cursor lag
  const springConfig = { damping: 25, stiffness: 220 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleHoverStart = () => setHovered(true);
    const handleHoverEnd = () => setHovered(false);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Track buttons/links/cards for hover states
    const updateInteractiveListeners = () => {
      const targets = document.querySelectorAll(
        "a, button, [role='button'], input, textarea, .glow-hover"
      );
      targets.forEach((elem) => {
        elem.removeEventListener("mouseenter", handleHoverStart);
        elem.removeEventListener("mouseleave", handleHoverEnd);
        elem.addEventListener("mouseenter", handleHoverStart);
        elem.addEventListener("mouseleave", handleHoverEnd);
      });
    };

    // Initial setup with a slight delay so DOM elements are available
    const initialTimer = setTimeout(updateInteractiveListeners, 1000);

    // Watch for DOM changes to attach listeners to items that load dynamically
    const observer = new MutationObserver(updateInteractiveListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      clearTimeout(initialTimer);
      observer.disconnect();
    };
  }, [cursorX, cursorY, isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Inner precise dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender-glow shadow-[0_0_10px_2px_rgba(183,148,246,0.6)]"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
      {/* Outer fluid elastic ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lavender-glow/40 mix-blend-screen bg-transparent"
        style={{
          x: springX,
          y: springY,
          width: hovered ? 48 : 28,
          height: hovered ? 48 : 28,
          backgroundColor: hovered ? "rgba(109, 58, 239, 0.15)" : "rgba(109, 58, 239, 0)",
          borderColor: hovered ? "rgba(183, 148, 246, 0.9)" : "rgba(183, 148, 246, 0.4)",
          boxShadow: hovered ? "0 0 20px rgba(109, 58, 239, 0.35)" : "none",
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
      />
    </>
  );
}
