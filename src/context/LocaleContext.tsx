"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "en" | "hi";

const STORAGE_KEY = "sudhir-portfolio-locale";

export interface LocaleContextValue {
  locale: Locale;
  isHindi: boolean;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: <T = string>(en: T, hi: T) => T;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

const listeners = new Set<() => void>();
let fallbackLocale: Locale | null = null;

function readStoredLocale(defaultLocale: Locale): Locale {
  if (typeof window === "undefined") return defaultLocale;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "hi") {
      return saved;
    }
  } catch {
    // Ignore storage access errors (private browsing, sandboxed iframes).
  }
  return fallbackLocale ?? defaultLocale;
}

function subscribeToLocale(onStoreChange: () => void): () => void {
  listeners.add(onStoreChange);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      onStoreChange();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(onStoreChange);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function emitLocaleChange() {
  listeners.forEach((listener) => listener());
}

function writeStoredLocale(next: Locale) {
  fallbackLocale = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  }
  applyDocumentLocale(next);
  emitLocaleChange();
}

function applyDocumentLocale(locale: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
  document.documentElement.dataset.lang = locale;
}

export interface LocaleProviderProps {
  children: ReactNode;
  defaultLocale?: Locale;
}

export function LocaleProvider({
  children,
  defaultLocale = "en",
}: LocaleProviderProps) {
  const locale = useSyncExternalStore<Locale>(
    subscribeToLocale,
    () => readStoredLocale(defaultLocale),
    () => defaultLocale
  );

  // Keep <html lang> and data-lang synchronized with the active locale (external DOM sink only).
  useEffect(() => {
    applyDocumentLocale(locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    writeStoredLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    const current = readStoredLocale(defaultLocale);
    const next: Locale = current === "en" ? "hi" : "en";
    writeStoredLocale(next);
  }, [defaultLocale]);

  const t = useCallback(
    <T = string,>(en: T, hi: T): T => (locale === "hi" ? hi : en),
    [locale]
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      isHindi: locale === "hi",
      setLocale,
      toggleLocale,
      t,
    }),
    [locale, setLocale, toggleLocale, t]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}
