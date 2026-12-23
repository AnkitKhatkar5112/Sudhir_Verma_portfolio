"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ContactIntent } from "@/lib/whatsapp";

export type PdfDrawerTab = "catalogues" | "deck";

export const TOTAL_DECK_SLIDES = 18;

export interface PdfDrawerState {
  open: boolean;
  tab: PdfDrawerTab;
  slide: number;
  pdfId?: string;
}

export interface VideoModalState {
  open: boolean;
  videoId: string | null;
}

export interface ContactPrefill {
  topic?: string;
  message?: string;
  gradeCode?: string;
  batchKg?: number;
  ldrPercent?: number;
}

export interface ContactModalState {
  open: boolean;
  intent: ContactIntent;
  prefill?: ContactPrefill;
}

export type ToastVariant = "info" | "success" | "warning" | "error";

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
}

export interface OpenPdfDrawerOptions {
  tab?: PdfDrawerTab;
  slide?: number;
  pdfId?: string;
}

export interface OverlayContextValue {
  /* PdfDeckDrawer */
  pdfDrawer: PdfDrawerState;
  openPdfDrawer: (options?: OpenPdfDrawerOptions) => void;
  closePdfDrawer: () => void;
  setPdfDrawerTab: (tab: PdfDrawerTab) => void;
  setPdfDrawerSlide: (slide: number) => void;

  /* VideoTheaterModal */
  videoModal: VideoModalState;
  openVideoModal: (videoId: string) => void;
  closeVideoModal: () => void;
  setActiveVideoId: (videoId: string) => void;

  /* QuickContactModal */
  contactModal: ContactModalState;
  openContactModal: (intent?: ContactIntent, prefill?: ContactPrefill) => void;
  closeContactModal: () => void;
  setContactIntent: (intent: ContactIntent) => void;

  /* Toast notifications */
  toasts: ToastItem[];
  showToast: (
    message: string,
    variant?: ToastVariant,
    durationMs?: number
  ) => string;
  dismissToast: (id: string) => void;

  /* Shared helpers */
  hasActiveOverlay: boolean;
  closeAllOverlays: () => void;
}

const OverlayContext = createContext<OverlayContextValue | undefined>(
  undefined
);

function clampSlide(slide: number): number {
  if (!Number.isFinite(slide)) return 1;
  return Math.max(1, Math.min(TOTAL_DECK_SLIDES, Math.round(slide)));
}

export interface OverlayProviderProps {
  children: ReactNode;
}

export function OverlayProvider({ children }: OverlayProviderProps) {
  const [pdfDrawer, setPdfDrawer] = useState<PdfDrawerState>({
    open: false,
    tab: "catalogues",
    slide: 1,
    pdfId: undefined,
  });

  const [videoModal, setVideoModal] = useState<VideoModalState>({
    open: false,
    videoId: null,
  });

  const [contactModal, setContactModal] = useState<ContactModalState>({
    open: false,
    intent: "hospital",
    prefill: undefined,
  });

  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map()
  );

  // Clean up any pending toast timers on unmount.
  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  /* PdfDeckDrawer actions */
  const openPdfDrawer = useCallback((options: OpenPdfDrawerOptions = {}) => {
    setPdfDrawer((prev) => ({
      open: true,
      tab: options.tab ?? prev.tab,
      slide: options.slide !== undefined ? clampSlide(options.slide) : prev.slide,
      pdfId: options.pdfId,
    }));
  }, []);

  const closePdfDrawer = useCallback(() => {
    setPdfDrawer((prev) => ({ ...prev, open: false }));
  }, []);

  const setPdfDrawerTab = useCallback((tab: PdfDrawerTab) => {
    setPdfDrawer((prev) => ({ ...prev, tab }));
  }, []);

  const setPdfDrawerSlide = useCallback((slide: number) => {
    setPdfDrawer((prev) => ({ ...prev, slide: clampSlide(slide) }));
  }, []);

  /* VideoTheaterModal actions */
  const openVideoModal = useCallback((videoId: string) => {
    setVideoModal({ open: true, videoId });
  }, []);

  const closeVideoModal = useCallback(() => {
    setVideoModal((prev) => ({ ...prev, open: false }));
  }, []);

  const setActiveVideoId = useCallback((videoId: string) => {
    setVideoModal((prev) => ({ ...prev, videoId }));
  }, []);

  /* QuickContactModal actions */
  const openContactModal = useCallback(
    (intent: ContactIntent = "hospital", prefill?: ContactPrefill) => {
      setContactModal({ open: true, intent, prefill });
    },
    []
  );

  const closeContactModal = useCallback(() => {
    setContactModal((prev) => ({ ...prev, open: false }));
  }, []);

  const setContactIntent = useCallback((intent: ContactIntent) => {
    setContactModal((prev) => ({ ...prev, intent }));
  }, []);

  /* Toast actions */
  const dismissToast = useCallback((id: string) => {
    const existing = toastTimersRef.current.get(id);
    if (existing) {
      clearTimeout(existing);
      toastTimersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = "info", durationMs = 3400) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, variant }]);

      if (durationMs > 0) {
        const timer = setTimeout(() => {
          toastTimersRef.current.delete(id);
          setToasts((prev) => prev.filter((item) => item.id !== id));
        }, durationMs);
        toastTimersRef.current.set(id, timer);
      }
      return id;
    },
    []
  );

  const hasActiveOverlay =
    pdfDrawer.open || videoModal.open || contactModal.open;

  const closeAllOverlays = useCallback(() => {
    setPdfDrawer((prev) => ({ ...prev, open: false }));
    setVideoModal((prev) => ({ ...prev, open: false }));
    setContactModal((prev) => ({ ...prev, open: false }));
  }, []);

  // Global Escape handler closes the topmost open overlay.
  useEffect(() => {
    if (!hasActiveOverlay) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (contactModal.open) {
        closeContactModal();
      } else if (videoModal.open) {
        closeVideoModal();
      } else if (pdfDrawer.open) {
        closePdfDrawer();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    hasActiveOverlay,
    contactModal.open,
    videoModal.open,
    pdfDrawer.open,
    closeContactModal,
    closeVideoModal,
    closePdfDrawer,
  ]);

  const value = useMemo<OverlayContextValue>(
    () => ({
      pdfDrawer,
      openPdfDrawer,
      closePdfDrawer,
      setPdfDrawerTab,
      setPdfDrawerSlide,
      videoModal,
      openVideoModal,
      closeVideoModal,
      setActiveVideoId,
      contactModal,
      openContactModal,
      closeContactModal,
      setContactIntent,
      toasts,
      showToast,
      dismissToast,
      hasActiveOverlay,
      closeAllOverlays,
    }),
    [
      pdfDrawer,
      openPdfDrawer,
      closePdfDrawer,
      setPdfDrawerTab,
      setPdfDrawerSlide,
      videoModal,
      openVideoModal,
      closeVideoModal,
      setActiveVideoId,
      contactModal,
      openContactModal,
      closeContactModal,
      setContactIntent,
      toasts,
      showToast,
      dismissToast,
      hasActiveOverlay,
      closeAllOverlays,
    ]
  );

  return (
    <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>
  );
}

export function useOverlay(): OverlayContextValue {
  const context = useContext(OverlayContext);
  if (!context) {
    throw new Error("useOverlay must be used within an OverlayProvider");
  }
  return context;
}
