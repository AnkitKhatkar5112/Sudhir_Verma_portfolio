"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { JOURNAL_ENTRIES } from "@/data/journal";
import { filterVisible, type JournalEntry } from "@/data/types";
import { CrossVentureNav } from "@/components/pages/CrossVentureNav";
import { cn } from "@/lib/cn";

type FilterKey = "all" | "conferences" | "polymers" | "healthcare";

const FILTERS: Array<{
  key: FilterKey;
  labelEn: string;
  labelHi: string;
  predicate: (entry: JournalEntry) => boolean;
}> = [
  { key: "all", labelEn: "All updates", labelHi: "सभी अपडेट", predicate: () => true },
  {
    key: "conferences",
    labelEn: "Conferences",
    labelHi: "सम्मेलन",
    predicate: (e) => e.category === "conference",
  },
  {
    key: "polymers",
    labelEn: "Masterbatches",
    labelHi: "मास्टरबैचेज़",
    predicate: (e) => e.venture === "masterbatches",
  },
  {
    key: "healthcare",
    labelEn: "Nuclear Medicine",
    labelHi: "न्यूक्लियर मेडिसिन",
    predicate: (e) => e.venture === "isomax",
  },
];

function dotColorForEntry(entry: JournalEntry): string {
  if (entry.category === "conference") return "#F94A3A";
  if (entry.venture === "masterbatches") return "#E5DBC7";
  if (entry.venture === "isomax") return "#0D9488";
  return "#5FB875";
}

export function JournalPageClient() {
  const { locale, t } = useLocale();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const visibleEntries = useMemo(
    () =>
      filterVisible(JOURNAL_ENTRIES).sort((a, b) => b.date.localeCompare(a.date)),
    []
  );

  const filteredEntries = useMemo(() => {
    const def = FILTERS.find((f) => f.key === activeFilter) ?? FILTERS[0];
    return visibleEntries.filter(def.predicate);
  }, [visibleEntries, activeFilter]);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#000000] text-[#F4F4F4]">
      {/* Clean Monochrome Editorial Header — Matches main site #updates 100% */}
      <section className="pt-[152px] pb-16 md:pt-[184px] md:pb-20">
        <div className="container-md flex flex-col items-center gap-6 text-center">
          <h1 className="dm-display-xl text-center text-[#FFFFFF]">
            {t("Update log", "अपडेट लॉग")}
          </h1>

          <p className="max-w-[560px] text-[16px] leading-[1.66] text-[#9E9EA6] sm:text-[17px]">
            {t(
              "Conferences, international congresses, and technical polymer notes across 2025 and 2026.",
              "2025 और 2026 के प्रमुख सम्मेलन, अंतरराष्ट्रीय कांग्रेस और तकनीकी पॉलिमर लेख।"
            )}
          </p>

          {/* Clean Monochrome Pill Filter Bar (zero glow blobs, zero cramped stats box) */}
          <div
            role="tablist"
            aria-label={t("Filter updates", "अपडेट फ़िल्टर करें")}
            className="mt-4 flex flex-wrap justify-center gap-2.5"
          >
            {FILTERS.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(f.key)}
                  className={cn(
                    "cursor-pointer rounded-full border px-5 py-2.5 text-[14px] font-medium transition-colors duration-200",
                    active
                      ? "border-[#FFFFFF] bg-[#FFFFFF] text-[#111111]"
                      : "border-[#26262B] bg-[#111113] text-[#D4D4D8] hover:border-[#52525B] hover:text-[#FFFFFF]"
                  )}
                >
                  {t(f.labelEn, f.labelHi)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Dispatches Grid — Pure Monochrome Cards, Meaningful Imagery */}
      <section className="pb-[112px] md:pb-[140px]">
        <div className="container-md">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {filteredEntries.map((entry) => {
              const imageSrc =
                entry.image ??
                (entry.category === "conference"
                  ? "/assets/custom/log-eanm.jpg"
                  : "/assets/custom/venture-masterbatches.jpg");

              return (
                <article
                  key={entry.id}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-[#1E1E22] bg-[#0D0D10] transition-colors duration-300 hover:border-[#3F3F46]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#141418]">
                    <img
                      src={imageSrc}
                      alt={entry.title[locale]}
                      loading="eager"
                      decoding="sync"
                      className="block h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-lift)] group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-6 p-7 sm:p-8">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-2.5 text-[14px] text-[#9E9EA6]">
                        <span
                          aria-hidden="true"
                          className="h-[7px] w-[7px] shrink-0 rounded-full"
                          style={{ backgroundColor: dotColorForEntry(entry) }}
                        />
                        <span className="tabular-nums">{entry.displayDate[locale]}</span>
                        {entry.location && (
                          <span className="text-[#71717A]">· {entry.location}</span>
                        )}
                      </div>

                      <h2 className="text-[22px] leading-[1.24] font-medium tracking-[-0.02em] text-[#FFFFFF] sm:text-[25px]">
                        {entry.title[locale]}
                      </h2>

                      <p className="text-[15px] leading-[1.64] text-[#9E9EA6]">
                        {entry.summary[locale]}
                      </p>
                    </div>

                    {entry.externalUrl && (
                      <a
                        href={entry.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-[#FFFFFF] underline underline-offset-4 transition-opacity hover:opacity-70"
                      >
                        <span>
                          {entry.externalLabel?.[locale] ?? t("View source", "स्रोत देखें")}
                        </span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CrossVentureNav current="journal" />
    </main>
  );
}
