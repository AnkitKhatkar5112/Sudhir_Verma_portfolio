"use client";

import { ArrowDownRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

export interface UpNextLinkProps {
  targetId: string;
  index: string;
  en: string;
  hi: string;
  surface?: "auto" | "cinema";
  className?: string;
}

export function UpNextLink({
  targetId,
  index,
  en,
  hi,
  surface = "auto",
  className,
}: UpNextLinkProps) {
  const { t } = useLocale();
  const isCinema = surface === "cinema";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className={cn(
        "mt-14 flex items-center justify-between gap-4 border-t pt-5 md:mt-20",
        isCinema ? "border-line-cinema" : "border-line",
        className
      )}
    >
      <span
        className={cn(
          "hidden font-mono text-[10px] tracking-[0.12em] uppercase sm:inline",
          isCinema ? "text-[#A3A2A0]" : "text-[#52504A] dark:text-[#A3A2A0]"
        )}
      >
        {t("Sudhir Verma · Verified Portfolio", "सुधीर वर्मा · सत्यापित पोर्टफ़ोलियो")}
      </span>

      <a
        href={`#${targetId}`}
        onClick={handleClick}
        className={cn(
          "group ml-auto inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.09em] uppercase transition-all duration-300 ease-[var(--ease-dm)]",
          isCinema
            ? "border-line-cinema bg-white/[0.03] text-[#A3A2A0] hover:border-[#5363F6]/55 hover:text-white"
            : "border-line bg-bg-elevated/60 text-[#52504A] hover:border-[#5363F6]/50 hover:text-[#0A0A0A] dark:text-[#A3A2A0] dark:hover:text-white"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#5363F6]/80 transition-transform duration-300 group-hover:scale-125" />
        <span>{t("Up next", "अगला अध्याय")}</span>
        <span className={cn("tabular-nums", isCinema ? "text-ink-cinema" : "text-ink")}>
          ({index})
        </span>
        <span className={cn("font-medium", isCinema ? "text-ink-cinema" : "text-ink")}>
          {t(en, hi)}
        </span>
        <ArrowDownRight
          className="h-3.5 w-3.5 transition-transform duration-300 ease-[var(--ease-dm)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}
