"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { gsap, registerGsapPlugins } from "@/lib/motion";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

interface RoleItem {
  id: string;
  yearMark: string;
  period: string;
  roleEn: string;
  roleHi: string;
  org: string;
  location: string;
  active?: boolean;
  dotColor: string;
  summaryEn: string;
  summaryHi: string;
  highlightsEn: string[];
  highlightsHi: string[];
}

const CAREER_ROLES: RoleItem[] = [
  {
    id: "sip",
    yearMark: "2024",
    period: "2024 – Present",
    roleEn: "Founder",
    roleHi: "संस्थापक",
    org: "SIP Foundation (Science of Inner Peace)",
    location: "New Delhi",
    active: true,
    dotColor: "#5FB875",
    summaryEn:
      "Created a contemplative and humanitarian platform pairing Santmat inquiry with free meal Seva, community medical camps, and youth character education.",
    summaryHi:
      "संतमत चिंतन को निःशुल्क भोजन सेवा, सामुदायिक चिकित्सा शिविरों और युवा चरित्र निर्माण से जोड़ने वाला मानवीय मंच।",
    highlightsEn: [
      "Five guiding principles: Service, Peace, Happiness, Spirituality, Oneness",
      "Bilingual inner-science series (@ScienceofInnerPeace)",
    ],
    highlightsHi: [
      "पाँच मूल सिद्धांत: सेवा, शांति, आनंद, अध्यात्म, एकात्मता",
      "द्विभाषी आंतरिक विज्ञान श्रृंखला (@ScienceofInnerPeace)",
    ],
  },
  {
    id: "isomax",
    yearMark: "2018",
    period: "Aug 2018 – Present",
    roleEn: "Founder & CEO",
    roleHi: "संस्थापक एवं सीईओ",
    org: "ISOMAX Group",
    location: "Faridabad · Bhiwadi · Istanbul",
    active: true,
    dotColor: "#0D9488",
    summaryEn:
      "Scaled an AERB-authorized, ISO 13485:2016-, CE-, and CDSCO-compliant nuclear medicine group across 150+ hospital networks alongside a 24,000 MTPA polymer masterbatch venture with RSPTI.",
    summaryHi:
      "150+ अस्पताल नेटवर्क में AERB/ISO/CE/CDSCO-अनुपालक न्यूक्लियर मेडिसिन इकोसिस्टम और RSPTI के साथ 24,000 MTPA पॉलिमर मास्टरबैच उद्यम का निर्माण।",
    highlightsEn: [
      "Isotope Imaging Pvt. Ltd. incorporated July 2021 · 99.4% system uptime",
      "PICORAD & Crystal Photonics European partnerships",
    ],
    highlightsHi: [
      "Isotope Imaging Pvt. Ltd. निगमन जुलाई 2021 · 99.4% अपटाइम",
      "PICORAD और Crystal Photonics यूरोपीय साझेदारी",
    ],
  },
  {
    id: "nms",
    yearMark: "2018",
    period: "Aug 2018 – Present",
    roleEn: "Co-Founder & Co-Owner",
    roleHi: "सह-संस्थापक एवं सह-स्वामी",
    org: "NMS India Pvt. Ltd.",
    location: "Delhi–NCR",
    active: true,
    dotColor: "#0F3D4C",
    summaryEn:
      "Co-founded and co-owns NMS India Pvt. Ltd., operating in the nuclear medicine infrastructure sector alongside Isotope Imaging Group.",
    summaryHi:
      "आइसोटोप इमेजिंग ग्रुप के समानांतर न्यूक्लियर मेडिसिन क्षेत्र में NMS India Pvt. Ltd. के सह-संस्थापक एवं सह-स्वामी।",
    highlightsEn: [
      "Strategic healthcare infrastructure leadership across Delhi–NCR",
    ],
    highlightsHi: [
      "दिल्ली–एनसीआर में रणनीतिक स्वास्थ्य अवसंरचना नेतृत्व",
    ],
  },
  {
    id: "ge",
    yearMark: "2011",
    period: "Nov 2011 – Aug 2018",
    roleEn: "Project & Service — MICT",
    roleHi: "प्रोजेक्ट एवं सर्विस — MICT",
    org: "GE HealthCare",
    location: "India",
    dotColor: "#111111",
    summaryEn:
      "Nearly seven years leading project execution and technical service across Molecular Imaging and CT (MICT).",
    summaryHi:
      "लगभग सात वर्षों तक मॉलिक्यूलर इमेजिंग व CT परियोजनाओं का संचालन और तकनीकी सेवा।",
    highlightsEn: [
      "GE technical certification (2013) & AERB RSO license (Jul 2013)",
      "Three GE Crotonville executive leadership programs (2015–2017)",
    ],
    highlightsHi: [
      "GE तकनीकी प्रमाणन (2013) व AERB RSO लाइसेंस (जुलाई 2013)",
      "तीन GE Crotonville कार्यकारी नेतृत्व कार्यक्रम (2015–2017)",
    ],
  },
  {
    id: "toshiba",
    yearMark: "2010",
    period: "Jun 2010 – Nov 2011",
    roleEn: "Service Application Specialist",
    roleHi: "सर्विस एप्लिकेशन स्पेशलिस्ट",
    org: "Toshiba America Medical Systems",
    location: "India",
    dotColor: "#52525B",
    summaryEn:
      "Built field engineering discipline delivering diagnostic imaging service and clinical application support.",
    summaryHi:
      "डायग्नोस्टिक मेडिकल इमेजिंग के लिए तकनीकी सेवा एवं क्लिनिकल एप्लिकेशन सहायता।",
    highlightsEn: [
      "Early career clinical systems & field reliability foundation",
    ],
    highlightsHi: [
      "क्लिनिकल सिस्टम और फ़ील्ड विश्वसनीयता की प्रारंभिक नींव",
    ],
  },
];

const CREDENTIALS = [
  { year: "2017", title: "Leadership Development Program", org: "GE Crotonville" },
  { year: "2016", title: "Designing Customer Experience", org: "GE Crotonville" },
  { year: "2015", title: "Foundations of Leadership", org: "GE Crotonville" },
  { year: "2013", title: "Radiation Safety Officer (RSO)", org: "AERB, India" },
  { year: "2013", title: "Molecular Imaging & CT Technical Training", org: "GE HealthCare" },
  { year: "2012–13", title: "Project Management Program (PMP)", org: "IIT Delhi" },
  { year: "2009–11", title: "MBA (PGDBA — Marketing & Operations)", org: "Symbiosis University" },
  { year: "2005–09", title: "B.E. in Medical Electronics (Biomedical)", org: "DCRUST, Murthal" },
] as const;

const QUOTES = [
  {
    id: "leroy",
    quote:
      "He is a very hardworking and honest person He has a very good knowledge . I highly recommend him",
    author: "Leroy Rebello",
    meta: "Recommendation via LinkedIn",
  },
  {
    id: "isomax-ethos",
    quote:
      "Precision in Products. Confidence in Compliance. Excellence in Service.",
    author: "ISOMAX Operating Standard",
    meta: "isotopeimaging.com",
  },
  {
    id: "sip-ethos",
    quote: "Peace Doesn't Come From Outside. It Begins Within.",
    author: "SIP Foundation",
    meta: "Science of Inner Peace, New Delhi",
  },
] as const;

export function TimelineChapter() {
  const { t } = useLocale();
  const [openRole, setOpenRole] = useState<string>("isomax");
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const quoteBoxRef = useRef<HTMLDivElement>(null);

  // Scroll-scrubbed vertical timeline spine + crisp card entrances
  useEffect(() => {
    registerGsapPlugins();
    const wrap = timelineWrapRef.current;
    const line = progressLineRef.current;
    const items = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!wrap || !line) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(line, { scaleY: 1 });
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }

    const lineTween = gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        transformOrigin: "top center",
        scrollTrigger: {
          trigger: wrap,
          start: "top 72%",
          end: "bottom 65%",
          scrub: 0.55,
        },
      }
    );

    const cardTweens = items.map((el) =>
      gsap.fromTo(
        el,
        { opacity: 0.2, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "osmo-ease",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        }
      )
    );

    return () => {
      lineTween.scrollTrigger?.kill();
      lineTween.kill();
      cardTweens.forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  useEffect(() => {
    const el = quoteBoxRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!inView || paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [inView, paused]);

  const activeQuote = QUOTES[quoteIdx];

  return (
    <section
      id="career"
      className="bg-[#F4F4F4] py-14 text-[#0A0A0A] sm:py-20 md:py-[var(--section-space)]"
    >
      <div className="container-md">
        {/* Centered Header */}
        <div className="mb-10 flex flex-col items-center gap-2.5 text-center sm:mb-14 md:mb-24 md:gap-4">
          <h2 className="text-center text-[2.6rem] leading-[1.0] font-normal tracking-[-0.03em] text-[#0A0A0A] sm:text-[3.5rem] md:text-[clamp(4.5rem,9.45vw,136px)] md:tracking-[-0.0295em]">
            {t("Journey", "यात्रा")}
          </h2>
          <p className="max-w-[540px] text-[14px] leading-[1.58] text-[#52525B] sm:text-[15.5px] md:text-[16px] md:leading-[1.66]">
            {t(
              "Sixteen years spanning diagnostic imaging engineering, multi-sector entrepreneurship, and humanitarian work (2005 — 2026).",
              "डायग्नोस्टिक इमेजिंग इंजीनियरिंग, बहु-क्षेत्रीय उद्यमिता और समाज सेवा के सोलह वर्षों की यात्रा (2005 — 2026)।"
            )}
          </p>
        </div>

        {/* Scroll-Scrubbed Alternating Vertical Timeline */}
        <div ref={timelineWrapRef} className="relative mx-auto max-w-[1140px]">
          {/* Static rail track (left on mobile, centered on desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[9px] w-[1.5px] bg-[#D4D4D8] md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-driven active spine */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[9px] w-[2px] origin-top bg-[#0A0A0A] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="flex flex-col gap-3.5 sm:gap-6 md:gap-14">
            {CAREER_ROLES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isOpen = openRole === item.id;

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className="relative grid grid-cols-1 items-start md:grid-cols-2 md:gap-12"
                >
                  {/* Node Dot on Spine */}
                  <span
                    aria-hidden="true"
                    className="absolute top-[22px] left-[9px] z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-[#F4F4F4] ring-[3px] ring-[#F4F4F4] md:top-7 md:left-1/2 md:h-5 md:w-5 md:ring-4"
                  >
                    <span
                      className="h-2 w-2 rounded-full transition-transform duration-300 md:h-2.5 md:w-2.5"
                      style={{
                        backgroundColor: item.dotColor,
                        transform: isOpen ? "scale(1.3)" : "scale(1)",
                      }}
                    />
                  </span>

                  {/* Opposite-side Large Ghost Year (desktop only) */}
                  <div
                    className={cn(
                      "hidden pt-3 md:flex md:flex-col",
                      isLeft
                        ? "md:order-2 md:items-start md:pl-8"
                        : "md:order-1 md:items-end md:pr-8 md:text-right"
                    )}
                  >
                    <span className="text-[clamp(2.8rem,5vw,4.5rem)] leading-none font-normal tracking-[-0.04em] text-[#D4D4D8] tabular-nums select-none">
                      {item.yearMark}
                    </span>
                    <span className="mt-2 text-[14px] text-[#52525B]">
                      {item.period}
                    </span>
                    <span className="text-[13px] text-[#71717A]">
                      {item.location}
                    </span>
                  </div>

                  {/* Timeline Milestone Card */}
                  <div
                    className={cn(
                      "pl-7 sm:pl-10 md:pl-0",
                      isLeft ? "md:order-1 md:pr-8" : "md:order-2 md:pl-8"
                    )}
                  >
                    <article
                      className={cn(
                        "rounded-[16px] border bg-[#FFFFFF] p-4 transition-colors duration-300 sm:p-6 md:rounded-[20px] md:p-8",
                        isOpen ? "border-[#0A0A0A]/25" : "border-[#E4E4E7] hover:border-[#C5C5C5]"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenRole(isOpen ? "" : item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-start justify-between gap-3 text-left md:gap-4"
                      >
                        <div className="flex flex-col gap-1 md:gap-1.5">
                          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 md:hidden">
                            <span className="text-[12px] font-medium text-[#0A0A0A] tabular-nums sm:text-[13px]">
                              {item.period}
                            </span>
                            <span className="text-[12px] text-[#71717A]">
                              · {item.location}
                            </span>
                          </div>

                          <h3 className="text-[17px] leading-[1.24] font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-[21px] md:text-[25px] md:leading-[1.2]">
                            {t(item.roleEn, item.roleHi)}
                          </h3>

                          <p className="text-[13px] leading-snug text-[#52525B] sm:text-[14.5px] md:text-[15px]">
                            {item.org}
                          </p>
                        </div>

                        <span
                          className={cn(
                            "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4D4D8] text-[#0A0A0A] transition-transform duration-500 ease-[var(--ease-osmo)] sm:h-8 sm:w-8 md:h-9 md:w-9",
                            isOpen
                              ? "rotate-45 border-[#0A0A0A] bg-[#0A0A0A] text-[#FFFFFF]"
                              : "bg-[#F4F4F4]"
                          )}
                        >
                          <Plus className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} aria-hidden="true" />
                        </span>
                      </button>

                      <div
                        className={cn(
                          "grid transition-all duration-500 ease-[var(--ease-osmo)]",
                          isOpen
                            ? "grid-rows-[1fr] pt-3.5 opacity-100 md:pt-5"
                            : "grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="border-t border-[#E4E4E7] pt-3.5 text-[13.5px] leading-[1.58] text-[#3F3F46] md:pt-5 md:text-[15px] md:leading-[1.66]">
                            {t(item.summaryEn, item.summaryHi)}
                          </p>
                          <ul className="mt-3 flex flex-col gap-1.5 md:mt-4 md:gap-2">
                            {(t(
                              item.highlightsEn.join("|||"),
                              item.highlightsHi.join("|||")
                            )).split("|||").map((line) => (
                              <li
                                key={line}
                                className="flex items-start gap-2 text-[12.5px] leading-snug text-[#52525B] md:gap-2.5 md:text-[14px]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                  style={{ backgroundColor: item.dotColor }}
                                />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education & Licensing Dot-Track Sub-Timeline */}
        <div className="mt-12 border-t border-[#C5C5C5] pt-9 sm:mt-16 sm:pt-12 md:mt-24 md:pt-16">
          <h3 className="mb-5 text-[clamp(1.45rem,3vw,2.5rem)] leading-[1.1] font-normal tracking-[-0.025em] text-[#0A0A0A] sm:mb-7 md:mb-10">
            {t("Education & Credentials", "शिक्षा एवं प्रमाणन")}
          </h3>

          <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:gap-3.5 md:gap-4 lg:grid-cols-4">
            {CREDENTIALS.map((cred) => (
              <div
                key={`${cred.org}-${cred.title}`}
                className="flex flex-col justify-between gap-2 rounded-[14px] border border-[#E4E4E7] bg-[#FFFFFF] p-3.5 transition-colors duration-300 hover:border-[#0A0A0A]/25 sm:p-5 md:gap-4 md:rounded-[18px] md:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-medium text-[#0F3D4C] tabular-nums sm:text-[13px] md:text-[14px]">
                    {cred.year}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C5C5C5]" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-0.5 md:gap-1">
                  <p className="text-[13px] leading-[1.32] font-medium text-[#0A0A0A] sm:text-[14.5px] md:text-[15.5px] md:leading-snug">
                    {cred.title}
                  </p>
                  <p className="text-[12px] leading-snug text-[#52525B] sm:text-[13px] md:text-[13.5px]">{cred.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* IntersectionObserver-Gated Testimonials Carousel */}
        <div
          ref={quoteBoxRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-10 rounded-[16px] bg-[#FFFFFF] p-5 sm:mt-14 sm:p-9 md:mt-20 md:rounded-[20px] md:p-12 lg:p-16"
        >
          <div className="mb-5 flex items-center justify-end gap-2.5 border-b border-[#E4E4E7] pb-3.5 md:mb-10 md:gap-3 md:pb-5">
            <span className="text-[12.5px] font-light text-[#52525B] tabular-nums md:text-[14px]">
              {quoteIdx + 1} / {QUOTES.length}
            </span>
            <button
              type="button"
              onClick={() => setQuoteIdx((prev) => (prev - 1 + QUOTES.length) % QUOTES.length)}
              aria-label={t("Previous quote", "पिछला उद्धरण")}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#C5C5C5] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] md:h-10 md:w-10"
            >
              <ArrowLeft className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setQuoteIdx((prev) => (prev + 1) % QUOTES.length)}
              aria-label={t("Next quote", "अगला उद्धरण")}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#C5C5C5] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] md:h-10 md:w-10"
            >
              <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <blockquote className="min-h-[104px] md:min-h-[160px]">
            <p className="max-w-[820px] text-[1.08rem] leading-[1.32] font-normal tracking-[-0.02em] text-[#0A0A0A] sm:text-[1.35rem] md:text-[clamp(1.5rem,2.35vw,34px)] md:leading-[1.25]">
              “{activeQuote.quote}”
            </p>
            <footer className="mt-5 flex flex-col gap-0.5 md:mt-8">
              <span className="text-[14.5px] font-medium text-[#0A0A0A] md:text-[16px]">
                {activeQuote.author}
              </span>
              <span className="text-[12.5px] text-[#52525B] md:text-[14px]">
                {activeQuote.meta}
              </span>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export default TimelineChapter;
