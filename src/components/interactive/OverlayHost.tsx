"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { UI_DICT } from "@/data/i18n";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import { PdfDeckDrawer } from "./PdfDeckDrawer";
import { VideoTheaterModal } from "./VideoTheaterModal";
import { ContactRouter } from "./ContactRouter";

const BUTTER_EASE: [number, number, number, number] = [0.2, 0.715, 0.205, 0.99];

function QuickContactModal() {
  const { t } = useLocale();
  const { contactModal, closeContactModal, setContactIntent } = useOverlay();

  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!contactModal.open) return;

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
  }, [contactModal.open]);

  return (
    <AnimatePresence>
      {contactModal.open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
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
            onClick={closeContactModal}
            aria-hidden="true"
            className="absolute inset-0 bg-[#070a14]/70 backdrop-blur-md"
          />

          {/* Modal Sheet */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.34, ease: BUTTER_EASE }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-line bg-bg shadow-[0_32px_90px_-24px_rgba(0,0,0,0.55)]"
          >
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-line bg-bg-elevated px-5 py-4 sm:px-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                  {t("Sudhir Verma · Direct Desk", "सुधीर वर्मा · प्रत्यक्ष डेस्क")}
                </p>
                <h2
                  id={titleId}
                  className="mt-1 font-display text-lg font-semibold tracking-tight text-ink sm:text-xl"
                >
                  {t(
                    UI_DICT.modals.quickContactTitle.en,
                    UI_DICT.modals.quickContactTitle.hi
                  )}
                </h2>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {t(
                    UI_DICT.modals.quickContactSubtitle.en,
                    UI_DICT.modals.quickContactSubtitle.hi
                  )}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeContactModal}
                aria-label={t("Close contact dialog", "संपर्क संवाद बंद करें")}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-ink transition-colors hover:border-line-strong hover:bg-bg-subtle"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6"
            >
              <ContactRouter
                key={`${contactModal.prefill?.gradeCode ?? ""}-${contactModal.prefill?.topic ?? ""}-${contactModal.prefill?.message ?? ""}`}
                defaultIntent={contactModal.intent}
                prefillSubject={contactModal.prefill?.topic ?? ""}
                prefillMessage={contactModal.prefill?.message ?? ""}
                prefillGradeCode={contactModal.prefill?.gradeCode}
                prefillBatchKg={contactModal.prefill?.batchKg}
                prefillLdrPercent={contactModal.prefill?.ldrPercent}
                onIntentChange={setContactIntent}
                compact
                className="border-0 bg-transparent p-0 sm:p-0"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function OverlayHost() {
  return (
    <>
      <PdfDeckDrawer />
      <VideoTheaterModal />
      <QuickContactModal />
    </>
  );
}

export default OverlayHost;
