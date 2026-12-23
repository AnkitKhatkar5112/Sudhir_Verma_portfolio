"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, type Locale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

export interface LocaleToggleProps {
  className?: string;
  layoutId?: string;
}

const OPTIONS: { value: Locale; label: string; ariaLabel: string }[] = [
  { value: "en", label: "EN", ariaLabel: "Switch language to English" },
  { value: "hi", label: "हिं", ariaLabel: "भाषा हिंदी में बदलें" },
];

const emptySubscribe = () => () => {};

export function LocaleToggle({
  className,
  layoutId = "sv-locale-indicator",
}: LocaleToggleProps) {
  const { locale, setLocale } = useLocale();
  const prefersReducedMotionRaw = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prefersReducedMotion = mounted ? Boolean(prefersReducedMotionRaw) : false;

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={cn(
        "relative inline-flex h-8 shrink-0 items-center rounded-full border border-line bg-bg-subtle/80 p-0.5",
        className
      )}
    >
      {OPTIONS.map((option) => {
        const active = locale === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLocale(option.value)}
            aria-pressed={active}
            aria-label={option.ariaLabel}
            className={cn(
              "relative z-10 inline-flex h-full items-center justify-center rounded-full px-2 text-[10px] font-medium transition-colors sm:px-2.5 sm:text-[11px]",
              option.value === "en" ? "font-mono tracking-[0.04em]" : "tracking-normal",
              active ? "text-bg" : "text-ink-muted hover:text-ink"
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                aria-hidden="true"
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 32 }
                }
                className="absolute inset-0 -z-10 rounded-full bg-ink"
              />
            )}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
