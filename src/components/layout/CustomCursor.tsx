"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function subscribePointerCapability(callback: () => void) {
  const finePointer = window.matchMedia("(pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  finePointer.addEventListener("change", callback);
  reducedMotion.addEventListener("change", callback);
  return () => {
    finePointer.removeEventListener("change", callback);
    reducedMotion.removeEventListener("change", callback);
  };
}

function getPointerCapabilitySnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribePointerCapability,
    getPointerCapabilitySnapshot,
    () => false
  );
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { damping: 28, stiffness: 320, mass: 0.4 });
  const ringY = useSpring(cursorY, { damping: 28, stiffness: 320, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, [role="button"], [data-cursor="interactive"]'
      );
      setIsHovering(Boolean(interactive));
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => {
      cursorX.set(-100);
      cursorY.set(-100);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[95] hidden md:block"
      aria-hidden="true"
    >
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isHovering ? 42 : 30,
          height: isHovering ? 42 : 30,
          scale: isPressed ? 0.85 : 1,
          borderColor: isHovering
            ? "rgba(56, 189, 248, 0.85)"
            : "rgba(139, 92, 246, 0.45)",
          backgroundColor: isHovering
            ? "rgba(59, 130, 246, 0.1)"
            : "transparent",
        }}
        transition={{ duration: 0.15 }}
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur-[1px]"
      />
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: isPressed ? 1.4 : isHovering ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]"
      />
    </div>
  );
}
