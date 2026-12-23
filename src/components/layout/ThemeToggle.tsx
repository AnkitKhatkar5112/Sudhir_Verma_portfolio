"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

export interface ThemeToggleProps {
  className?: string;
}

const emptySubscribe = () => () => {};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLocale();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={
        isDark
          ? t("Switch to light theme", "लाइट थीम पर जाएँ")
          : t("Switch to dark theme", "डार्क थीम पर जाएँ")
      }
      title={
        isDark
          ? t("Light mode", "लाइट मोड")
          : t("Dark mode", "डार्क मोड")
      }
      className={cn(
        "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-bg-subtle/80 text-ink transition-colors hover:border-line-strong hover:bg-bg-elevated",
        className
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-3.5 w-3.5 transition-transform duration-300" aria-hidden="true" />
        ) : (
          <Moon className="h-3.5 w-3.5 transition-transform duration-300" aria-hidden="true" />
        )
      ) : (
        <span className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
