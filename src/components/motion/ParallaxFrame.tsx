"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

export interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Vertical travel in percent across viewport traversal (default 8) */
  strength?: number;
  /** Optional subtle zoom scale so edges never expose empty frame */
  scale?: number;
}

export function ParallaxFrame({
  children,
  className,
  innerClassName,
  strength = 8,
  scale = 1.08,
}: ParallaxFrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        inner,
        { yPercent: -strength, scale },
        {
          yPercent: strength,
          scale,
          ease: "none",
          scrollTrigger: {
            trigger: outer,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => {
      mm.revert();
    };
  }, [strength, scale]);

  return (
    <div
      ref={outerRef}
      className={cn("relative overflow-hidden", className)}
    >
      <div
        ref={innerRef}
        className={cn("h-full w-full will-change-transform", innerClassName)}
      >
        {children}
      </div>
    </div>
  );
}
