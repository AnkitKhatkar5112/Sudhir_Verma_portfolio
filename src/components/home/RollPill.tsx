"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface RollPillProps {
  children: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "indigo" | "ghost" | "light";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit";
}

const VARIANT_CLASSES = {
  primary:
    "bg-ink text-bg border border-transparent hover:opacity-95 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.45)]",
  indigo:
    "bg-[#4352DE] text-white border border-[#7D8AFC]/40 hover:bg-[#3846CC] shadow-[0_12px_36px_-12px_rgba(67,82,222,0.55)]",
  ghost:
    "bg-bg-elevated/60 text-ink border border-line-strong backdrop-blur-md hover:border-[#5363F6]/50 hover:bg-bg-elevated",
  light:
    "bg-white/10 text-white border border-white/20 backdrop-blur-md hover:bg-white/16 hover:border-white/35",
} as const;

const SIZE_CLASSES = {
  sm: "px-4 py-2 text-xs gap-2",
  md: "px-5 py-3 text-sm gap-2.5",
  lg: "px-6 py-3.5 text-sm sm:text-[0.95rem] gap-3",
} as const;

export function RollPill({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  external = false,
  showArrow = true,
  className,
  type = "button",
}: RollPillProps) {
  const inner = (
    <>
      <span className="relative inline-flex h-[1.5em] overflow-hidden leading-[1.5em]">
        <span className="block transition-transform duration-500 ease-[var(--ease-dm)] group-hover:-translate-y-[150%]">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block translate-y-[150%] select-none transition-transform duration-500 ease-[var(--ease-dm)] group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>

      {showArrow && (
        <span
          className={cn(
            "relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full transition-transform duration-500 ease-[var(--ease-dm)] group-hover:scale-105",
            variant === "primary"
              ? "bg-bg/15"
              : variant === "indigo"
                ? "bg-white/18"
                : variant === "light"
                  ? "bg-white/14"
                  : "bg-ink/8"
          )}
        >
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-500 ease-[var(--ease-dm)] group-hover:translate-x-5 group-hover:-translate-y-5"
            aria-hidden="true"
          />
          <ArrowUpRight
            className="absolute h-3.5 w-3.5 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-dm)] group-hover:translate-x-0 group-hover:translate-y-0"
            aria-hidden="true"
          />
        </span>
      )}
    </>
  );

  const sharedClass = cn(
    "group inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap transition-all duration-300 ease-[var(--ease-dm)] active:scale-[0.98]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={sharedClass}
        >
          {inner}
        </a>
      );
    }

    if (href.startsWith("#")) {
      return (
        <a
          href={href}
          onClick={(e) => {
            e.preventDefault();
            onClick?.();
            const el = document.getElementById(href.slice(1));
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className={sharedClass}
        >
          {inner}
        </a>
      );
    }

    return (
      <Link href={href} className={sharedClass}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={sharedClass}>
      {inner}
    </button>
  );
}
