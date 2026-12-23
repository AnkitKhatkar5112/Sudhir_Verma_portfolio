"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { CharAnimateText } from "@/components/ui/CharAnimateButton";

export interface DmButtonProps {
  children: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "indigo" | "ghost" | "light";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  icon?: ReactNode;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}

const SIZE_CLASSES = {
  sm: { pill: "h-10 pl-5 pr-1.5 text-[13px] gap-2.5", circle: "h-7 w-7", icon: "h-3.5 w-3.5" },
  md: { pill: "h-12 pl-6 pr-2 text-[14px] gap-3", circle: "h-8 w-8", icon: "h-3.5 w-3.5" },
  lg: { pill: "h-14 pl-7 pr-2 text-[14px] gap-3.5", circle: "h-10 w-10", icon: "h-4 w-4" },
} as const;

const VARIANT_CLASSES = {
  primary: {
    pill: "border border-[#FFFFFF] bg-[#FFFFFF] text-[#000000] hover:bg-[#F4F4F4]",
    circle: "bg-[#000000] text-[#FFFFFF]",
  },
  indigo: {
    pill: "border border-[#0F3D4C] bg-[#0F3D4C] text-[#FFFFFF] hover:bg-[#0D9488] hover:border-[#0D9488]",
    circle: "bg-[#FFFFFF] text-[#0F3D4C]",
  },
  ghost: {
    pill: "border border-[#333333] bg-transparent text-[#F4F4F4] hover:border-[#FFFFFF]",
    circle: "bg-[#1A1A1E] text-[#FFFFFF]",
  },
  light: {
    pill: "border border-[#FFFFFF] bg-[#FFFFFF] text-[#000000] hover:bg-[#F4F4F4]",
    circle: "bg-[#000000] text-[#FFFFFF]",
  },
} as const;

export function DmButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  external = false,
  icon,
  className,
  type = "button",
  disabled = false,
  ariaLabel,
}: DmButtonProps) {
  const s = SIZE_CLASSES[size];
  const v = VARIANT_CLASSES[variant];

  const classes = cn(
    "group relative inline-flex shrink-0 cursor-pointer items-center justify-between rounded-full font-medium tracking-[-0.01em] transition-colors duration-300 ease-[var(--ease-osmo)] disabled:pointer-events-none disabled:opacity-50",
    s.pill,
    v.pill,
    className
  );

  const inner = (
    <>
      <CharAnimateText text={children} />
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-[var(--ease-osmo)] group-hover:scale-105",
          s.circle,
          v.circle
        )}
      >
        {icon ?? (
          <ArrowUpRight
            className={cn(s.icon, "transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]")}
            strokeWidth={1.75}
          />
        )}
      </span>
    </>
  );

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a
          href={href}
          data-button-animate-chars=""
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          onClick={onClick}
          aria-label={ariaLabel ?? children}
          className={classes}
        >
          {inner}
        </a>
      );
    }

    return (
      <Link
        href={href}
        data-button-animate-chars=""
        onClick={onClick}
        aria-label={ariaLabel ?? children}
        className={classes}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      data-button-animate-chars=""
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel ?? children}
      className={classes}
    >
      {inner}
    </button>
  );
}

export default DmButton;
