"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type VentureBadgeVariant =
  | "isomax"
  | "masterbatches"
  | "sip"
  | "neutral"
  | "pending";

export interface VentureBadgeProps {
  children: ReactNode;
  variant?: VentureBadgeVariant;
  dot?: boolean;
  size?: "sm" | "md";
  surface?: "auto" | "cinema";
  className?: string;
}

const VARIANT_CLASSES: Record<VentureBadgeVariant, string> = {
  isomax:
    "border-[#0B6E66]/35 bg-[#0B6E66]/10 text-[#0B6E66] dark:border-[#37B7BB]/35 dark:bg-[#37B7BB]/14 dark:text-[#37B7BB]",
  masterbatches:
    "border-[#B83200]/30 bg-[#B83200]/10 text-[#B83200] dark:border-[#FF8547]/35 dark:bg-[#FF8547]/14 dark:text-[#FF8547]",
  sip:
    "border-[#7A4F08]/35 bg-[#7A4F08]/10 text-[#7A4F08] dark:border-[#F8CB47]/35 dark:bg-[#F8CB47]/14 dark:text-[#F8CB47]",
  neutral:
    "border-line bg-bg-subtle text-ink-muted",
  pending:
    "border-dashed border-ink/25 bg-transparent text-ink-muted dark:border-white/25",
};

const CINEMA_VARIANT_OVERRIDES: Partial<Record<VentureBadgeVariant, string>> = {
  neutral: "border-line-cinema bg-white/[0.06] text-[#D4D4DC]",
  pending: "border-dashed border-white/25 bg-transparent text-[#C7C6D0]",
  isomax: "border-[#37B7BB]/35 bg-[#37B7BB]/14 text-[#5CE1E5]",
  masterbatches: "border-[#FF8547]/35 bg-[#FF8547]/14 text-[#FF9B66]",
  sip: "border-[#F8CB47]/35 bg-[#F8CB47]/14 text-[#F8CB47]",
};

const DOT_CLASSES: Record<VentureBadgeVariant, string> = {
  isomax: "bg-[#0B6E66] dark:bg-[#37B7BB]",
  masterbatches: "bg-[#B83200] dark:bg-[#FF8547]",
  sip: "bg-[#7A4F08] dark:bg-[#F8CB47]",
  neutral: "bg-ink-muted",
  pending: "bg-ink-muted/60",
};

export function VentureBadge({
  children,
  variant = "neutral",
  dot = true,
  size = "sm",
  surface = "auto",
  className,
}: VentureBadgeProps) {
  const colorClasses =
    surface === "cinema" && CINEMA_VARIANT_OVERRIDES[variant]
      ? CINEMA_VARIANT_OVERRIDES[variant]
      : VARIANT_CLASSES[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-mono tracking-[0.06em] uppercase whitespace-nowrap",
        size === "sm" ? "px-2.5 py-1 text-[10px] leading-none" : "px-3.5 py-1.5 text-[11px] leading-none",
        colorClasses,
        className
      )}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 shrink-0 rounded-full",
            surface === "cinema" && variant === "isomax"
              ? "bg-[#2DD4BF]"
              : surface === "cinema" && variant === "masterbatches"
                ? "bg-[#FF7433]"
                : surface === "cinema" && variant === "sip"
                  ? "bg-[#F6C96E]"
                  : DOT_CLASSES[variant]
          )}
        />
      )}
      <span>{children}</span>
    </span>
  );
}
