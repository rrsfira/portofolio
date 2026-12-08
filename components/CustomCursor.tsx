"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [hidden, setHidden] = useState(true);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 520, damping: 38, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 520, damping: 38, mass: 0.4 });

  const auraX = useSpring(mouseX, { stiffness: 130, damping: 24, mass: 0.8 });
  const auraY = useSpring(mouseY, { stiffness: 130, damping: 24, mass: 0.8 });

  const spotlight = useMotionTemplate`radial-gradient(460px circle at ${auraX}px ${auraY}px, rgb(var(--accent) / 0.11), transparent 72%)`;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setHidden(false);
      const target = event.target as HTMLElement | null;
      setActive(
        Boolean(target?.closest("a, button, input, textarea, [data-cursor='card']"))
      );
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") setPressed(true);
    };

    const onUp = () => setPressed(false);
    const onLeave = () => {
      setHidden(true);
      setPressed(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <>
      {/* Ambient cursor spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden md:block"
        style={{
          background: spotlight,
          opacity: hidden ? 0 : 1,
        }}
      />

      {/* Outer trailing ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-7 w-7 rounded-full border border-accent/70 mix-blend-difference md:block"
        style={{ x: smoothX, y: smoothY, marginLeft: -14, marginTop: -14 }}
        animate={{
          scale: pressed ? 0.78 : active ? 1.85 : 1,
          opacity: hidden ? 0 : active ? 0.95 : 0.55,
          backgroundColor: active
            ? "rgb(var(--accent) / 0.18)"
            : "rgb(var(--accent) / 0)",
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      />

      {/* Inner crisp dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[61] hidden h-1.5 w-1.5 rounded-full bg-accent md:block"
        style={{ x: mouseX, y: mouseY, marginLeft: -3, marginTop: -3 }}
        animate={{
          scale: pressed ? 1.8 : active ? 0 : 1,
          opacity: hidden ? 0 : 0.95,
        }}
        transition={{ duration: 0.12 }}
      />
    </>
  );
}
