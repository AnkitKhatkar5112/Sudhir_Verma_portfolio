"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { useOverlay, type ToastVariant } from "@/context/OverlayContext";
import { BUTTER_EASE } from "@/components/motion/SplitTextReveal";
import { cn } from "@/lib/cn";

const VARIANT_META: Record<
  ToastVariant,
  { icon: typeof Info; accentClass: string }
> = {
  info: {
    icon: Info,
    accentClass: "text-accent-isomax",
  },
  success: {
    icon: CheckCircle2,
    accentClass: "text-emerald-600 dark:text-emerald-400",
  },
  warning: {
    icon: AlertTriangle,
    accentClass: "text-accent-sip",
  },
  error: {
    icon: AlertCircle,
    accentClass: "text-rose-600 dark:text-rose-400",
  },
};

const emptySubscribe = () => () => {};

export function ToastHost() {
  const { toasts, dismissToast } = useOverlay();
  const prefersReducedMotionRaw = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prefersReducedMotion = mounted ? Boolean(prefersReducedMotionRaw) : false;

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed right-4 bottom-5 z-[110] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const { icon: Icon, accentClass } = VARIANT_META[toast.variant];
          return (
            <motion.div
              key={toast.id}
              layout
              role="status"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.96 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.96 }
              }
              transition={{ duration: 0.28, ease: BUTTER_EASE }}
              className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-line-strong bg-bg-elevated/95 px-4 py-3 text-ink shadow-[0_12px_36px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:shadow-[0_16px_44px_rgba(0,0,0,0.45)]"
            >
              <Icon
                aria-hidden="true"
                className={cn("mt-0.5 h-4 w-4 shrink-0", accentClass)}
              />
              <p className="flex-1 text-sm leading-snug text-ink">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="shrink-0 rounded-full p-1 text-ink-muted transition-colors hover:bg-bg-subtle hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
