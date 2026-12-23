"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, registerGsapPlugins } from "@/lib/motion";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

interface DockDestination {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  bg: string;
  border: string;
  color: string;
  midRotate: number;
  kind: "linkedin" | "youtube" | "instagram" | "image";
  imgSrc?: string;
  imgPad?: string;
  imgClassName?: string;
}

const DESTINATIONS: DockDestination[] = [
  {
    id: "linkedin",
    label: "LinkedIn — Sudhir Verma",
    shortLabel: "LinkedIn",
    href: "https://in.linkedin.com/in/sudhir-verma-9a946b17",
    bg: "#111113",
    border: "rgba(255,255,255,0.14)",
    color: "#FFFFFF",
    midRotate: 6,
    kind: "linkedin",
  },
  {
    id: "youtube",
    label: "YouTube — @ScienceofInnerPeace",
    shortLabel: "YouTube",
    href: "https://www.youtube.com/@ScienceofInnerPeace",
    bg: "#FFFFFF",
    border: "rgba(17,17,17,0.12)",
    color: "#111111",
    midRotate: -5,
    kind: "youtube",
  },
  {
    id: "instagram",
    label: "Instagram — @science.of.inner.peace",
    shortLabel: "Instagram",
    href: "https://www.instagram.com/science.of.inner.peace",
    bg: "#E5DBC7",
    border: "rgba(17,17,17,0.12)",
    color: "#111111",
    midRotate: 4.5,
    kind: "instagram",
  },
  {
    id: "isomax",
    label: "ISOMAX Nuclear Medicine — isotopeimaging.com",
    shortLabel: "ISOMAX",
    href: "https://isotopeimaging.com/",
    bg: "#FFFFFF",
    border: "rgba(17,17,17,0.12)",
    color: "#111111",
    midRotate: -4.5,
    kind: "image",
    imgSrc: "/assets/logos/isomax-icon.png",
    imgPad: "p-[15%]",
    imgClassName: "translate-x-[7%] translate-y-[2%] mix-blend-multiply",
  },
  {
    id: "masterbatches",
    label: "ISOMAX Masterbatches — isomaxmb.com",
    shortLabel: "Masterbatches",
    href: "https://isomaxmb.com/",
    bg: "#1C0522",
    border: "rgba(255,255,255,0.14)",
    color: "#FFFFFF",
    midRotate: 5.5,
    kind: "image",
    imgSrc: "/assets/logos/isomaxmb-icon.svg",
    imgPad: "p-[6%]",
  },
  {
    id: "sip",
    label: "SIP Foundation — sipfoundation.org",
    shortLabel: "SIP Foundation",
    href: "https://sipfoundation.org/",
    bg: "#F5F4F0",
    border: "rgba(17,17,17,0.12)",
    color: "#111111",
    midRotate: -5,
    kind: "image",
    imgSrc: "/assets/logos/sip-icon.png",
    imgPad: "p-[6%]",
  },
];

function PlatformIcon({ dest }: { dest: DockDestination }) {
  if (dest.kind === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[46%] w-[46%]"
        aria-hidden="true"
      >
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.06 8.22C14.23 8.22 13.28 9.22 12.82 9.95V8.5H9.45C9.5 9.48 9.45 19.5 9.45 19.5H12.82V13.36C12.82 13.02 12.85 12.69 12.95 12.45C13.22 11.78 13.84 11.09 14.88 11.09C16.24 11.09 17.07 12.12 17.07 13.63V19.5H20.44V13.02Z" />
      </svg>
    );
  }

  if (dest.kind === "youtube") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[48%] w-[48%]"
        aria-hidden="true"
      >
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.12V8.88L15.4 12 10 15.12Z" />
      </svg>
    );
  }

  if (dest.kind === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[46%] w-[46%]"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <img
      src={dest.imgSrc}
      alt=""
      loading="eager"
      decoding="sync"
      className={cn("h-full w-full object-contain", dest.imgPad, dest.imgClassName)}
    />
  );
}

export function EcosystemDockChapter() {
  const { isHindi, t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tileRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const settledRef = useRef(false);
  const [settled, setSettled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [touchActiveIdx, setTouchActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const dock = dockRef.current;
    const slots = slotRefs.current.filter(Boolean) as HTMLSpanElement[];
    const tiles = tileRefs.current.filter(Boolean) as HTMLAnchorElement[];
    if (
      !section ||
      !dock ||
      slots.length !== DESTINATIONS.length ||
      tiles.length !== DESTINATIONS.length
    ) {
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(tiles, { clearProps: "transform" });
      settledRef.current = true;
      setSettled(true);
      return;
    }

    let deltas: Array<{ dx: number; dy: number; scale: number }> = [];
    let isDocked = false;

    const measure = () => {
      // Save current live transforms so a resize/font refresh mid-flight stays seamless
      const saved = tiles.map((tile) => ({
        x: gsap.getProperty(tile, "x") as number,
        y: gsap.getProperty(tile, "y") as number,
        scale: gsap.getProperty(tile, "scale") as number,
        rotate: gsap.getProperty(tile, "rotate") as number,
      }));

      // Temporarily reset transforms so getBoundingClientRect returns pure layout coords
      tiles.forEach((tile) =>
        gsap.set(tile, { x: 0, y: 0, scale: 1, rotate: 0, transformOrigin: "center center" })
      );

      // Force synchronous layout flush on resize/rotation before measuring
      void dock.offsetWidth;

      deltas = tiles.map((tile, i) => {
        const slot = slots[i];
        const tRect = tile.getBoundingClientRect();
        const sRect = slot.getBoundingClientRect();
        const tCx = tRect.left + tRect.width / 2;
        const tCy = tRect.top + tRect.height / 2;
        const sCx = sRect.left + sRect.width / 2;
        const sCy = sRect.top + sRect.height / 2;
        const scale = Math.max(0.18, sRect.width / Math.max(1, tRect.width));
        return {
          dx: sCx - tCx,
          dy: sCy - tCy,
          scale,
        };
      });

      // Restore current visual positions
      tiles.forEach((tile, i) => {
        gsap.set(tile, {
          x: saved[i].x,
          y: saved[i].y,
          scale: saved[i].scale,
          rotate: saved[i].rotate,
          transformOrigin: "center center",
        });
      });
    };

    const snapToInline = () => {
      gsap.killTweensOf(tiles);
      isDocked = false;
      settledRef.current = false;
      setSettled(false);
      tiles.forEach((tile, i) => {
        const d = deltas[i];
        if (!d) return;
        gsap.set(tile, {
          x: d.dx,
          y: d.dy,
          scale: d.scale,
          rotate: 0,
          transformOrigin: "center center",
        });
      });
    };

    const snapToDock = () => {
      gsap.killTweensOf(tiles);
      isDocked = true;
      settledRef.current = true;
      setSettled(true);
      gsap.set(tiles, { x: 0, y: 0, scale: 1, rotate: 0, transformOrigin: "center center" });
    };

    const flyToDock = () => {
      if (isDocked) return;
      isDocked = true;
      gsap.killTweensOf(tiles);

      const isMobile = window.innerWidth < 640;
      const stagger = isMobile ? 0.038 : 0.055;
      const dur = isMobile ? 0.56 : 0.74;
      const rotScale = isMobile ? 0.55 : 1;

      tiles.forEach((tile, i) => {
        const delay = i * stagger;
        gsap.to(tile, {
          x: 0,
          y: 0,
          scale: 1,
          duration: dur,
          delay,
          ease: "osmo-ease",
        });
        gsap.to(tile, {
          keyframes: [
            { rotate: DESTINATIONS[i].midRotate * rotScale, duration: dur * 0.46, ease: "power2.out" },
            { rotate: 0, duration: dur * 0.54, ease: "power2.inOut" },
          ],
          delay,
        });
      });

      if (!settledRef.current) {
        settledRef.current = true;
        setSettled(true);
      }
    };

    const flyToInline = () => {
      if (!isDocked) return;
      isDocked = false;
      gsap.killTweensOf(tiles);

      // Same left-to-right stagger order when restoring back into the sentence (matches butter.video)
      const isMobile = window.innerWidth < 640;
      const stagger = isMobile ? 0.036 : 0.05;
      const dur = isMobile ? 0.54 : 0.7;
      const rotScale = isMobile ? 0.5 : 0.85;

      tiles.forEach((tile, i) => {
        const d = deltas[i];
        if (!d) return;
        const delay = i * stagger;
        gsap.to(tile, {
          x: d.dx,
          y: d.dy,
          scale: d.scale,
          duration: dur,
          delay,
          ease: "osmo-ease",
        });
        gsap.to(tile, {
          keyframes: [
            { rotate: -DESTINATIONS[i].midRotate * rotScale, duration: dur * 0.46, ease: "power2.out" },
            { rotate: 0, duration: dur * 0.54, ease: "power2.inOut" },
          ],
          delay,
        });
      });

      if (settledRef.current) {
        settledRef.current = false;
        setSettled(false);
      }
    };

    // Trigger against live viewport geometry so fonts/images/accordions above never shift the threshold
    const ENTER_RATIO = 0.86; // Forward: dock top crosses 86% of viewport height (dock clearly peeking in)
    const BACK_RATIO = 0.92;  // Reverse: dock top falls back below 92% (~6% hysteresis prevents flicker)

    const initialDockTop = dock.getBoundingClientRect().top;
    if (initialDockTop <= window.innerHeight * ENTER_RATIO) {
      snapToDock();
    } else {
      snapToInline();
    }

    let scrollRaf = 0;
    const evaluateScroll = () => {
      scrollRaf = 0;
      const top = dock.getBoundingClientRect().top;
      const vh = window.innerHeight;
      if (!isDocked && top <= vh * ENTER_RATIO) {
        flyToDock();
      } else if (isDocked && top > vh * BACK_RATIO) {
        flyToInline();
      }
    };

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(evaluateScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const handleLayoutChange = () => {
      // Kill any in-flight tweens on resize/rotation so icons never retain stale viewport coords
      gsap.killTweensOf(tiles);
      measure();
      const top = dock.getBoundingClientRect().top;
      if (top <= window.innerHeight * ENTER_RATIO) {
        snapToDock();
      } else {
        snapToInline();
      }
    };

    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(handleLayoutChange);
    };
    window.addEventListener("resize", onResize);

    // Watch section & dock size changes directly (catches DevTools resize, orientation change, font reflow)
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(handleLayoutChange);
      });
      ro.observe(section);
      ro.observe(dock);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        handleLayoutChange();
      });
    }

    return () => {
      cancelAnimationFrame(scrollRaf);
      cancelAnimationFrame(resizeRaf);
      ro?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      gsap.killTweensOf(tiles);
      gsap.set(tiles, { clearProps: "transform" });
    };
  }, [isHindi]);

  // On touch/mobile devices (no hover), gently auto-cycle the pop tooltip across settled icons
  useEffect(() => {
    if (!settled) {
      setTouchActiveIdx(null);
      setHoveredIdx(null);
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setTouchActiveIdx(null);
      return;
    }

    let startTimer: ReturnType<typeof setTimeout> | null = null;
    let cycleTimer: ReturnType<typeof setInterval> | null = null;
    let current = 0;

    const clearTimers = () => {
      if (startTimer) {
        clearTimeout(startTimer);
        startTimer = null;
      }
      if (cycleTimer) {
        clearInterval(cycleTimer);
        cycleTimer = null;
      }
    };

    const syncMode = () => {
      clearTimers();
      const isTouchOrMobile =
        window.matchMedia("(hover: none), (pointer: coarse)").matches ||
        window.innerWidth < 768;

      if (!isTouchOrMobile) {
        setTouchActiveIdx(null);
        return;
      }

      startTimer = setTimeout(() => {
        current = 0;
        setTouchActiveIdx(0);
        cycleTimer = setInterval(() => {
          current = (current + 1) % DESTINATIONS.length;
          setTouchActiveIdx(current);
        }, 1800);
      }, 650);
    };

    syncMode();
    window.addEventListener("resize", syncMode);

    return () => {
      clearTimers();
      window.removeEventListener("resize", syncMode);
      setTouchActiveIdx(null);
    };
  }, [settled]);

  const inlineSlot = (index: number) => (
    <span
      ref={(el) => {
        slotRefs.current[index] = el;
      }}
      aria-hidden="true"
      className="mx-[0.14em] inline-block h-[0.88em] w-[0.88em] align-[-0.12em]"
    />
  );

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      aria-label={t("Connect across platforms", "सभी मंचों से जुड़ें")}
      className="section-pad relative overflow-x-clip border-t border-[#DCDCDC] bg-[#F4F4F4] text-[#0A0A0A]"
    >
      <div className="container-md flex flex-col items-center gap-16 md:gap-24 lg:gap-28">
        {/* Butter.video-style centered statement with inline empty slots */}
        <h2 className="max-w-[1060px] text-center text-[clamp(1.65rem,4.1vw,3.75rem)] leading-[1.3] font-normal tracking-[-0.028em] text-[#0A0A0A]">
          {isHindi ? (
            <>
              जुड़िए {inlineSlot(0)} संवाद, {inlineSlot(1)} विचारों, {inlineSlot(2)} झलकियों के साथ — और जानिए {inlineSlot(3)} न्यूक्लियर मेडिसिन, {inlineSlot(4)} पॉलिमर निर्माण तथा {inlineSlot(5)} आंतरिक शांति की पहल।
            </>
          ) : (
            <>
              Follow the journey on {inlineSlot(0)} LinkedIn, {inlineSlot(1)} YouTube, and {inlineSlot(2)} Instagram — and explore {inlineSlot(3)} nuclear medicine, {inlineSlot(4)} polymer craft, and {inlineSlot(5)} inner peace.
            </>
          )}
        </h2>

        {/* Matte Dark Rounded Horizontal Dock — pop hover tooltips on desktop, auto-spotlight cycle on touch/mobile */}
        <div ref={dockRef} className="w-full max-w-[980px]">
          <div className="rounded-[20px] border border-[#1E1E22] bg-[#0D0D10] p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.2)] sm:rounded-[30px] sm:p-4">
            <div className="grid grid-cols-6 gap-1.5 sm:gap-3.5 md:gap-4">
              {DESTINATIONS.map((dest, idx) => {
                const isPopped =
                  settled &&
                  (hoveredIdx === idx || (hoveredIdx === null && touchActiveIdx === idx));

                return (
                  <div
                    key={dest.id}
                    onMouseEnter={() => settled && setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                    onFocus={() => settled && setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                    className={cn("group/dock relative", isPopped ? "z-50" : "z-10")}
                  >
                    {/* Separate pop wrapper keeps CSS pop spring completely independent of GSAP flight transform */}
                    <div
                      className={cn(
                        settled &&
                          "transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-[0.95] active:duration-100",
                        isPopped
                          ? "-translate-y-1.5 scale-[1.09] sm:-translate-y-2.5 sm:scale-[1.12]"
                          : "translate-y-0 scale-100"
                      )}
                    >
                      <a
                        ref={(el) => {
                          tileRefs.current[idx] = el;
                        }}
                        href={dest.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={dest.label}
                        className={cn(
                          "relative flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden rounded-[12px] border will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:rounded-[20px] md:rounded-[24px]",
                          settled && "transition-[box-shadow,border-color] duration-250",
                          isPopped && "shadow-[0_18px_38px_rgba(0,0,0,0.48)]"
                        )}
                        style={{
                          backgroundColor: dest.bg,
                          borderColor: isPopped ? "rgba(255,255,255,0.5)" : dest.border,
                          color: dest.color,
                          zIndex: 20 + idx,
                        }}
                      >
                        <PlatformIcon dest={dest} />
                      </a>
                    </div>

                    {/* Popping tooltip pill — triggered by hover/focus on desktop, auto-spotlight on touch/mobile */}
                    {settled && (
                      <span
                        role="tooltip"
                        className={cn(
                          "pointer-events-none absolute -top-12 z-50 rounded-full bg-[#0A0A0A] px-3 py-1.5 text-[12px] leading-none font-medium whitespace-nowrap text-[#FFFFFF] shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:-top-[62px] sm:text-[13px]",
                          idx === 0
                            ? "left-0 origin-bottom-left sm:left-1/2 sm:origin-bottom sm:-translate-x-1/2"
                            : idx === DESTINATIONS.length - 1
                              ? "right-0 origin-bottom-right sm:right-auto sm:left-1/2 sm:origin-bottom sm:-translate-x-1/2"
                              : "left-1/2 origin-bottom -translate-x-1/2",
                          isPopped
                            ? "translate-y-0 scale-100 opacity-100"
                            : "translate-y-2 scale-[0.72] opacity-0"
                        )}
                      >
                        {dest.shortLabel}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EcosystemDockChapter;
