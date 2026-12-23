"use client";

import { useRef, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

export interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Radial glow color (hex/rgba), e.g. "rgba(55, 183, 187, 0.22)" */
  glowColor?: string;
  /** Subtle border highlight glow color */
  borderGlowColor?: string;
  radius?: number;
}

export function SpotlightCard({
  children,
  className,
  glowColor = "rgba(83, 99, 246, 0.16)",
  borderGlowColor = "rgba(83, 99, 246, 0.55)",
  radius = 420,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const reduceMotion = mounted ? Boolean(prefersReducedMotion) : false;
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const opacity = useMotionValue(0);

  const surfaceBg = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 72%)`;
  const borderBg = useMotionTemplate`radial-gradient(${Math.round(radius * 0.72)}px circle at ${mouseX}px ${mouseY}px, ${borderGlowColor}, transparent 68%)`;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    opacity.set(1);
  };

  const handleLeave = () => {
    opacity.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn("group relative overflow-hidden", className)}
    >
      {/* Mouse-tracked ambient interior wash */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: surfaceBg, opacity }}
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ease-[var(--ease-dm)]"
        />
      )}

      {/* Mouse-tracked 1px specular border ring */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            background: borderBg,
            opacity,
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "1px",
          }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-500 ease-[var(--ease-dm)]"
        />
      )}

      <div className="relative z-20">{children}</div>
    </div>
  );
}
