"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  X,
} from "lucide-react";
import { SIP_OVERVIEW, SIP_YOUTUBE_VIDEOS } from "@/data/sip";
import { UI_DICT } from "@/data/i18n";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import { VentureBadge } from "@/components/ui/VentureBadge";
import { cn } from "@/lib/cn";

const BUTTER_EASE: [number, number, number, number] = [0.2, 0.715, 0.205, 0.99];

export function VideoTheaterModal() {
  const { t } = useLocale();
  const { videoModal, closeVideoModal, setActiveVideoId } = useOverlay();

  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const activeIndex = Math.max(
    0,
    SIP_YOUTUBE_VIDEOS.findIndex((video) => video.id === videoModal.videoId)
  );
  const activeVideo =
    videoModal.videoId
      ? SIP_YOUTUBE_VIDEOS[activeIndex] ?? SIP_YOUTUBE_VIDEOS[0]
      : SIP_YOUTUBE_VIDEOS[0];

  // Body scroll lock & focus management.
  useEffect(() => {
    if (!videoModal.open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 40);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [videoModal.open]);

  // Arrow key switching between videos when modal is open.
  useEffect(() => {
    if (!videoModal.open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prevIdx =
          (activeIndex - 1 + SIP_YOUTUBE_VIDEOS.length) %
          SIP_YOUTUBE_VIDEOS.length;
        setActiveVideoId(SIP_YOUTUBE_VIDEOS[prevIdx].id);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        const nextIdx = (activeIndex + 1) % SIP_YOUTUBE_VIDEOS.length;
        setActiveVideoId(SIP_YOUTUBE_VIDEOS[nextIdx].id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [videoModal.open, activeIndex, setActiveVideoId]);

  const handlePrev = () => {
    const prevIdx =
      (activeIndex - 1 + SIP_YOUTUBE_VIDEOS.length) % SIP_YOUTUBE_VIDEOS.length;
    setActiveVideoId(SIP_YOUTUBE_VIDEOS[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % SIP_YOUTUBE_VIDEOS.length;
    setActiveVideoId(SIP_YOUTUBE_VIDEOS[nextIdx].id);
  };

  return (
    <AnimatePresence>
      {videoModal.open && activeVideo && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: BUTTER_EASE }}
            onClick={closeVideoModal}
            aria-hidden="true"
            className="absolute inset-0 bg-[#03050b]/82 backdrop-blur-lg"
          />

          {/* Cinema Theater Container */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.36, ease: BUTTER_EASE }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-line-cinema bg-[#070b15] text-ink-cinema shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line-cinema px-5 py-3.5 sm:px-6">
              <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                <VentureBadge variant="sip" surface="cinema">
                  {t(activeVideo.seriesLabel.en, activeVideo.seriesLabel.hi)}
                </VentureBadge>
                <span className="rounded-full border border-line-cinema bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-ink-cinema-muted uppercase">
                  {activeVideo.languageTag}
                </span>
                <span className="hidden font-mono text-[10px] tracking-[0.06em] text-ink-cinema-muted/80 uppercase sm:inline">
                  {t(
                    UI_DICT.modals.videoModalSubtitle.en,
                    UI_DICT.modals.videoModalSubtitle.hi
                  )}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeVideoModal}
                aria-label={t("Close video theater", "वीडियो थिएटर बंद करें")}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-cinema bg-white/[0.05] text-ink-cinema transition-colors hover:bg-white/[0.14]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain"
            >
              {/* Privacy-Enhanced YouTube Embed — mounted ONLY when modal is open */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  key={activeVideo.id}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              </div>

              {/* Active Video Metadata & Switcher */}
              <div className="space-y-5 p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="min-w-0 space-y-2">
                    <h2
                      id={titleId}
                      className="font-display text-lg font-semibold leading-snug tracking-tight text-ink-cinema sm:text-xl"
                    >
                      {t(
                        activeVideo.displayTitle.en,
                        activeVideo.displayTitle.hi
                      )}
                    </h2>
                    <p className="font-mono text-[11px] leading-relaxed text-[#f6c96e]/85">
                      {activeVideo.title}
                    </p>
                    <p className="max-w-2xl text-xs leading-relaxed text-ink-cinema-muted sm:text-sm">
                      {t(activeVideo.summary.en, activeVideo.summary.hi)}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={t("Previous video", "पिछला वीडियो")}
                      className="inline-flex items-center gap-1 rounded-full border border-line-cinema bg-white/[0.05] px-3 py-2 text-xs font-medium text-ink-cinema transition-colors hover:bg-white/[0.12]"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("Prev", "पिछला")}
                    </button>
                    <span className="font-mono text-[11px] text-ink-cinema-muted tabular-nums">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(SIP_YOUTUBE_VIDEOS.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={t("Next video", "अगला वीडियो")}
                      className="inline-flex items-center gap-1 rounded-full border border-line-cinema bg-white/[0.05] px-3 py-2 text-xs font-medium text-ink-cinema transition-colors hover:bg-white/[0.12]"
                    >
                      {t("Next", "अगला")}
                      <ChevronRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </button>
                    <a
                      href={activeVideo.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#f6c96e] px-3.5 py-2 text-xs font-semibold text-[#070b15] transition-opacity hover:opacity-90"
                    >
                      <ExternalLink
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      {t("YouTube", "यूट्यूब")}
                    </a>
                  </div>
                </div>

                {/* Playlist Strip of all 6 @ScienceofInnerPeace Videos */}
                <div className="space-y-3 border-t border-line-cinema pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.1em] text-ink-cinema-muted uppercase">
                      {t(
                        "Playlist · All 6 @ScienceofInnerPeace Discourses",
                        "प्लेलिस्ट · सभी 6 @ScienceofInnerPeace संवाद"
                      )}
                    </span>
                    <a
                      href={SIP_OVERVIEW.youtubeChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] text-[#f6c96e] uppercase transition-opacity hover:opacity-80"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
                      </svg>
                      {t("Visit Channel", "चैनल देखें")}
                    </a>
                  </div>

                  <div
                    data-lenis-prevent
                    className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
                  >
                    {SIP_YOUTUBE_VIDEOS.map((video, idx) => {
                      const isActive = video.id === activeVideo.id;
                      return (
                        <button
                          key={video.id}
                          type="button"
                          onClick={() => setActiveVideoId(video.id)}
                          aria-current={isActive ? "true" : undefined}
                          className={cn(
                            "group overflow-hidden rounded-xl border text-left transition-all duration-200",
                            isActive
                              ? "border-[#f6c96e] bg-[#f6c96e]/10 ring-1 ring-[#f6c96e]/40"
                              : "border-line-cinema bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.07]"
                          )}
                        >
                          <div className="relative aspect-video w-full overflow-hidden bg-black">
                            <img
                              src={video.thumbnailUrl}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className={cn(
                                "h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-butter)]",
                                isActive
                                  ? "scale-[1.03]"
                                  : "opacity-80 group-hover:scale-[1.05] group-hover:opacity-100"
                              )}
                            />
                            <span
                              className={cn(
                                "absolute inset-0 flex items-center justify-center transition-opacity",
                                isActive
                                  ? "bg-black/25 opacity-100"
                                  : "bg-black/35 opacity-0 group-hover:opacity-100"
                              )}
                            >
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f6c96e] text-[#070b15]">
                                <Play
                                  className="ml-0.5 h-3 w-3 fill-current"
                                  aria-hidden="true"
                                />
                              </span>
                            </span>
                            <span className="absolute right-1.5 bottom-1 rounded bg-black/75 px-1 py-0.5 font-mono text-[9px] text-white tabular-nums">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <div className="p-2">
                            <p
                              className={cn(
                                "line-clamp-2 text-[11px] leading-snug font-medium",
                                isActive
                                  ? "text-[#f6c96e]"
                                  : "text-ink-cinema/85"
                              )}
                            >
                              {t(video.displayTitle.en, video.displayTitle.hi)}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default VideoTheaterModal;
