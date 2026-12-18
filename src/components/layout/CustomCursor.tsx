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

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { damping: 28, stiffness: 320, mass: 0.4 });
  const ringY = useSpring(cursorY, { damping: 28, stiffness: 320, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    const onMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setIsHovering(Boolean(target?.closest("a, button, input, textarea")));
    };

    const onMouseLeave = () => {
      cursorX.set(-100);
      cursorY.set(-100);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[92] hidden md:block"
      aria-hidden="true"
    >
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isHovering ? 36 : 24,
          height: isHovering ? 36 : 24,
          borderColor: isHovering
            ? "rgba(232, 155, 60, 0.9)"
            : "rgba(62, 224, 127, 0.45)",
        }}
        transition={{ duration: 0.14 }}
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border"
      />
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3ee07f]"
      />
    </div>
  );
}
