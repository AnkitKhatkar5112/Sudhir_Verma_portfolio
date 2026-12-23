"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap, registerGsapPlugins } from "@/lib/motion";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import { useLenisInstance } from "@/components/motion/SmoothScrollProvider";
import { CharAnimateButton } from "@/components/ui/CharAnimateButton";

const HERO_METRICS = [
  { value: "16+", labelEn: "Years in medical imaging", labelHi: "मेडिकल इमेजिंग अनुभव" },
  { value: "150+", labelEn: "Hospital networks", labelHi: "अस्पताल नेटवर्क" },
  { value: "99.4%", labelEn: "Scanner uptime", labelHi: "स्कैनर अपटाइम" },
  { value: "24,000", labelEn: "MTPA polymer capacity", labelHi: "MTPA पॉलिमर क्षमता" },
] as const;

export function HeroChapter() {
  const { t, isHindi } = useLocale();
  const { openContactModal } = useOverlay();
  const { getLenis } = useLenisInstance();

  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const scrollBoostRef = useRef(0);
  const directionRef = useRef(-1);

  useEffect(() => {
    registerGsapPlugins();
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(track, { xPercent: 0 });
      return;
    }

    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    const onScroll = () => {
      const lenis = getLenis();
      const now = performance.now();
      const currentY = window.scrollY;
      const dt = Math.max(16, now - lastTime);
      const rawVelocity = lenis ? lenis.velocity : (currentY - lastScrollY) / (dt / 16);

      if (Math.abs(rawVelocity) > 0.25) {
        directionRef.current = rawVelocity > 0 ? -1 : 1;
        scrollBoostRef.current = Math.min(Math.abs(rawVelocity) * 0.45, 9);
      }

      lastScrollY = currentY;
      lastTime = now;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      scrollBoostRef.current *= 0.9;
      const baseSpeed = 0.018;
      const delta = (baseSpeed + scrollBoostRef.current * 0.012) * directionRef.current;
      progressRef.current += delta;

      if (progressRef.current <= -50) progressRef.current += 50;
      if (progressRef.current > 0) progressRef.current -= 50;

      gsap.set(track, { xPercent: progressRef.current });
    };

    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(tick);
    };
  }, [getLenis]);

  const marqueeText = isHindi
    ? "सुधीर वर्मा — न्यूक्लियर मेडिसिन · पॉलिमर · आंतरिक शांति — "
    : "Sudhir Verma — Clinical Precision · Materials · Inner Peace — ";

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[#000000] pt-[128px] pb-12 text-[#F4F4F4] md:pt-[138px] md:pb-14"
    >
      {/* Scroll-Reactive Oversized Hero Marquee (122.88px desktop scale, -4px tracking) */}
      <div
        className="my-6 w-full overflow-hidden border-y border-[#1C1C20] py-5 md:my-8 md:py-6"
        aria-label="Sudhir Verma executive headline marquee"
      >
        <div ref={trackRef} className="flex w-max items-center will-change-transform">
          <h1 className="dm-hero-marquee shrink-0 pr-8 whitespace-nowrap text-[#FFFFFF]">
            {marqueeText}
          </h1>
          <span
            aria-hidden="true"
            className="dm-hero-marquee shrink-0 pr-8 whitespace-nowrap text-[#FFFFFF]"
          >
            {marqueeText}
          </span>
        </div>
      </div>

      {/* Asymmetric Editorial Split: Copy Left + Monochrome Portrait Frame Right */}
      <div className="container-lg">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-7">
            <p className="max-w-[660px] text-[clamp(1.25rem,2.1vw,1.75rem)] leading-[1.35] font-normal tracking-[-0.02em] text-[#F4F4F4]">
              {t(
                "Founder & CEO of ISOMAX Group and Founder of SIP Foundation. Working where diagnostic reliability, industrial polymer engineering, and quiet humanitarian work intersect.",
                "ISOMAX ग्रुप के संस्थापक एवं सीईओ तथा SIP फ़ाउंडेशन के संस्थापक—क्लिनिकल सटीकता, औद्योगिक अनुशासन और संवेदनशील मानव सेवा के संगम पर कार्यरत।"
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <CharAnimateButton
                variant="white"
                size="lg"
                href="#ventures"
                icon={<ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
              >
                {t("Explore Ventures", "उपक्रम देखें")}
              </CharAnimateButton>

              <CharAnimateButton
                variant="outline-dark"
                size="lg"
                onClick={() => openContactModal("hospital")}
                icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
              >
                {t("Start a Dialogue", "संवाद प्रारंभ करें")}
              </CharAnimateButton>
            </div>

            {/* Clean 4-Metric Row (no micro labels) */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#333333] pt-8 sm:grid-cols-4">
              {HERO_METRICS.map((item) => (
                <div key={item.value} className="flex flex-col gap-1">
                  <span className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none font-normal tracking-[-0.03em] text-[#FFFFFF] tabular-nums">
                    {item.value}
                  </span>
                  <span className="text-[13px] leading-snug text-[#9E9EA6]">
                    {t(item.labelEn, item.labelHi)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Clean Monochrome Editorial Portrait Frame */}
          <div className="mx-auto w-full max-w-[380px] lg:col-span-5 lg:ml-auto lg:max-w-[400px]">
            <figure className="overflow-hidden rounded-[20px] border border-[#333333] bg-[#0F0F12]">
              <img
                src="/assets/custom/portrait-frame.svg"
                alt={t(
                  "Reserved monochrome editorial portrait frame for Sudhir Verma",
                  "सुधीर वर्मा के वास्तविक पोर्ट्रेट हेतु आरक्षित फ़्रेम"
                )}
                className="block aspect-[4/5] w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroChapter;
