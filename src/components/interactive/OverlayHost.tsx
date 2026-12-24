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
          className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-6"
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
            className="absolute inset-0 bg-black/78 backdrop-blur-md"
          />

          {/* Modal Sheet (bottom sheet on mobile, centered card on sm+) */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.98, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 18 }}
            transition={{ duration: 0.34, ease: BUTTER_EASE }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-[680px] flex-col overflow-hidden rounded-t-[24px] border border-[#26262B] bg-[#0D0D10] text-[#F4F4F4] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.75)] sm:max-h-[90vh] sm:rounded-[24px]"
          >
            <header className="flex shrink-0 items-start justify-between gap-3 border-b border-[#26262B] bg-[#0D0D10] px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
              <div className="min-w-0 flex-1">
                <h2
                  id={titleId}
                  className="text-[18px] leading-[1.2] font-medium tracking-[-0.02em] text-[#FFFFFF] sm:text-[22px]"
                >
                  {t(
                    UI_DICT.modals.quickContactTitle.en,
                    UI_DICT.modals.quickContactTitle.hi
                  )}
                </h2>
                <p className="mt-1 text-[13px] leading-[1.48] text-[#9E9EA6] sm:text-[13.5px]">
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
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#333333] bg-[#16161A] text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] sm:h-10 sm:w-10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6"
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
                className="rounded-none border-0 bg-transparent p-0 sm:p-0"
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
