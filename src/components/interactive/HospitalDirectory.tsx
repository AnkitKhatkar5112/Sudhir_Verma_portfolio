"use client";

import { useId, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  ALL_HOSPITALS,
  CORPORATE_HOSPITALS,
  HOSPITAL_LOGOS,
  MEDICAL_COLLEGES,
  PRIVATE_CENTRES,
  TOTAL_VERIFIED_INSTITUTIONS,
} from "@/data/hospitals";
import type { HospitalCategory, HospitalInstitution } from "@/data/types";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

export type HospitalFilterCategory =
  | "all"
  | "corporate"
  | "private"
  | "colleges";

export interface HospitalDirectoryProps {
  defaultCategory?: HospitalFilterCategory;
  compact?: boolean;
  showMarquee?: boolean;
  className?: string;
}

const BUTTER_EASE: [number, number, number, number] = [0.2, 0.715, 0.205, 0.99];
const COMPACT_LIMIT = 12;

function matchesFilter(
  hospital: HospitalInstitution,
  filter: HospitalFilterCategory
): boolean {
  if (filter === "all") return true;
  if (filter === "corporate") return hospital.category === "corporate";
  if (filter === "private") return hospital.category === "private_centre";
  return hospital.category === "medical_college";
}

function getCategoryIcon(category: HospitalCategory) {
  switch (category) {
    case "corporate":
      return Building2;
    case "medical_college":
      return GraduationCap;
    case "private_centre":
      return ShieldCheck;
  }
}

export function HospitalDirectory({
  defaultCategory = "all",
  compact = false,
  showMarquee = true,
  className,
}: HospitalDirectoryProps) {
  const { locale, t } = useLocale();
  const instanceId = useId();
  const searchInputId = `${instanceId}-hospital-search`;

  const [category, setCategory] =
    useState<HospitalFilterCategory>(defaultCategory);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const tabs: Array<{
    id: HospitalFilterCategory;
    labelEn: string;
    labelHi: string;
    count: number;
  }> = useMemo(
    () => [
      {
        id: "corporate",
        labelEn: "Corporate Groups",
        labelHi: "कॉर्पोरेट समूह",
        count: CORPORATE_HOSPITALS.length,
      },
      {
        id: "private",
        labelEn: "Private Centres",
        labelHi: "निजी केंद्र",
        count: PRIVATE_CENTRES.length,
      },
      {
        id: "colleges",
        labelEn: "Medical Colleges",
        labelHi: "मेडिकल कॉलेज",
        count: MEDICAL_COLLEGES.length,
      },
      {
        id: "all",
        labelEn: "All",
        labelHi: "सभी",
        count: TOTAL_VERIFIED_INSTITUTIONS,
      },
    ],
    []
  );

  const filteredHospitals = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return ALL_HOSPITALS.filter((hospital) => {
      if (!matchesFilter(hospital, category)) return false;
      if (!normalized) return true;
      const haystack = [
        hospital.name,
        hospital.city ?? "",
        hospital.categoryLabel.en,
        hospital.categoryLabel.hi,
        hospital.isNemaReference ? "nema reference audit" : "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [category, query]);

  const isTrimmed =
    compact && !expanded && filteredHospitals.length > COMPACT_LIMIT;
  const visibleHospitals = isTrimmed
    ? filteredHospitals.slice(0, COMPACT_LIMIT)
    : filteredHospitals;

  const handleCategoryChange = (next: HospitalFilterCategory) => {
    setCategory(next);
    setExpanded(false);
  };

  return (
    <div className={cn("w-full space-y-8", className)}>
      {/* Optional Infinite CSS Marquee of Verified Partner Logos */}
      {showMarquee && (
        <div
          aria-label={t(
            "Selected hospital network logos",
            "चयनित अस्पताल नेटवर्क लोगो"
          )}
          className="relative overflow-hidden rounded-2xl border border-line bg-bg-subtle/60 py-5"
        >
          <div className="mb-3 flex items-center justify-between px-5">
            <span className="font-mono text-[10px] tracking-[0.1em] text-ink-muted uppercase">
              {t(
                "Institutional Trust · Verified Logos",
                "संस्थागत विश्वास · सत्यापित लोगो"
              )}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.06em] text-ink-muted/80 uppercase sm:inline">
              {t("Click logo to visit · Hover to pause", "वेबसाइट खोलने हेतु क्लिक करें · रोकने हेतु होवर")}
            </span>
          </div>

          <div
            className="marquee-wrapper relative overflow-hidden"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            }}
          >
            <div
              className="animate-marquee-left items-center gap-4 px-2 py-1"
              style={{ ["--marquee-duration" as string]: "36s" }}
            >
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1 ? "true" : undefined}
                  className="flex shrink-0 items-center gap-4"
                >
                  {HOSPITAL_LOGOS.map((logo) => (
                    <a
                      key={`${dupIndex}-${logo.id}`}
                      href={logo.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={dupIndex === 1 ? -1 : undefined}
                      title={`${logo.name} — ${logo.websiteUrl.replace(/^https?:\/\//, "")}`}
                      aria-label={
                        dupIndex === 1
                          ? undefined
                          : `${logo.name} (${t("opens official website in new tab", "आधिकारिक वेबसाइट नए टैब में खुलेगी")})`
                      }
                      className="group relative flex h-16 w-40 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-black/[0.09] bg-white px-4 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-all duration-300 ease-[var(--ease-butter)] hover:-translate-y-0.5 hover:border-[#37B7BB]/70 hover:shadow-[0_10px_24px_-12px_rgba(13,148,136,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#37B7BB] sm:h-[70px] sm:w-44"
                    >
                      <img
                        src={logo.src}
                        alt={
                          dupIndex === 1
                            ? ""
                            : locale === "hi"
                              ? logo.alt.hi
                              : logo.alt.en
                        }
                        loading="lazy"
                        decoding="async"
                        className="max-h-10 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-black/[0.05] text-black/45 opacity-0 transition-all duration-200 group-hover:bg-[#0D9488] group-hover:text-white group-hover:opacity-100"
                      >
                        <ArrowUpRight className="h-2.5 w-2.5" />
                      </span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Filter Toolbar: Category Pills + Instant Keyword Search */}
      <div className="flex flex-col gap-4 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label={t("Hospital categories", "अस्पताल श्रेणियाँ")}
          className="flex flex-wrap items-center gap-2"
        >
          {tabs.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(tab.id)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-300 ease-[var(--ease-butter)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-isomax sm:text-[13px]",
                  active
                    ? "border-transparent text-bg"
                    : "border-line bg-bg-elevated text-ink-muted hover:border-line-strong hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId={`${instanceId}-active-cat`}
                    transition={{ duration: 0.35, ease: BUTTER_EASE }}
                    className="absolute inset-0 -z-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">
                  {t(tab.labelEn, tab.labelHi)}
                </span>
                <span
                  className={cn(
                    "relative z-10 font-mono text-[11px] tabular-nums",
                    active ? "text-bg/75" : "text-ink-muted/75"
                  )}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input + Live Count Readout */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <label htmlFor={searchInputId} className="sr-only">
              {t(
                "Search hospital, city, or group",
                "अस्पताल, शहर या समूह खोजें"
              )}
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id={searchInputId}
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setExpanded(false);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape" && query) {
                  event.stopPropagation();
                  setQuery("");
                }
              }}
              placeholder={t(
                "Search hospital, city, or group…",
                "अस्पताल, शहर या समूह खोजें…"
              )}
              className="h-10 w-full rounded-full border border-line bg-bg-elevated pr-9 pl-10 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-accent-isomax focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={t("Clear search", "खोज साफ़ करें")}
                className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-bg-subtle hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            aria-live="polite"
            className="shrink-0 font-mono text-[11px] tracking-[0.04em] text-ink-muted tabular-nums uppercase"
          >
            {t("Showing", "परिणाम")}{" "}
            <strong className="font-semibold text-ink">
              {filteredHospitals.length}
            </strong>{" "}
            / {TOTAL_VERIFIED_INSTITUTIONS}
          </div>
        </div>
      </div>

      {/* Institution Grid */}
      {visibleHospitals.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-bg-subtle/40 px-6 py-14 text-center">
          <Search
            className="mb-3 h-7 w-7 text-ink-muted/60"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-ink">
            {t(
              "No matching institutions found.",
              "कोई मिलता संस्थान नहीं मिला।"
            )}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {t(
              "Try a different keyword or reset the category filter.",
              "कृपया दूसरा शब्द खोजें या श्रेणी फ़िल्टर रीसेट करें।"
            )}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-bg-elevated px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-bg"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            {t("Reset filters", "फ़िल्टर रीसेट करें")}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleHospitals.map((hospital, idx) => {
            const Icon = getCategoryIcon(hospital.category);
            return (
              <motion.article
                key={hospital.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(idx * 0.015, 0.22),
                  ease: BUTTER_EASE,
                }}
                className="group relative flex flex-col justify-between gap-3 rounded-xl border border-line bg-bg-elevated p-4 transition-all duration-300 ease-[var(--ease-butter)] hover:border-accent-isomax/40 hover:shadow-[0_10px_28px_-16px_rgba(13,148,136,0.3)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-bg-subtle text-ink-muted transition-colors group-hover:border-accent-isomax/30 group-hover:bg-accent-isomax-soft group-hover:text-[#0B6E66] dark:group-hover:text-[#37B7BB]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[14px] leading-snug font-medium text-ink">
                        {hospital.name}
                      </h3>
                      {hospital.city && (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink-muted">
                          <MapPin
                            className="h-3 w-3 shrink-0 opacity-70"
                            aria-hidden="true"
                          />
                          <span>{hospital.city}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.06em] text-ink-muted/60 tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-2.5">
                  <span className="font-mono text-[10px] tracking-[0.04em] text-ink-muted uppercase">
                    {t(hospital.categoryLabel.en, hospital.categoryLabel.hi)}
                  </span>
                  {hospital.isNemaReference && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-accent-isomax/30 bg-accent-isomax-soft px-2 py-0.5 font-mono text-[9px] tracking-[0.06em] text-[#0B6E66] uppercase dark:text-[#37B7BB]">
                      <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                      {t("NEMA Ref.", "NEMA संदर्भ")}
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Compact Expand / Collapse Footer */}
      {compact && filteredHospitals.length > COMPACT_LIMIT && (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-line pt-5 sm:flex-row">
          <p className="text-xs text-ink-muted">
            {expanded
              ? t(
                  `Showing all ${filteredHospitals.length} matching verified institutions.`,
                  `सभी ${filteredHospitals.length} सत्यापित संस्थान दिखाए जा रहे हैं।`
                )
              : t(
                  `Previewing ${visibleHospitals.length} of ${filteredHospitals.length} verified institutions across India.`,
                  `भारत भर के ${filteredHospitals.length} सत्यापित संस्थानों में से ${visibleHospitals.length} की झलक।`
                )}
          </p>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg-elevated px-5 py-2.5 text-xs font-medium text-ink transition-all duration-300 ease-[var(--ease-butter)] hover:border-ink hover:bg-ink hover:text-bg"
          >
            {expanded
              ? t("Show fewer", "कम दिखाएँ")
              : t(
                  `Show all ${filteredHospitals.length}`,
                  `सभी ${filteredHospitals.length} दिखाएँ`
                )}
          </button>
        </div>
      )}
    </div>
  );
}

export default HospitalDirectory;
