"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const DEVANAGARI_RE = /[\u0900-\u097F]/;

export interface CharAnimateTextProps {
  text: string;
  className?: string;
}

/**
 * Splits Latin text into per-character <span> elements with
 * transitionDelay: index * 0.01s vertical roll on hover.
 * Keeps Devanagari intact to preserve conjunct ligature shaping.
 */
export function CharAnimateText({ text, className }: CharAnimateTextProps) {
  if (DEVANAGARI_RE.test(text)) {
    return (
      <span className={cn("btn-char-clip", className)}>
        <span className="btn-word-roll whitespace-nowrap">{text}</span>
      </span>
    );
  }

  const chars = Array.from(text);

  return (
    <span className={cn("btn-char-clip", className)} aria-label={text}>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((char, index) => (
          <span
            key={`${index}-${char}`}
            className="btn-char"
            style={{ transitionDelay: `${index * 0.01}s` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    </span>
  );
}

export interface CharAnimateButtonProps {
  children: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  variant?: "white" | "dark" | "outline-dark" | "outline-light" | "ghost-link";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: ReactNode;
  type?: "button" | "submit";
  ariaLabel?: string;
}

const VARIANT_MAP = {
  white:
    "rounded-full bg-[#FFFFFF] text-[#000000] border border-[#FFFFFF] hover:bg-[#F4F4F4]",
  dark:
    "rounded-full bg-[#0A0A0A] text-[#FFFFFF] border border-[#0A0A0A] hover:bg-[#1A1A1E]",
  "outline-dark":
    "rounded-full bg-transparent text-[#FFFFFF] border border-[#333333] hover:border-[#FFFFFF]",
  "outline-light":
    "rounded-full bg-transparent text-[#0A0A0A] border border-[#C5C5C5] hover:border-[#0A0A0A]",
  "ghost-link": "bg-transparent border-0 p-0 text-current",
} as const;

const SIZE_MAP = {
  sm: "h-10 px-5 text-[13px] font-medium gap-2.5",
  md: "h-12 px-6 text-[14px] font-medium gap-3",
  lg: "h-14 px-7 text-[14px] font-medium gap-3.5",
} as const;

export function CharAnimateButton({
  children,
  href,
  onClick,
  external = false,
  variant = "white",
  size = "md",
  className,
  icon,
  type = "button",
  ariaLabel,
}: CharAnimateButtonProps) {
  const classes = cn(
    "whitespace-nowrap transition-colors duration-300",
    VARIANT_MAP[variant],
    variant === "ghost-link" ? "text-[14px] font-medium gap-2" : SIZE_MAP[size],
    className
  );

  const content = (
    <>
      <CharAnimateText text={children} />
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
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
          {content}
        </a>
      );
    }

    if (href.startsWith("#")) {
      return (
        <a
          href={href}
          data-button-animate-chars=""
          onClick={(e) => {
            e.preventDefault();
            onClick?.();
            const el = document.getElementById(href.slice(1));
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }}
          aria-label={ariaLabel ?? children}
          className={classes}
        >
          {content}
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
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      data-button-animate-chars=""
      onClick={onClick}
      aria-label={ariaLabel ?? children}
      className={classes}
    >
      {content}
    </button>
  );
}
