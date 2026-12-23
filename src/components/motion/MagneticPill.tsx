"use client";

import { useRef, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

export interface MagneticPillProps {
  children: ReactNode;
  className?: string;
  /** Max pull distance ratio (0.1 - 0.35 recommended) */
  strength?: number;
  disabled?: boolean;
}

const SPRING_CONFIG = { stiffness: 320, damping: 24, mass: 0.45 };

const emptySubscribe = () => () => {};

export function MagneticPill({
  children,
  className,
  strength = 0.22,
  disabled = false,
}: MagneticPillProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotionRaw = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prefersReducedMotion = mounted ? Boolean(prefersReducedMotionRaw) : false;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled || prefersReducedMotion || !ref.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={disabled || prefersReducedMotion ? undefined : { x, y }}
      className={cn("inline-flex will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
