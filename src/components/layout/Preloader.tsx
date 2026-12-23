"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, registerGsapPlugins } from "@/lib/motion";
import { useLocale } from "@/context/LocaleContext";

const SESSION_KEY = "sv-dm-preloader-seen";
const DURATION_MS = 950;

const STEPS = [
  { en: "Clinical Precision", hi: "क्लिनिकल सटीकता" },
  { en: "Industrial Scale", hi: "औद्योगिक विस्तार" },
  { en: "Inner Stillness", hi: "आंतरिक स्थिरता" },
] as const;

export function Preloader() {
  const { t } = useLocale();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  const overlayRef = useRef<HTMLDivElement>(null);
  const closedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const revealPage = useCallback(() => {
    const shell = document.getElementById("page-reveal-shell");
    if (!shell) return;
    registerGsapPlugins();
    gsap.fromTo(
      shell,
      { y: "22vh" },
      {
        y: "0vh",
        duration: 0.9,
        ease: "osmo-ease",
        clearProps: "transform",
      }
    );
  }, []);

  const dismiss = useCallback(() => {
    if (closedRef.current) return;
    closedRef.current = true;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restrictions.
    }

    setProgress(100);
    setStepIndex(STEPS.length - 1);

    const overlay = overlayRef.current;
    registerGsapPlugins();

    if (overlay) {
      revealPage();
      gsap.to(overlay, {
        yPercent: -100,
        duration: 0.72,
        ease: "osmo-ease",
        onComplete: () => setVisible(false),
      });
    } else {
      setVisible(false);
    }
  }, [revealPage]);

  useEffect(() => {
    registerGsapPlugins();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    if (reduced || seen) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore.
      }
      return;
    }

    const startId = requestAnimationFrame(() => {
      setMounted(true);
      setVisible(true);
      closedRef.current = false;

      const shell = document.getElementById("page-reveal-shell");
      if (shell) {
        gsap.set(shell, { y: "22vh" });
      }

      const start = performance.now();

      const tick = (now: number) => {
        if (closedRef.current) return;
        const ratio = Math.min(1, (now - start) / DURATION_MS);
        const eased = 1 - Math.pow(1 - ratio, 2.2);
        const pct = Math.round(eased * 100);
        setProgress(pct);
        setStepIndex(pct < 36 ? 0 : pct < 74 ? 1 : 2);

        if (ratio < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          timerRef.current = window.setTimeout(dismiss, 80);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(startId);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [dismiss]);

  if (!mounted || !visible) return null;

  const padded = String(progress).padStart(3, "0");

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label={t(
        "Loading Sudhir Verma portfolio. Click anywhere to skip.",
        "सुधीर वर्मा पोर्टफ़ोलियो लोड हो रहा है।"
      )}
      onClick={dismiss}
      className="dm-dot-grid fixed inset-0 z-[130] flex cursor-pointer flex-col justify-between px-5 py-8 text-[#F4F4F4] select-none md:px-10 md:py-10"
    >
      {/* Top minimal row */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-[14px] font-medium text-[#F4F4F4]">Sudhir Verma</span>
        <span className="text-[14px] text-[#9E9EA6] transition-colors hover:text-[#FFFFFF]">
          {t("Skip", "छोड़ें")}
        </span>
      </div>

      {/* Center stepping status pill + restrained live counter */}
      <div className="flex flex-col items-center gap-6">
        <div
          className="inline-flex h-10 items-center gap-3 overflow-hidden rounded-full border border-[#333333] bg-[#121215] px-5"
          style={{ minWidth: "240px", justifyContent: "center" }}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5FB875]"
          />
          <div className="relative h-5 w-44 overflow-hidden">
            <div
              className="flex flex-col"
              style={{
                transform: `translate3d(0, -${stepIndex * 20}px, 0)`,
                transition: "transform 0.4s cubic-bezier(0.7, 0, 0.2, 1)",
              }}
            >
              {STEPS.map((step) => (
                <span
                  key={step.en}
                  className="flex h-5 items-center justify-center whitespace-nowrap text-[14px] font-medium text-[#F4F4F4]"
                >
                  {t(step.en, step.hi)}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="font-display text-[clamp(3.5rem,9vw,7.5rem)] leading-none font-normal tracking-[-0.04em] text-[#FFFFFF] tabular-nums">
          {padded}
          <span className="ml-1 text-[0.38em] text-[#7A7A85]">%</span>
        </div>
      </div>

      {/* Bottom hairline progress bar */}
      <div className="flex flex-col gap-4">
        <div className="h-px w-full overflow-hidden bg-[#26262B]">
          <div
            className="h-full bg-[#FFFFFF]"
            style={{
              width: `${progress}%`,
              transition: "width 0.12s linear",
            }}
          />
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-[13px] text-[#7A7A85]">
            {t("ISOMAX Group · SIP Foundation", "ISOMAX ग्रुप · SIP फ़ाउंडेशन")}
          </span>
          <span className="text-[13px] text-[#7A7A85]">India · Europe</span>
        </div>
      </div>
    </div>
  );
}

export default Preloader;
