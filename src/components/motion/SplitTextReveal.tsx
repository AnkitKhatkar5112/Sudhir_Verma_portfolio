"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

export const BUTTER_EASE = [0.625, 0.05, 0, 1] as const;

export type SplitTextTag = "h1" | "h2" | "h3" | "p" | "div";

export interface SplitTextRevealProps {
  children: ReactNode;
  as?: SplitTextTag;
  delay?: number;
  stagger?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  /** Word-by-word reveal for strings, or single masked block */
  mode?: "words" | "block";
}

const MASK_COMPONENTS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  div: motion.div,
} as const;

const emptySubscribe = () => () => {};

export function SplitTextReveal({
  children,
  as = "div",
  delay = 0,
  stagger = 0.032,
  duration = 0.78,
  className,
  once = true,
  mode = "words",
}: SplitTextRevealProps) {
  const { isHindi } = useLocale();
  const prefersReducedMotionRaw = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prefersReducedMotion = mounted ? Boolean(prefersReducedMotionRaw) : false;
  const Component = MASK_COMPONENTS[as];

  // Generous vertical mask padding prevents clipping Latin descenders
  // and Hindi/Devanagari matras, anusvara, chandrabindu, and halant strokes.
  const maskPadding = isHindi
    ? "pt-[0.14em] pb-[0.26em] -mt-[0.14em] -mb-[0.26em]"
    : "pt-[0.06em] pb-[0.14em] -mt-[0.06em] -mb-[0.14em]";

  if (prefersReducedMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const isPlainText = typeof children === "string";

  if (!isPlainText || mode === "block") {
    return (
      <Component
        className={cn("overflow-hidden", maskPadding, className)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: "some" }}
      >
        <motion.span
          className="block will-change-transform"
          variants={{
            hidden: { y: "106%", opacity: 0.001 },
            visible: {
              y: "0%",
              opacity: 1,
              transition: {
                duration,
                delay,
                ease: BUTTER_EASE,
              },
            },
          }}
        >
          {children}
        </motion.span>
      </Component>
    );
  }

  const words = children.trim().split(/\s+/).filter(Boolean);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { y: "110%", opacity: 0.001 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration,
        ease: BUTTER_EASE,
      },
    },
  };

  return (
    <Component
      className={cn(className)}
      aria-label={children}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: "some" }}
      variants={containerVariants}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className={cn(
            "inline-block overflow-hidden align-top",
            maskPadding,
            index < words.length - 1 ? "mr-[0.26em]" : ""
          )}
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={wordVariants}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}
