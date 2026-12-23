"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap, registerGsapPlugins } from "@/lib/motion";
import { useLocale } from "@/context/LocaleContext";

interface MilestoneBanner {
  id: string;
  dateEn: string;
  dateHi: string;
  titleEn: string;
  titleHi: string;
  dotColor: string;
  image: string;
  imageAltEn: string;
  imageAltHi: string;
}

const MILESTONE_BANNERS: MilestoneBanner[] = [
  {
    id: "berlin-2026",
    dateEn: "December 2026",
    dateHi: "दिसंबर 2026",
    titleEn: "Berlin partnerships with Crystal Photonics",
    titleHi: "बर्लिन में Crystal Photonics के साथ साझेदारी",
    dotColor: "#0D9488",
    image: "/assets/custom/log-berlin.jpg",
    imageAltEn: "Precision brushed titanium wireless surgical gamma probe and calibration capsule in a dark engineering lab case",
    imageAltHi: "वायरलेस सर्जिकल गामा प्रोब और कैलिब्रेशन कैप्सूल",
  },
  {
    id: "hcg-2026",
    dateEn: "November 2026",
    dateHi: "नवंबर 2026",
    titleEn: "Clinical collaboration at HCG Bangalore",
    titleHi: "HCG हॉस्पिटल्स बेंगलुरु में क्लिनिकल सहयोग",
    dotColor: "#5FB875",
    image: "/assets/custom/log-hcg.jpg",
    imageAltEn: "Nuclear medicine control room looking through shielded glass into a PET/CT scanner gantry",
    imageAltHi: "PET/CT स्कैनर रूम और कंट्रोल कंसोल",
  },
  {
    id: "healthx-2026",
    dateEn: "November 2026",
    dateHi: "नवंबर 2026",
    titleEn: "Representing ISOMAX at CNBC-TV18 #HealthX",
    titleHi: "CNBC-TV18 #HealthX फ़ोरम में प्रतिनिधित्व",
    dotColor: "#F94A3A",
    image: "/assets/custom/log-healthx.jpg",
    imageAltEn: "Dark executive leadership auditorium stage with matte-black acoustic slats and warm overhead spotlights",
    imageAltHi: "नई दिल्ली कार्यकारी सभागार मंच",
  },
  {
    id: "eanm-2026",
    dateEn: "October 2026",
    dateHi: "अक्टूबर 2026",
    titleEn: "Joining EANM 2026 congress in Vienna",
    titleHi: "वियना में EANM 2026 कांग्रेस में भागीदारी",
    dotColor: "#F94A3A",
    image: "/assets/custom/log-eanm.jpg",
    imageAltEn: "European medical congress exhibition hall under vaulted glass roof with modular pavilions",
    imageAltHi: "वियना मेडिकल कांग्रेस प्रदर्शनी हॉल",
  },
  {
    id: "vision-2050",
    dateEn: "September 2026",
    dateHi: "सितंबर 2026",
    titleEn: "SIP Foundation launches Vision 2050",
    titleHi: "SIP फ़ाउंडेशन द्वारा विज़न 2050 की घोषणा",
    dotColor: "#5FB875",
    image: "/assets/custom/log-vision2050.jpg",
    imageAltEn: "Warm brass diya lamp with steady flame beside handcrafted terracotta Seva meal bowls and folded linen",
    imageAltHi: "पीतल का दीपक और सेवा भोजन के मिट्टी के पात्र",
  },
];

export function MediaLogChapter() {
  const { t } = useLocale();
  const scrollWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [wrapHeight, setWrapHeight] = useState<string>("240vh");

  useEffect(() => {
    registerGsapPlugins();
    const outer = scrollWrapRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setWrapHeight("auto");
      gsap.set(track, { clearProps: "x" });
      return;
    }

    const computeMetrics = () => {
      const endPad = window.innerWidth < 768 ? 40 : 120;
      const dist = Math.max(0, track.scrollWidth - window.innerWidth + endPad);
      const totalHeight = Math.round(window.innerHeight + dist * 0.95);
      return { dist, totalHeight };
    };

    const applyHeight = () => {
      const { totalHeight } = computeMetrics();
      setWrapHeight(`${Math.max(window.innerHeight + 500, totalHeight)}px`);
    };

    applyHeight();

    // Native CSS sticky + GSAP ScrollTrigger scrub (NO pin:true DOM mutation, 100% bulletproof!)
    const tween = gsap.to(track, {
      x: () => -computeMetrics().dist,
      ease: "none",
      scrollTrigger: {
        trigger: outer,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.75,
        invalidateOnRefresh: true,
      },
    });

    const onResize = () => {
      applyHeight();
      requestAnimationFrame(() => tween.scrollTrigger?.refresh());
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(track, { clearProps: "x" });
    };
  }, []);

  return (
    <section
      id="updates"
      aria-label={t("Update log", "अपडेट लॉग")}
      className="relative overflow-x-clip border-t border-[#1C1C20] bg-[#000000] text-[#F4F4F4]"
    >
      {/* Tall Scroll Container driving the native CSS sticky stage */}
      <div
        ref={scrollWrapRef}
        className="relative w-full"
        style={{ height: wrapHeight }}
      >
        <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-x-clip py-16">
          {/* Centered Header (zero micro labels, zero arrows/dots) */}
          <div className="container-lg mb-10 flex flex-col items-center gap-3 text-center md:mb-14">
            <h2 className="dm-display-xl text-center text-[#FFFFFF]">
              {t("Update log", "अपडेट लॉग")}
            </h2>
            <p className="text-[clamp(1.2rem,2.1vw,1.8rem)] leading-[1.25] font-normal tracking-[-0.02em] text-[#F4F4F4]">
              {t("Latest added ", "ताज़ा अपडेट ")}{" "}
              <span className="text-[#0D9488]">
                {t("December 2026", "दिसंबर 2026")}
              </span>
            </p>
            <p className="max-w-[540px] text-[15.5px] leading-[1.6] text-[#9E9EA6]">
              {t(
                "Scroll down to glide through European partnerships, clinical collaborations, and foundation milestones.",
                "यूरोपीय साझेदारियों, क्लिनिकल सहयोग और फ़ाउंडेशन की प्रमुख पहलों को देखने के लिए स्क्रॉल करें।"
              )}
            </p>
          </div>

          {/* Full-Bleed Horizontal Banners Track (mouse-wheel scrubbed) */}
          <div className="w-full overflow-x-clip">
            <div
              ref={trackRef}
              className="flex w-max items-stretch gap-5 px-5 will-change-transform sm:gap-7 md:gap-8 md:px-10"
            >
              {MILESTONE_BANNERS.map((item) => (
                <Link
                  key={item.id}
                  href="/journal"
                  className="group relative block aspect-[3/2] w-[calc(100vw-40px)] max-w-[540px] shrink-0 overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#111113] transition-transform duration-700 ease-[var(--ease-lift)] hover:-translate-y-1.5 sm:w-[480px] lg:w-[540px]"
                >
                  <img
                    src={item.image}
                    alt={t(item.imageAltEn, item.imageAltHi)}
                    loading="eager"
                    decoding="sync"
                    className="block h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-lift)] group-hover:scale-[1.05]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.02) 32%, rgba(0,0,0,0.68) 72%, rgba(0,0,0,0.88) 100%)",
                    }}
                  />

                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 sm:p-8">
                    <div className="inline-flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-[7px] w-[7px] shrink-0 rounded-full"
                        style={{ backgroundColor: item.dotColor }}
                      />
                      <span className="text-[14px] font-light text-[#E4E4E7] tabular-nums">
                        {t(item.dateEn, item.dateHi)}
                      </span>
                    </div>
                    <h3 className="max-w-[440px] text-[20px] leading-[1.22] font-medium tracking-[-0.02em] text-[#FFFFFF] sm:text-[24px]">
                      {t(item.titleEn, item.titleHi)}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MediaLogChapter;
