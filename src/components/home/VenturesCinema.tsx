"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { gsap, registerGsapPlugins } from "@/lib/motion";
import { useLocale } from "@/context/LocaleContext";
import { useLenisInstance } from "@/components/motion/SmoothScrollProvider";
import { CharAnimateText } from "@/components/ui/CharAnimateButton";

interface VentureCardSpec {
  id: string;
  pillEn: string;
  pillHi: string;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  ctaEn: string;
  ctaHi: string;
  href: string;
  image: string;
  imageAltEn: string;
  imageAltHi: string;
  bg: string;
  text: string;
  muted: string;
  pillBg: string;
  pillText: string;
  ctaBg: string;
  ctaText: string;
  zIndex: number;
  imageVariant: "full-blend" | "tilted-inset" | "bottom-bleed";
}

const VENTURE_CARDS: VentureCardSpec[] = [
  {
    id: "isomax",
    pillEn: "Nuclear Medicine",
    pillHi: "न्यूक्लियर मेडिसिन",
    titleEn: "ISOMAX",
    titleHi: "ISOMAX",
    summaryEn:
      "Precision molecular imaging, calibration sources, wireless gamma probes, NEMA audits, and radiation compliance across 150+ hospital networks.",
    summaryHi:
      "150+ अस्पताल नेटवर्क में सटीक मॉलिक्यूलर इमेजिंग, कैलिब्रेशन स्रोत, वायरलेस गामा प्रोब और रेडिएशन अनुपालन।",
    ctaEn: "More about ISOMAX",
    ctaHi: "ISOMAX के बारे में",
    href: "https://isotopeimaging.com/",
    image: "/assets/custom/venture-isomax.jpg",
    imageAltEn: "Precision molecular imaging gantry ring in deep clinical teal studio lighting",
    imageAltHi: "मॉलिक्यूलर इमेजिंग गैंट्री का स्टूडियो दृश्य",
    bg: "#0F3D4C",
    text: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.82)",
    pillBg: "rgba(255, 255, 255, 0.16)",
    pillText: "#FFFFFF",
    ctaBg: "#FFFFFF",
    ctaText: "#0A0A0A",
    zIndex: 10,
    imageVariant: "full-blend",
  },
  {
    id: "masterbatches",
    pillEn: "Polymer Materials",
    pillHi: "पॉलिमर सामग्री",
    titleEn: "Masterbatches",
    titleHi: "मास्टरबैचेज़",
    summaryEn:
      "24,000 MTPA twin-screw extrusion capacity in Bhiwadi with RSPTI, engineered for medical non-wovens, UV films, and compostable bio-polymers.",
    summaryHi:
      "RSPTI के साथ भिवाड़ी में 24,000 MTPA क्षमता—मेडिकल नॉन-वोवन, UV फ़िल्म और कम्पोस्टेबल बायो-पॉलिमर के लिए।",
    ctaEn: "More about Masterbatches",
    ctaHi: "मास्टरबैचेज़ के बारे में",
    href: "https://isomaxmb.com/",
    image: "/assets/custom/venture-masterbatches.jpg",
    imageAltEn: "Matte and satin polymer granules beside translucent spunbond non-woven fabric on warm beige stone",
    imageAltHi: "पॉलिमर दाने और नॉन-वोवन फ़ैब्रिक",
    bg: "#E5DBC7",
    text: "#111111",
    muted: "rgba(17, 17, 17, 0.78)",
    pillBg: "#111111",
    pillText: "#FFFFFF",
    ctaBg: "#FFFFFF",
    ctaText: "#111111",
    zIndex: 20,
    imageVariant: "tilted-inset",
  },
  {
    id: "sip-foundation",
    pillEn: "Inner Peace & Seva",
    pillHi: "आंतरिक शांति एवं सेवा",
    titleEn: "SIP Foundation",
    titleHi: "SIP फ़ाउंडेशन",
    summaryEn:
      "A New Delhi foundation uniting timeless Santmat wisdom and rational inquiry with free meal Seva, medical camps, and youth character mentorship.",
    summaryHi:
      "संतमत ज्ञान और तार्किक चिंतन को भोजन सेवा, चिकित्सा शिविरों और युवा चरित्र निर्माण से जोड़ने वाला मंच।",
    ctaEn: "More about SIP",
    ctaHi: "SIP के बारे में",
    href: "https://sipfoundation.org/",
    image: "/assets/custom/venture-sip.jpg",
    imageAltEn: "Minimalist travertine and concrete courtyard bathed in quiet morning light above a reflecting pool",
    imageAltHi: "सुबह के शांत प्रकाश में स्थापत्य प्रांगण",
    bg: "#121215",
    text: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.76)",
    pillBg: "rgba(255, 255, 255, 0.12)",
    pillText: "#E5E5E5",
    ctaBg: "#FFFFFF",
    ctaText: "#111111",
    zIndex: 30,
    imageVariant: "bottom-bleed",
  },
];

function MagneticCardCta({
  href,
  label,
  bg,
  color,
}: {
  href: string;
  label: string;
  bg: string;
  color: string;
}) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const btn = btnRef.current;
    const inner = innerRef.current;
    if (!btn || !inner) return;
    const rect = btn.getBoundingClientRect();
    const rx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
    const ry = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
    gsap.to(btn, { x: rx * 18, y: ry * 14, duration: 0.35, ease: "power3.out" });
    gsap.to(inner, { x: rx * 9, y: ry * 7, duration: 0.35, ease: "power3.out" });
  };

  const handleLeave = () => {
    const btn = btnRef.current;
    const inner = innerRef.current;
    if (!btn || !inner) return;
    gsap.to(btn, { x: 0, y: 0, duration: 0.65, ease: "osmo-ease" });
    gsap.to(inner, { x: 0, y: 0, duration: 0.65, ease: "osmo-ease" });
  };

  return (
    <a
      ref={btnRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-button-animate-chars=""
      className="pointer-events-auto inline-flex h-[44px] cursor-pointer items-center justify-center rounded-full px-6 text-[13.5px] font-medium whitespace-nowrap shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-opacity duration-300 hover:opacity-95 lg:h-[48px] lg:px-7 lg:text-[14px]"
      style={{ backgroundColor: bg, color }}
    >
      <span ref={innerRef} className="inline-flex items-center">
        <CharAnimateText text={label} />
      </span>
    </a>
  );
}

export function VenturesCinema() {
  const { t } = useLocale();
  const { getLenis } = useLenisInstance();

  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const jiggleRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    registerGsapPlugins();
    const section = sectionRef.current;
    const stack = stackRef.current;
    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    const jigglers = jiggleRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!section || !stack || cards.length !== 3) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(cards, { clearProps: "transform" });
      gsap.set(jigglers, { clearProps: "transform" });
      return;
    }

    // ------------------------------------------------------------------
    // 1. Scroll-velocity squash/stretch + micro-rotation "jiggle"
    //    Runs on desktop, tablet, and mobile cleanly with zero layout break
    // ------------------------------------------------------------------
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let targetSquash = 0;
    let currentSquash = 0;
    let targetKick = 0;
    let currentKick = 0;
    let isSectionNear = false;

    const observer = new IntersectionObserver(
      (entries) => {
        isSectionNear = Boolean(entries[0]?.isIntersecting);
      },
      { rootMargin: "200px 0px 200px 0px" }
    );
    observer.observe(section);

    const onScroll = () => {
      if (!isSectionNear) return;
      const now = performance.now();
      const y = window.scrollY;
      const dt = Math.max(16, now - lastTime);
      const lenis = getLenis();
      const vel = lenis ? lenis.velocity : (y - lastScrollY) / (dt / 16);

      // Subtle tactile rubber-band squash/stretch (clamped safely)
      const clamped = Math.max(-28, Math.min(28, vel));
      targetSquash = Math.min(0.028, Math.abs(clamped) * 0.0011);
      targetKick = clamped * 0.065;

      lastScrollY = y;
      lastTime = now;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      const moving =
        Math.abs(targetSquash) > 0.0002 ||
        Math.abs(currentSquash) > 0.0002 ||
        Math.abs(targetKick) > 0.002 ||
        Math.abs(currentKick) > 0.002;
      if (!moving) return;

      targetSquash *= 0.84;
      targetKick *= 0.84;
      currentSquash += (targetSquash - currentSquash) * 0.18;
      currentKick += (targetKick - currentKick) * 0.18;

      const scaleX = 1 - currentSquash;
      const scaleY = 1 + currentSquash * 1.15;

      jigglers.forEach((el, idx) => {
        const dir = idx === 1 ? -1 : 1;
        gsap.set(el, {
          scaleX,
          scaleY,
          rotate: currentKick * dir,
          y: 0,
          transformOrigin: "center center",
        });
      });
    };

    gsap.ticker.add(tick);

    // ------------------------------------------------------------------
    // 2. Responsive ScrollTrigger Fanned Deck (exact digitalmakers.nl)
    // ------------------------------------------------------------------
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const fanDistance = () => Math.min(390, Math.max(240, window.innerWidth * 0.255));

      const targets = [
        { x: () => -fanDistance(), y: 26, rotate: -5 },
        { x: () => 0, y: 0, rotate: 2 },
        { x: () => fanDistance(), y: 42, rotate: 5.5 },
      ];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stack,
          start: "top 72%",
          end: "bottom 92%",
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, idx) => {
        gsap.set(card, { x: 0, y: 0, rotate: 0 });
        tl.to(
          card,
          {
            x: targets[idx].x,
            y: targets[idx].y,
            rotate: targets[idx].rotate,
            ease: "power2.out",
            duration: 1,
          },
          idx * 0.22
        );
      });

      return () => {
        tl.kill();
        gsap.set(cards, { clearProps: "x,y,rotate" });
      };
    });

    mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
      const targets = [
        { x: -24, y: 0, rotate: -3.5 },
        { x: 18, y: 14, rotate: 3.5 },
        { x: -10, y: 28, rotate: -2 },
      ];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stack,
          start: "top 75%",
          end: "bottom 94%",
          scrub: 0.7,
        },
      });

      cards.forEach((card, idx) => {
        gsap.set(card, { x: 0, y: 0, rotate: 0 });
        tl.to(
          card,
          {
            x: targets[idx].x,
            y: targets[idx].y,
            rotate: targets[idx].rotate,
            ease: "power2.out",
            duration: 1,
          },
          idx * 0.22
        );
      });

      return () => {
        tl.kill();
        gsap.set(cards, { clearProps: "x,y,rotate" });
      };
    });

    mm.add("(max-width: 767px)", () => {
      const tilts = [-1, 1.2, -0.8];
      const triggers: gsap.core.Tween[] = [];

      cards.forEach((card, idx) => {
        gsap.set(card, { x: 0, y: 0, rotate: 0 });
        const tw = gsap.to(card, {
          rotate: tilts[idx],
          ease: "power1.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "top 22%",
            scrub: 0.6,
          },
        });
        triggers.push(tw);
      });

      return () => {
        triggers.forEach((tw) => {
          tw.scrollTrigger?.kill();
          tw.kill();
        });
        gsap.set(cards, { clearProps: "x,y,rotate" });
      };
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(tick);
      mm.revert();
    };
  }, [getLenis]);

  return (
    <section
      id="ventures"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#000000] pt-[104px] pb-[140px] text-[#FFFFFF] md:pt-[136px] md:pb-[200px]"
    >
      <div className="container-sm mb-20 flex flex-col items-center gap-6 text-center md:mb-28">
        <h2 className="text-[clamp(2.5rem,7.2vw,104px)] leading-[1.0] font-normal tracking-[-0.035em] text-[#FFFFFF]">
          {t("Three pillars, one standard", "तीन स्तंभ, एक ही मानक")}
        </h2>
        <p className="max-w-[608px] text-[16px] leading-[1.66] text-[#9E9EA6] sm:text-[17px]">
          {t(
            "ISOMAX Nuclear Medicine, ISOMAX Masterbatches, and SIP Foundation. Distinct disciplines connected by engineering rigor, verifiable compliance, and genuine human care.",
            "ISOMAX न्यूक्लियर मेडिसिन, ISOMAX मास्टरबैचेज़ और SIP फ़ाउंडेशन—इंजीनियरिंग अनुशासन, प्रमाणिक अनुपालन और मानव सेवा से जुड़े तीन स्तंभ।"
          )}
        </p>
      </div>

      <div className="mx-auto w-full max-w-[1368px] px-5 sm:px-8">
        <div
          ref={stackRef}
          className="relative flex flex-col items-center gap-10 md:gap-16 lg:gap-20"
        >
          {VENTURE_CARDS.map((card, idx) => (
            <div
              key={card.id}
              className="pointer-events-none sticky top-[64px] flex w-full justify-center md:top-[76px] lg:top-[84px]"
              style={{
                zIndex: card.zIndex,
                marginBottom: idx < 2 ? "clamp(20px, 8vh, 110px)" : "0px",
              }}
            >
              <div
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="pointer-events-auto w-full max-w-[360px] will-change-transform sm:max-w-[390px] lg:max-w-[410px]"
              >
                <div
                  ref={(el) => {
                    jiggleRefs.current[idx] = el;
                  }}
                  className="will-change-transform"
                >
                  <article
                    className="relative flex min-h-[385px] w-full flex-col justify-between overflow-hidden rounded-[22px] shadow-[0_32px_90px_rgba(0,0,0,0.48)] sm:min-h-[420px] lg:min-h-[560px] xl:min-h-[590px]"
                    style={{
                      backgroundColor: card.bg,
                      color: card.text,
                    }}
                  >
                    {card.imageVariant === "full-blend" && (
                      <>
                        <img
                          src={card.image}
                          alt={t(card.imageAltEn, card.imageAltHi)}
                          loading="eager"
                          decoding="sync"
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(15,61,76,0.92) 0%, rgba(15,61,76,0.72) 48%, rgba(15,61,76,0.18) 100%)",
                          }}
                        />
                      </>
                    )}

                    <div className="relative z-10 flex flex-col items-center gap-2.5 px-6 pt-7 text-center sm:gap-3 sm:px-8 sm:pt-8 lg:gap-4 lg:px-9 lg:pt-11">
                      <span
                        className="inline-flex rounded-full px-3.5 py-1 text-[12px] font-medium lg:px-4 lg:py-1.5 lg:text-[13px]"
                        style={{
                          backgroundColor: card.pillBg,
                          color: card.pillText,
                        }}
                      >
                        {t(card.pillEn, card.pillHi)}
                      </span>

                      <h3
                        className="text-[clamp(1.75rem,3.4vw,3.15rem)] leading-[1.06] font-normal tracking-[-0.03em]"
                        style={{ color: card.text }}
                      >
                        {t(card.titleEn, card.titleHi)}
                      </h3>

                      <p
                        className="max-w-[330px] text-[13.5px] leading-[1.52] sm:text-[14px] lg:max-w-[350px] lg:text-[15.5px] lg:leading-[1.58]"
                        style={{ color: card.muted }}
                      >
                        {t(card.summaryEn, card.summaryHi)}
                      </p>
                    </div>

                    <div className="relative z-10 mt-4 flex flex-col lg:mt-6">
                      {card.imageVariant === "tilted-inset" && (
                        <div className="relative px-4 sm:px-6 lg:px-7">
                          <div className="overflow-hidden rounded-[14px] border border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.16)]">
                            <img
                              src={card.image}
                              alt={t(card.imageAltEn, card.imageAltHi)}
                              loading="eager"
                              decoding="sync"
                              className="block h-[155px] w-full object-cover object-center sm:h-[175px] lg:h-[225px]"
                            />
                          </div>
                        </div>
                      )}

                      {card.imageVariant === "bottom-bleed" && (
                        <div className="relative px-0">
                          <div className="overflow-hidden">
                            <img
                              src={card.image}
                              alt={t(card.imageAltEn, card.imageAltHi)}
                              loading="eager"
                              decoding="sync"
                              className="block h-[150px] w-full object-cover object-center opacity-95 sm:h-[170px] lg:h-[225px]"
                            />
                          </div>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-14 lg:h-20"
                            style={{
                              background:
                                "linear-gradient(180deg, #121215 0%, rgba(18,18,21,0) 100%)",
                            }}
                          />
                        </div>
                      )}

                      {card.imageVariant === "full-blend" && (
                        <div className="h-[110px] sm:h-[130px] lg:h-[195px]" aria-hidden="true" />
                      )}

                      {/* Dedicated bottom CTA row — never hides the image subject! */}
                      <div
                        className={
                          idx === 0
                            ? "pointer-events-none flex justify-center pt-4 pb-5 lg:justify-start lg:pt-5 lg:pb-7 lg:pl-7"
                            : idx === 2
                              ? "pointer-events-none flex justify-center pt-4 pb-5 lg:justify-end lg:pt-5 lg:pr-7 lg:pb-7"
                              : "pointer-events-none flex justify-center pt-4 pb-5 lg:pt-5 lg:pb-7"
                        }
                      >
                        <MagneticCardCta
                          href={card.href}
                          label={t(card.ctaEn, card.ctaHi)}
                          bg={card.ctaBg}
                          color={card.ctaText}
                        />
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default VenturesCinema;
