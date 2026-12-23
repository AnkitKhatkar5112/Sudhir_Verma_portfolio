"use client";

import { Camera } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

export type PlaceholderRatio =
  | "16/10"
  | "16/9"
  | "4/3"
  | "4/5"
  | "3/4"
  | "1/1"
  | "auto";

export interface PlaceholderPlateProps {
  src: string;
  alt: string;
  title?: string;
  titleHi?: string;
  caption?: string;
  captionHi?: string;
  slotKey?: string;
  ratio?: PlaceholderRatio;
  showBadge?: boolean;
  showCaption?: boolean;
  surface?: "auto" | "cinema";
  className?: string;
}

const RATIO_CLASS: Record<PlaceholderRatio, string> = {
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  "1/1": "aspect-square",
  auto: "",
};

export function PlaceholderPlate({
  src,
  alt,
  title,
  titleHi,
  caption,
  captionHi,
  slotKey,
  ratio = "16/10",
  showBadge = true,
  showCaption = true,
  surface = "auto",
  className,
}: PlaceholderPlateProps) {
  const { t } = useLocale();
  const isCinema = surface === "cinema";

  const resolvedTitle = title ? t(title, titleHi ?? title) : null;
  const resolvedCaption = caption
    ? t(caption, captionHi ?? caption)
    : t(
        slotKey
          ? `Photo pending (${slotKey}) — swap in mediaSlots.ts`
          : "Photo pending — swap in mediaSlots.ts",
        slotKey
          ? `फ़ोटो लंबित (${slotKey}) — mediaSlots.ts में बदलें`
          : "फ़ोटो लंबित — mediaSlots.ts में बदलें"
      );

  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-2xl border",
        isCinema
          ? "border-line-cinema bg-white/[0.03]"
          : "border-line bg-bg-subtle",
        className
      )}
    >
      <div className={cn("relative w-full overflow-hidden", RATIO_CLASS[ratio])}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-butter)] group-hover:scale-[1.015]"
        />

        {showBadge && (
          <div
            className={cn(
              "pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-dashed px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] uppercase backdrop-blur-md",
              isCinema
                ? "border-white/30 bg-[#0E1016]/90 text-[#D4D4DC]"
                : "border-ink/25 bg-[#F4F1E8]/92 text-[#27272A] dark:border-white/25 dark:bg-[#0E1016]/90 dark:text-[#D4D4DC]"
            )}
          >
            <Camera className="h-3 w-3 opacity-85" aria-hidden="true" />
            <span>{t("Media Slot", "मीडिया स्लॉट")}</span>
          </div>
        )}
      </div>

      {showCaption && (resolvedTitle || resolvedCaption) && (
        <figcaption
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5",
            isCinema
              ? "border-line-cinema text-ink-cinema-muted"
              : "border-line text-ink-muted"
          )}
        >
          {resolvedTitle && (
            <span
              className={cn(
                "text-xs font-medium",
                isCinema ? "text-ink-cinema" : "text-ink"
              )}
            >
              {resolvedTitle}
            </span>
          )}
          <span
            className={cn(
              "font-mono text-[10px] tracking-[0.03em]",
              isCinema ? "text-[#C7C6D0]" : "text-ink-muted"
            )}
          >
            {resolvedCaption}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
