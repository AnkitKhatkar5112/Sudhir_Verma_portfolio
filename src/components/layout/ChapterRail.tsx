"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

export interface ChapterItem {
  id: string;
  index: string;
  en: string;
  hi: string;
}

export const DEFAULT_HOME_CHAPTERS: ChapterItem[] = [
  { id: "hero", index: "01", en: "Overview", hi: "परिचय" },
  { id: "manifesto", index: "02", en: "Manifesto", hi: "दृष्टिकोण" },
  { id: "ventures", index: "03", en: "Ventures", hi: "उपक्रम" },
  { id: "trust", index: "04", en: "Hospital Trust", hi: "संस्थान" },
  { id: "timeline", index: "05", en: "Journey", hi: "यात्रा" },
  { id: "media", index: "06", en: "Media & Log", hi: "मीडिया" },
  { id: "connect", index: "07", en: "Connect", hi: "संपर्क" },
];

export interface ChapterRailProps {
  chapters?: ChapterItem[];
  className?: string;
}

export function ChapterRail({
  chapters = DEFAULT_HOME_CHAPTERS,
  className,
}: ChapterRailProps) {
  const { t } = useLocale();
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? "");

  useEffect(() => {
    const elements = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibility = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.intersectionRatio);
        }

        let bestId = "";
        let bestRatio = 0;

        for (const [id, ratio] of visibility.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: "-18% 0px -18% 0px",
        threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [chapters]);

  const handleSelect = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      aria-label={t("Page chapter index", "पृष्ठ अध्याय सूची")}
      className={cn(
        "fixed top-1/2 right-4 z-[40] hidden -translate-y-1/2 flex-col items-end xl:flex",
        className
      )}
    >
      <nav className="glass-pill flex flex-col gap-1.5 rounded-full px-1.5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.55)]">
        {chapters.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleSelect(chapter.id)}
              title={`${chapter.index} — ${t(chapter.en, chapter.hi)}`}
              aria-label={`${t("Jump to chapter", "अध्याय पर जाएँ")} ${chapter.index}: ${t(chapter.en, chapter.hi)}`}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "group relative flex h-7 w-7 items-center justify-center rounded-full font-mono text-[10px] tracking-[0.04em] tabular-nums transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive
                  ? "bg-[#5363F6] font-semibold text-white shadow-[0_0_16px_rgba(83,99,246,0.72)]"
                  : "text-ink-muted hover:bg-bg-subtle hover:text-ink"
              )}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-1.5 h-1 w-1 rounded-full bg-[#5363F6] shadow-[0_0_8px_#5363F6]"
                />
              )}
              <span>{chapter.index}</span>
              <span className="pointer-events-none absolute right-full mr-3 hidden items-center gap-1.5 rounded-full border border-line bg-bg-elevated/95 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-ink whitespace-nowrap uppercase shadow-lg backdrop-blur-md group-hover:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5363F6]" aria-hidden="true" />
                {t(chapter.en, chapter.hi)}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default ChapterRail;
