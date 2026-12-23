"use client";

import { type ReactNode } from "react";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { VentureBadge, type VentureBadgeVariant } from "@/components/ui/VentureBadge";
import { cn } from "@/lib/cn";

export interface SectionHeaderProps {
  /** Optional chapter mono index e.g. "01" .. "07" */
  index?: string;
  eyebrow?: string;
  eyebrowVariant?: VentureBadgeVariant;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  surface?: "auto" | "cinema";
  as?: "h1" | "h2" | "h3";
  action?: ReactNode;
  className?: string;
  titleClassName?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  eyebrowVariant = "neutral",
  title,
  lead,
  align = "left",
  surface = "auto",
  as = "h2",
  action,
  className,
  titleClassName,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isCinema = surface === "cinema";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        isCenter ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <div
        className={cn(
          "flex w-full flex-col gap-4",
          !isCenter && action && "lg:flex-row lg:items-end lg:justify-between lg:gap-8"
        )}
      >
        <div className={cn("flex flex-col gap-4", isCenter ? "mx-auto max-w-3xl" : "max-w-3xl")}>
          <SplitTextReveal
            as={as}
            className={cn(
              "text-display",
              isCinema ? "text-ink-cinema" : "text-ink",
              titleClassName
            )}
          >
            {title}
          </SplitTextReveal>

          {lead && (
            <p
              className={cn(
                "text-base leading-relaxed md:text-lg",
                isCenter ? "mx-auto max-w-2xl" : "max-w-2xl",
                isCinema ? "text-ink-cinema-muted" : "text-ink-muted"
              )}
            >
              {lead}
            </p>
          )}
        </div>

        {action && !isCenter && <div className="shrink-0">{action}</div>}
      </div>

      {action && isCenter && <div className="pt-1">{action}</div>}
    </div>
  );
}
