"use client";

import { useId, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  FlaskConical,
  Layers,
  MessageCircle,
  RotateCcw,
  Send,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { POLYMER_CATEGORIES, POLYMER_GRADES } from "@/data/masterbatches";
import type { PolymerCategory, PolymerGrade } from "@/data/types";
import { UI_DICT } from "@/data/i18n";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import { buildIntentWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

export interface GradeFinderLdrProps {
  className?: string;
}

const BUTTER_EASE: [number, number, number, number] = [0.2, 0.715, 0.205, 0.99];
const BATCH_PRESETS = [100, 500, 1000] as const;

export function GradeFinderLdr({ className }: GradeFinderLdrProps) {
  const { t } = useLocale();
  const { openContactModal } = useOverlay();
  const idPrefix = useId();

  const [category, setCategory] = useState<"All" | PolymerCategory>("All");
  const [carrier, setCarrier] = useState<string>("All");
  const [process, setProcess] = useState<string>("All");
  const [nonWovenOnly, setNonWovenOnly] = useState(false);

  const [selectedCode, setSelectedCode] = useState<string>(
    POLYMER_GRADES[0].code
  );
  const [batchKg, setBatchKg] = useState<number>(500);
  const [ldrPercent, setLdrPercent] = useState<number>(
    POLYMER_GRADES[0].ldrDefault
  );

  const allCarriers = useMemo(() => {
    const set = new Set<string>();
    POLYMER_GRADES.forEach((grade) =>
      grade.carriers.forEach((c) => set.add(c))
    );
    return Array.from(set).sort();
  }, []);

  const allProcesses = useMemo(() => {
    const set = new Set<string>();
    POLYMER_GRADES.forEach((grade) =>
      grade.processes.forEach((p) => set.add(p))
    );
    return Array.from(set).sort();
  }, []);

  const filteredGrades = useMemo(() => {
    return POLYMER_GRADES.filter((grade) => {
      if (category !== "All" && grade.category !== category) return false;
      if (carrier !== "All" && !grade.carriers.includes(carrier)) return false;
      if (process !== "All" && !grade.processes.includes(process)) return false;
      if (nonWovenOnly && !grade.isNonWoven) return false;
      return true;
    });
  }, [category, carrier, process, nonWovenOnly]);

  const selectedGrade: PolymerGrade = useMemo(
    () =>
      POLYMER_GRADES.find((g) => g.code === selectedCode) ?? POLYMER_GRADES[0],
    [selectedCode]
  );

  const handleSelectGrade = (grade: PolymerGrade) => {
    setSelectedCode(grade.code);
    setLdrPercent(grade.ldrDefault);
  };

  const hasActiveFilters =
    category !== "All" ||
    carrier !== "All" ||
    process !== "All" ||
    nonWovenOnly;

  const resetFilters = () => {
    setCategory("All");
    setCarrier("All");
    setProcess("All");
    setNonWovenOnly(false);
  };

  // Slider bounds expand gently around the selected grade's recommended range.
  const sliderMin = Math.max(0.5, Number((selectedGrade.ldrMin - 0.5).toFixed(1)));
  const sliderMax = Math.max(
    selectedGrade.ldrMax <= 6 ? 10 : Math.ceil(selectedGrade.ldrMax * 1.25),
    selectedGrade.ldrMax + 1
  );

  const recLeftPct = Math.max(
    0,
    Math.min(100, ((selectedGrade.ldrMin - sliderMin) / (sliderMax - sliderMin)) * 100)
  );
  const recRightPct = Math.max(
    0,
    Math.min(100, ((selectedGrade.ldrMax - sliderMin) / (sliderMax - sliderMin)) * 100)
  );

  const safeBatchKg = Number.isFinite(batchKg) && batchKg >= 0 ? batchKg : 0;
  const safeLdr = Number.isFinite(ldrPercent) && ldrPercent >= 0 ? ldrPercent : 0;

  const masterbatchKg = (safeBatchKg * safeLdr) / 100;
  const totalOutputKg = safeBatchKg + masterbatchKg;
  const exactBags = masterbatchKg / 25;
  const estimatedBags = masterbatchKg > 0 ? Math.ceil(exactBags) : 0;

  const ldrStatus: "in" | "low" | "high" =
    safeLdr < selectedGrade.ldrMin
      ? "low"
      : safeLdr > selectedGrade.ldrMax
        ? "high"
        : "in";

  const sampleMessage = useMemo(() => {
    return [
      `Requesting sample / RFQ for ${selectedGrade.code} (${selectedGrade.name.en}).`,
      `Carriers: ${selectedGrade.carriers.join(", ")}`,
      `Dosage LDR: ${safeLdr.toFixed(1)}% (recommended ${selectedGrade.ldrMin}–${selectedGrade.ldrMax}%)`,
      `Base Resin Batch: ${safeBatchKg.toLocaleString("en-IN")} kg`,
      `Masterbatch Required: ${masterbatchKg.toFixed(2)} kg (~${estimatedBags} × 25 kg bags)`,
      `Total Output: ${totalOutputKg.toFixed(2)} kg`,
    ].join("\n");
  }, [
    selectedGrade,
    safeLdr,
    safeBatchKg,
    masterbatchKg,
    estimatedBags,
    totalOutputKg,
  ]);

  const whatsappUrl = buildIntentWhatsAppUrl("polymer", {
    topic: `Sample / RFQ — ${selectedGrade.code}`,
    gradeCode: selectedGrade.code,
    batchKg: safeBatchKg,
    ldrPercent: safeLdr,
    message: sampleMessage,
  });

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-start",
        className
      )}
    >
      {/* Left: Polymer Grade Finder (7 cols on xl) */}
      <div className="space-y-5 xl:col-span-7">
        {/* Category Pills */}
        <div className="space-y-3 rounded-2xl border border-line bg-bg-elevated p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-[#B83200] uppercase dark:text-[#FF7433]">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t(
                  `Polymer Grade Finder · ${POLYMER_GRADES.length} Verified Grades`,
                  `पॉलिमर ग्रेड फ़ाइंडर · ${POLYMER_GRADES.length} सत्यापित ग्रेड`
                )}
              </span>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-ink-muted uppercase transition-colors hover:border-line-strong hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                {t("Reset", "रीसेट")}
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label={t("Filter by category", "श्रेणी के अनुसार फ़िल्टर करें")}
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              aria-pressed={category === "All"}
              onClick={() => setCategory("All")}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors",
                category === "All"
                  ? "border-[#C2410C] bg-[#C2410C] text-white"
                  : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
              )}
            >
              {t("All", "सभी")} ({POLYMER_GRADES.length})
            </button>

            {POLYMER_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.id)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors",
                    active
                      ? "border-[#C2410C] bg-[#C2410C] text-white"
                      : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
                  )}
                >
                  {t(cat.label.en, cat.label.hi)}
                </button>
              );
            })}
          </div>

          {/* Dropdowns + Non-Woven Toggle */}
          <div className="grid grid-cols-1 gap-3 border-t border-line pt-4 sm:grid-cols-3 sm:items-end">
            <div>
              <label
                htmlFor={`${idPrefix}-carrier`}
                className="mb-1.5 block font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase"
              >
                {t("Carrier Polymer", "कैरियर पॉलिमर")}
              </label>
              <select
                id={`${idPrefix}-carrier`}
                value={carrier}
                onChange={(event) => setCarrier(event.target.value)}
                className="h-10 w-full rounded-xl border border-line bg-bg px-3 text-xs font-medium text-ink focus:border-accent-mb focus:outline-none"
              >
                <option value="All">
                  {t("All Carriers", "सभी कैरियर")}
                </option>
                {allCarriers.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-process`}
                className="mb-1.5 block font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase"
              >
                {t("Process", "प्रक्रिया")}
              </label>
              <select
                id={`${idPrefix}-process`}
                value={process}
                onChange={(event) => setProcess(event.target.value)}
                className="h-10 w-full rounded-xl border border-line bg-bg px-3 text-xs font-medium text-ink focus:border-accent-mb focus:outline-none"
              >
                <option value="All">
                  {t("All Processes", "सभी प्रक्रियाएँ")}
                </option>
                {allProcesses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={nonWovenOnly}
              onClick={() => setNonWovenOnly((prev) => !prev)}
              className={cn(
                "flex h-10 items-center justify-between gap-2 rounded-xl border px-3 text-xs font-medium transition-all",
                nonWovenOnly
                  ? "border-accent-mb bg-accent-mb-soft text-[#B83200] dark:text-[#FF7433]"
                  : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
              )}
            >
              <span className="inline-flex items-center gap-1.5 truncate">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {t("Non-Woven Only", "केवल नॉन-वोवन")}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-4.5 w-8 shrink-0 items-center rounded-full p-0.5 transition-colors",
                  nonWovenOnly ? "bg-accent-mb justify-end" : "bg-ink/20 justify-start dark:bg-white/20"
                )}
              >
                <span className="h-3.5 w-3.5 rounded-full bg-white shadow-sm" />
              </span>
            </button>
          </div>
        </div>

        {/* Grade Cards List */}
        <div className="flex items-center justify-between px-1">
          <span
            aria-live="polite"
            className="font-mono text-[11px] tracking-[0.04em] text-ink-muted uppercase tabular-nums"
          >
            {t("Showing", "परिणाम")}{" "}
            <strong className="text-ink">{filteredGrades.length}</strong> /{" "}
            {POLYMER_GRADES.length} ·{" "}
            {t(
              "Click any grade to load into LDR calculator",
              "LDR कैलकुलेटर में लोड करने के लिए किसी भी ग्रेड पर क्लिक करें"
            )}
          </span>
        </div>

        {filteredGrades.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line-strong bg-bg-subtle/40 px-6 py-12 text-center">
            <FlaskConical
              className="mx-auto mb-3 h-6 w-6 text-ink-muted/60"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-ink">
              {t(
                "No grades match those filters.",
                "इन फ़िल्टरों के अनुरूप कोई ग्रेड नहीं मिला।"
              )}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-bg-elevated px-4 py-2 text-xs font-medium text-ink hover:bg-ink hover:text-bg"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {t("Show all 10 grades", "सभी 10 ग्रेड दिखाएँ")}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {filteredGrades.map((grade) => {
              const isSelected = grade.code === selectedGrade.code;
              return (
                <motion.button
                  key={grade.code}
                  type="button"
                  onClick={() => handleSelectGrade(grade)}
                  aria-pressed={isSelected}
                  layout
                  transition={{ duration: 0.28, ease: BUTTER_EASE }}
                  className={cn(
                    "group flex flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ease-[var(--ease-butter)]",
                    isSelected
                      ? "border-accent-mb bg-bg-elevated shadow-[0_14px_34px_-18px_rgba(255,90,10,0.45)] ring-1 ring-accent-mb"
                      : "border-line bg-bg-elevated hover:border-accent-mb/45"
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono text-[11px] font-semibold tracking-[0.04em]",
                          isSelected
                            ? "text-[#B83200] dark:text-[#FF7433]"
                            : "text-ink"
                        )}
                      >
                        {grade.code}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {grade.isNonWoven && (
                          <span className="rounded-full border border-accent-mb/30 bg-accent-mb-soft px-2 py-0.5 font-mono text-[9px] tracking-[0.06em] text-[#B83200] uppercase dark:text-[#FF7433]">
                            {t("Non-Woven", "नॉन-वोवन")}
                          </span>
                        )}
                        <span className="rounded-full border border-line bg-bg-subtle px-2 py-0.5 font-mono text-[9px] tracking-[0.04em] text-ink-muted uppercase tabular-nums">
                          {grade.ldrMin}–{grade.ldrMax}%
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold leading-snug text-ink">
                        {t(grade.name.en, grade.name.hi)}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                        {t(grade.description.en, grade.description.hi)}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-line/70 pt-2.5">
                    <div className="flex flex-wrap items-center gap-1">
                      {grade.carriers.map((c) => (
                        <span
                          key={c}
                          className="rounded-md border border-line bg-bg px-1.5 py-0.5 font-mono text-[9px] text-ink-muted"
                        >
                          {c}
                        </span>
                      ))}
                      {grade.loadingNote && (
                        <span className="ml-auto font-mono text-[10px] font-medium text-ink-muted">
                          {grade.loadingNote}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Right: Built-in LDR Dosage Calculator (5 cols on xl, sticky) */}
      <aside className="rounded-3xl border border-line bg-bg-elevated p-5 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.2)] sm:p-6 xl:sticky xl:top-24 xl:col-span-5">
        <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-[#B83200] uppercase dark:text-[#FF7433]">
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("LDR Dosage Calculator", "LDR डोज़ कैलकुलेटर")}</span>
            </div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
              {selectedGrade.code}
            </h3>
            <p className="text-xs text-ink-muted">
              {t(selectedGrade.name.en, selectedGrade.name.hi)}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-accent-mb/30 bg-accent-mb-soft px-2.5 py-1 font-mono text-[10px] text-[#B83200] dark:text-[#FF7433]">
            {t(selectedGrade.categoryLabel.en, selectedGrade.categoryLabel.hi)}
          </span>
        </div>

        {/* Selected Grade Highlights */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {selectedGrade.processes.map((proc) => (
            <span
              key={proc}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-bg-subtle px-2.5 py-1 text-[10px] text-ink-muted"
            >
              <Layers className="h-2.5 w-2.5 opacity-70" aria-hidden="true" />
              {proc}
            </span>
          ))}
        </div>

        {/* Batch Weight Input + Quick Presets */}
        <div className="mt-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={`${idPrefix}-batch`}
              className="font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase"
            >
              {t(
                UI_DICT.ldrCalculator.batchWeight.en,
                UI_DICT.ldrCalculator.batchWeight.hi
              )}
            </label>
            <div className="flex items-center gap-1.5">
              {BATCH_PRESETS.map((preset) => {
                const active = safeBatchKg === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setBatchKg(preset)}
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[10px] tabular-nums transition-colors",
                      active
                        ? "border-ink bg-ink text-bg"
                        : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
                    )}
                  >
                    {preset} kg
                  </button>
                );
              })}
            </div>
          </div>
          <div className="relative">
            <input
              id={`${idPrefix}-batch`}
              type="number"
              min={1}
              max={100000}
              step={10}
              value={batchKg}
              onChange={(event) => {
                const val = Number(event.target.value);
                setBatchKg(Number.isFinite(val) ? Math.max(0, val) : 0);
              }}
              className="h-11 w-full rounded-xl border border-line bg-bg pr-12 pl-4 font-mono text-base font-semibold text-ink tabular-nums focus:border-accent-mb focus:outline-none"
            />
            <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 font-mono text-xs text-ink-muted">
              kg
            </span>
          </div>
        </div>

        {/* Target LDR Slider + Number Input */}
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={`${idPrefix}-ldr`}
              className="font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase"
            >
              {t(
                UI_DICT.ldrCalculator.targetLdr.en,
                UI_DICT.ldrCalculator.targetLdr.hi
              )}
            </label>
            <div className="flex items-center gap-2">
              <div className="relative w-24">
                <input
                  id={`${idPrefix}-ldr`}
                  type="number"
                  min={0.1}
                  max={50}
                  step={0.1}
                  value={ldrPercent}
                  onChange={(event) => {
                    const val = Number(event.target.value);
                    setLdrPercent(
                      Number.isFinite(val) ? Math.max(0, Math.min(50, val)) : 0
                    );
                  }}
                  className="h-9 w-full rounded-lg border border-line bg-bg pr-7 pl-2.5 font-mono text-sm font-semibold text-ink tabular-nums focus:border-accent-mb focus:outline-none"
                />
                <span className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 font-mono text-xs text-ink-muted">
                  %
                </span>
              </div>
              {ldrPercent !== selectedGrade.ldrDefault && (
                <button
                  type="button"
                  onClick={() => setLdrPercent(selectedGrade.ldrDefault)}
                  title={t("Reset to default LDR", "डिफ़ॉल्ट LDR पर रीसेट करें")}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-bg text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Slider with Recommended Band */}
          <div className="relative pt-2 pb-1">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[15px] right-0 left-0 h-2 overflow-hidden rounded-full bg-bg-subtle"
            >
              <div
                style={{
                  left: `${recLeftPct}%`,
                  width: `${Math.max(4, recRightPct - recLeftPct)}%`,
                }}
                className="absolute top-0 bottom-0 rounded-full bg-emerald-500/35"
              />
            </div>
            <input
              type="range"
              aria-label={t(
                "Target LDR percentage slider",
                "लक्षित LDR प्रतिशत स्लाइडर"
              )}
              min={sliderMin}
              max={sliderMax}
              step={0.1}
              value={Math.min(sliderMax, Math.max(sliderMin, safeLdr))}
              onChange={(event) => setLdrPercent(Number(event.target.value))}
              className="relative z-10 h-5 w-full cursor-pointer appearance-none bg-transparent accent-accent-mb"
            />
            <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-ink-muted tabular-nums">
              <span>{sliderMin.toFixed(1)}%</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {t("Recommended", "अनुशंसित")}: {selectedGrade.ldrMin}–
                {selectedGrade.ldrMax}%
              </span>
              <span>{sliderMax.toFixed(1)}%</span>
            </div>
          </div>

          {/* Status Feedback Pill */}
          <div
            className={cn(
              "inline-flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-xs",
              ldrStatus === "in"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300"
            )}
          >
            {ldrStatus === "in" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {ldrStatus === "in"
                ? t(
                    `Within ${selectedGrade.code} recommended dosage range.`,
                    `${selectedGrade.code} की अनुशंसित डोज़ सीमा के भीतर।`
                  )
                : ldrStatus === "low"
                  ? t(
                      `Below min (${selectedGrade.ldrMin}%) — opacity/performance may dip.`,
                      `न्यूनतम (${selectedGrade.ldrMin}%) से कम — प्रदर्शन प्रभावित हो सकता है।`
                    )
                  : t(
                      `Above max (${selectedGrade.ldrMax}%) — verify dispersion & cost.`,
                      `अधिकतम (${selectedGrade.ldrMax}%) से अधिक — डिस्पर्शन व लागत जाँचें।`
                    )}
            </span>
          </div>
        </div>

        {/* Computed Output Grid */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-accent-mb/30 bg-accent-mb-soft p-3.5">
            <p className="font-mono text-[10px] tracking-[0.06em] text-[#B83200] uppercase dark:text-[#FF7433]">
              {t("Masterbatch Required", "आवश्यक मास्टरबैच")}
            </p>
            <p className="mt-1 font-display text-2xl font-bold tracking-tight text-ink tabular-nums">
              {masterbatchKg.toFixed(2)}{" "}
              <span className="font-mono text-xs font-medium text-ink-muted">
                kg
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-bg p-3.5">
            <p className="font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase">
              {t("Base Resin", "बेस रेज़िन")}
            </p>
            <p className="mt-1 font-display text-2xl font-bold tracking-tight text-ink tabular-nums">
              {safeBatchKg.toLocaleString("en-IN")}{" "}
              <span className="font-mono text-xs font-medium text-ink-muted">
                kg
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-bg p-3.5">
            <p className="font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase">
              {t("Total Output", "कुल उत्पादन")}
            </p>
            <p className="mt-1 font-display text-xl font-bold tracking-tight text-ink tabular-nums">
              {totalOutputKg.toFixed(2)}{" "}
              <span className="font-mono text-xs font-medium text-ink-muted">
                kg
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-bg p-3.5">
            <p className="font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase">
              {t("Est. 25 kg Bags", "अनुमानित 25 किग्रा बैग")}
            </p>
            <p className="mt-1 font-display text-xl font-bold tracking-tight text-ink tabular-nums">
              {estimatedBags}{" "}
              <span className="font-mono text-[11px] font-normal text-ink-muted">
                ({exactBags.toFixed(2)})
              </span>
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#C2410C] px-5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#9A3412] sm:text-[13px]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t(
              "Request Sample on WhatsApp",
              "व्हाट्सऐप पर सैंपल मँगाएँ"
            )}
          </a>

          <button
            type="button"
            onClick={() =>
              openContactModal("polymer", {
                topic: `Sample / RFQ — ${selectedGrade.code}`,
                gradeCode: selectedGrade.code,
                batchKg: safeBatchKg,
                ldrPercent: safeLdr,
                message: sampleMessage,
              })
            }
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-bg px-4 text-xs font-medium text-ink transition-colors hover:bg-bg-subtle"
          >
            <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {t("Open Full RFQ Router", "पूर्ण RFQ राउटर खोलें")}
          </button>
        </div>
      </aside>
    </div>
  );
}

export default GradeFinderLdr;
