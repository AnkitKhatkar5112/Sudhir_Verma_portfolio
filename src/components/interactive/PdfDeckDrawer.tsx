"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Minimize2,
  Quote,
  X,
  ZoomIn,
} from "lucide-react";
import {
  ISOMAX_DECK_SLIDES,
  ISOMAX_PDF_CATALOGUES,
} from "@/data/isomax";
import { UI_DICT } from "@/data/i18n";
import { useLocale } from "@/context/LocaleContext";
import {
  TOTAL_DECK_SLIDES,
  useOverlay,
  type PdfDrawerTab,
} from "@/context/OverlayContext";
import { cn } from "@/lib/cn";

const BUTTER_EASE: [number, number, number, number] = [0.2, 0.715, 0.205, 0.99];

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";
  if (bytes >= 1_000_000) {
    return `${(bytes / 1_000_000).toFixed(2)} MB`;
  }
  return `${Math.round(bytes / 1000)} KB`;
}

export function PdfDeckDrawer() {
  const { t } = useLocale();
  const {
    pdfDrawer,
    closePdfDrawer,
    setPdfDrawerTab,
    setPdfDrawerSlide,
  } = useOverlay();

  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pdfItemRefs = useRef<Record<string, HTMLElement | null>>({});

  const zoomKey = `${pdfDrawer.open}-${pdfDrawer.tab}-${pdfDrawer.slide}`;
  const [zoomState, setZoomState] = useState<{ key: string; zoomed: boolean }>({
    key: zoomKey,
    zoomed: false,
  });
  const zoomed = zoomState.key === zoomKey ? zoomState.zoomed : false;
  const toggleZoom = () => {
    setZoomState((prev) => ({
      key: zoomKey,
      zoomed: prev.key === zoomKey ? !prev.zoomed : true,
    }));
  };

  const activeSlideIndex = Math.max(
    0,
    Math.min(ISOMAX_DECK_SLIDES.length - 1, pdfDrawer.slide - 1)
  );
  const currentSlide = ISOMAX_DECK_SLIDES[activeSlideIndex];

  // Body scroll lock & focus management.
  useEffect(() => {
    if (!pdfDrawer.open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 40);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [pdfDrawer.open]);

  // Scroll highlighted PDF into view when opened with a specific pdfId.
  useEffect(() => {
    if (!pdfDrawer.open || pdfDrawer.tab !== "catalogues" || !pdfDrawer.pdfId) {
      return;
    }
    const target = pdfItemRefs.current[pdfDrawer.pdfId];
    if (target) {
      const timer = window.setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 180);
      return () => window.clearTimeout(timer);
    }
  }, [pdfDrawer.open, pdfDrawer.tab, pdfDrawer.pdfId]);

  // Auto-scroll thumbnail strip to keep current slide visible.
  useEffect(() => {
    if (!pdfDrawer.open || pdfDrawer.tab !== "deck") return;
    const btn = thumbRefs.current[activeSlideIndex];
    if (btn) {
      btn.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeSlideIndex, pdfDrawer.open, pdfDrawer.tab]);

  // Keyboard navigation (ArrowLeft/ArrowRight/Home/End) on deck tab.
  // Escape is already handled by OverlayContext.
  useEffect(() => {
    if (!pdfDrawer.open || pdfDrawer.tab !== "deck") return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPdfDrawerSlide(pdfDrawer.slide > 1 ? pdfDrawer.slide - 1 : TOTAL_DECK_SLIDES);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setPdfDrawerSlide(pdfDrawer.slide < TOTAL_DECK_SLIDES ? pdfDrawer.slide + 1 : 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        setPdfDrawerSlide(1);
      } else if (event.key === "End") {
        event.preventDefault();
        setPdfDrawerSlide(TOTAL_DECK_SLIDES);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pdfDrawer.open, pdfDrawer.tab, pdfDrawer.slide, setPdfDrawerSlide]);

  const handleTabChange = (tab: PdfDrawerTab) => {
    setPdfDrawerTab(tab);
  };

  const handlePrev = () => {
    setPdfDrawerSlide(
      pdfDrawer.slide > 1 ? pdfDrawer.slide - 1 : TOTAL_DECK_SLIDES
    );
  };

  const handleNext = () => {
    setPdfDrawerSlide(
      pdfDrawer.slide < TOTAL_DECK_SLIDES ? pdfDrawer.slide + 1 : 1
    );
  };

  return (
    <AnimatePresence>
      {pdfDrawer.open && (
        <div
          className="fixed inset-0 z-[120] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: BUTTER_EASE }}
            onClick={closePdfDrawer}
            aria-hidden="true"
            className="absolute inset-0 bg-[#070a14]/65 backdrop-blur-md"
          />

          {/* Slide-over Panel */}
          <motion.aside
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: BUTTER_EASE }}
            className="relative z-10 flex h-full w-full max-w-4xl flex-col border-l border-line bg-bg shadow-2xl"
          >
            {/* Header */}
            <header className="flex shrink-0 flex-col gap-4 border-b border-line bg-bg-elevated px-5 pt-5 pb-4 sm:px-7">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#0B6E66] uppercase dark:text-[#37B7BB]">
                    ISOMAX · Isotope Imaging Pvt. Ltd.
                  </p>
                  <h2
                    id={titleId}
                    className="mt-1 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                  >
                    {t(
                      UI_DICT.modals.pdfDrawerTitle.en,
                      UI_DICT.modals.pdfDrawerTitle.hi
                    )}
                  </h2>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closePdfDrawer}
                  aria-label={t("Close technical library", "लाइब्रेरी बंद करें")}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-ink transition-colors hover:border-line-strong hover:bg-bg-subtle"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Tab Switcher */}
              <div
                role="tablist"
                aria-label={t("Library view", "लाइब्रेरी दृश्य")}
                className="flex items-center gap-2 rounded-full border border-line bg-bg-subtle/70 p-1 sm:w-fit"
              >
                {(
                  [
                    {
                      id: "catalogues" as PdfDrawerTab,
                      icon: FileText,
                      en: UI_DICT.modals.tabCatalogues.en,
                      hi: UI_DICT.modals.tabCatalogues.hi,
                    },
                    {
                      id: "deck" as PdfDrawerTab,
                      icon: Layers,
                      en: UI_DICT.modals.tabDeck.en,
                      hi: UI_DICT.modals.tabDeck.hi,
                    },
                  ] as const
                ).map((tab) => {
                  const active = pdfDrawer.tab === tab.id;
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleTabChange(tab.id)}
                      className={cn(
                        "relative inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:flex-none sm:text-[13px]",
                        active
                          ? "text-bg"
                          : "text-ink-muted hover:text-ink"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="pdf-drawer-active-tab"
                          transition={{ duration: 0.3, ease: BUTTER_EASE }}
                          className="absolute inset-0 rounded-full bg-ink"
                        />
                      )}
                      <Icon
                        className="relative z-10 h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="relative z-10">
                        {t(tab.en, tab.hi)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </header>

            {/* Drawer Content */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7"
            >
              <AnimatePresence mode="wait">
                {pdfDrawer.tab === "catalogues" ? (
                  <motion.div
                    key="catalogues-panel"
                    role="tabpanel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: BUTTER_EASE }}
                    className="space-y-3.5"
                  >
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {t(
                        "Official downloadable PDF technical catalogues and AERB e-LORA regulatory guides.",
                        "आधिकारिक डाउनलोड योग्य PDF तकनीकी कैटलॉग एवं AERB e-LORA नियामक दिशानिर्देश।"
                      )}
                    </p>

                    {ISOMAX_PDF_CATALOGUES.map((cat, idx) => {
                      const isHighlighted = pdfDrawer.pdfId === cat.id;
                      return (
                        <article
                          key={cat.id}
                          ref={(node) => {
                            pdfItemRefs.current[cat.id] = node;
                          }}
                          className={cn(
                            "flex flex-col gap-4 rounded-2xl border bg-bg-elevated p-5 transition-all duration-300 ease-[var(--ease-butter)] sm:flex-row sm:items-center sm:justify-between",
                            isHighlighted
                              ? "border-accent-isomax ring-2 ring-accent-isomax/20"
                              : "border-line hover:border-line-strong"
                          )}
                        >
                          <div className="flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-isomax/25 bg-accent-isomax-soft text-[#0B6E66] dark:text-[#37B7BB]">
                              <FileText
                                className="h-5 w-5"
                                aria-hidden="true"
                              />
                            </div>
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-[10px] tracking-[0.06em] text-ink-muted/70">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                <span className="rounded-full border border-line bg-bg-subtle px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-ink-muted uppercase">
                                  {cat.category}
                                </span>
                                <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                                  {formatBytes(cat.sizeBytes)}
                                </span>
                              </div>
                              <h3 className="text-[15px] font-semibold text-ink">
                                {t(cat.title.en, cat.title.hi)}
                              </h3>
                              <p className="text-xs leading-relaxed text-ink-muted">
                                {t(cat.description.en, cat.description.hi)}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-stretch">
                            <a
                              href={cat.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-bg whitespace-nowrap transition-opacity hover:opacity-88"
                            >
                              <ExternalLink
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              {t("Open PDF", "PDF खोलें")}
                            </a>
                            <a
                              href={cat.href}
                              download={cat.filename}
                              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line-strong bg-bg px-4 py-2 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:bg-bg-subtle"
                            >
                              <Download
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              {t("Download", "डाउनलोड")}
                            </a>
                          </div>
                        </article>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.div
                    key="deck-panel"
                    role="tabpanel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: BUTTER_EASE }}
                    className="space-y-4"
                  >
                    {/* Deck Controls Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full border border-line-strong bg-bg-elevated px-3 py-1 font-mono text-xs font-medium text-ink tabular-nums">
                          {currentSlide.paddedIndex} /{" "}
                          {String(TOTAL_DECK_SLIDES).padStart(2, "0")}
                        </span>
                        {currentSlide.isFounderMessage && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-sip/40 bg-accent-sip-soft px-3 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-[#7A4F08] uppercase dark:text-[#F6C96E]">
                            <Quote className="h-3 w-3" aria-hidden="true" />
                            {t(
                              "Founder & CEO Message",
                              "संस्थापक एवं सीईओ का संदेश"
                            )}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={toggleZoom}
                          aria-pressed={zoomed}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                            zoomed
                              ? "border-accent-isomax bg-accent-isomax-soft text-[#0B6E66] dark:text-[#37B7BB]"
                              : "border-line bg-bg-elevated text-ink-muted hover:border-line-strong hover:text-ink"
                          )}
                        >
                          {zoomed ? (
                            <>
                              <Minimize2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              {t("Fit", "फ़िट")}
                            </>
                          ) : (
                            <>
                              <ZoomIn
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              {t("Zoom 1.5×", "ज़ूम 1.5×")}
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label={t("Previous slide", "पिछली स्लाइड")}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-bg-elevated text-ink transition-colors hover:bg-ink hover:text-bg"
                        >
                          <ChevronLeft
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label={t("Next slide", "अगली स्लाइड")}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-bg-elevated text-ink transition-colors hover:bg-ink hover:text-bg"
                        >
                          <ChevronRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>

                    {/* Slide Stage */}
                    <div
                      data-lenis-prevent
                      className={cn(
                        "relative overflow-auto rounded-2xl border border-line bg-[#0b101b]",
                        zoomed ? "max-h-[60vh] cursor-zoom-out" : "cursor-zoom-in"
                      )}
                      onClick={toggleZoom}
                      role="button"
                      tabIndex={0}
                      aria-label={
                        zoomed
                          ? t("Zoom out slide", "स्लाइड छोटी करें")
                          : t("Zoom in slide to 1.5x", "स्लाइड 1.5x बड़ी करें")
                      }
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          toggleZoom();
                        }
                      }}
                    >
                      <div
                        className={cn(
                          "aspect-[16/9] transition-all duration-300 ease-[var(--ease-butter)]",
                          zoomed ? "w-[150%] min-w-[150%]" : "w-full"
                        )}
                      >
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={currentSlide.src}
                            src={currentSlide.src}
                            alt={`${t("Slide", "स्लाइड")} ${currentSlide.paddedIndex}: ${t(
                              currentSlide.title.en,
                              currentSlide.title.hi
                            )}`}
                            loading="lazy"
                            decoding="async"
                            initial={{ opacity: 0.35, scale: 0.99 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0.35 }}
                            transition={{ duration: 0.25, ease: BUTTER_EASE }}
                            className="block h-full w-full select-none object-contain"
                          />
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Slide Meta Caption */}
                    <div className="flex flex-col justify-between gap-3 rounded-xl border border-line bg-bg-elevated px-4 py-3.5 sm:flex-row sm:items-center">
                      <div>
                        <h3 className="text-sm font-semibold text-ink">
                          {t(currentSlide.title.en, currentSlide.title.hi)}
                        </h3>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          {t(currentSlide.caption.en, currentSlide.caption.hi)}
                        </p>
                      </div>
                      <a
                        href={currentSlide.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase transition-colors hover:border-line-strong hover:text-ink"
                      >
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        {t("Full image", "पूर्ण छवि")}
                      </a>
                    </div>

                    {/* Thumbnail Strip */}
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase">
                          {t(
                            "All 18 slides · Use ← / → arrow keys",
                            "सभी 18 स्लाइड · ← / → तीर कुंजियाँ उपयोग करें"
                          )}
                        </span>
                      </div>

                      <div
                        data-lenis-prevent
                        className="flex gap-2.5 overflow-x-auto pb-2"
                      >
                        {ISOMAX_DECK_SLIDES.map((slide, idx) => {
                          const isActive = slide.index === pdfDrawer.slide;
                          return (
                            <button
                              key={slide.paddedIndex}
                              ref={(node) => {
                                thumbRefs.current[idx] = node;
                              }}
                              type="button"
                              onClick={() => setPdfDrawerSlide(slide.index)}
                              aria-label={`${t("Go to slide", "स्लाइड पर जाएँ")} ${slide.paddedIndex}: ${t(
                                slide.title.en,
                                slide.title.hi
                              )}`}
                              aria-current={isActive ? "true" : undefined}
                              className={cn(
                                "group relative w-28 shrink-0 overflow-hidden rounded-lg border text-left transition-all duration-200",
                                isActive
                                  ? "border-accent-isomax ring-2 ring-accent-isomax/30"
                                  : "border-line opacity-70 hover:border-line-strong hover:opacity-100"
                              )}
                            >
                              <div className="aspect-[16/9] w-full bg-[#0b101b]">
                                <img
                                  src={slide.src}
                                  alt=""
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div className="flex items-center justify-between bg-bg-elevated px-1.5 py-1">
                                <span
                                  className={cn(
                                    "font-mono text-[10px] tabular-nums",
                                    isActive
                                      ? "font-semibold text-[#0B6E66] dark:text-[#37B7BB]"
                                      : "text-ink-muted"
                                  )}
                                >
                                  {slide.paddedIndex}
                                </span>
                                {slide.isFounderMessage && (
                                  <span
                                    title={t(
                                      "Founder & CEO Message",
                                      "संस्थापक एवं सीईओ का संदेश"
                                    )}
                                    className="h-1.5 w-1.5 rounded-full bg-accent-sip"
                                  />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export default PdfDeckDrawer;
