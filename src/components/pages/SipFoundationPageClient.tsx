"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  HeartHandshake,
  Phone,
  Play,
  ShieldAlert,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import {
  SIP_INITIATIVES,
  SIP_OVERVIEW,
  SIP_VALUES,
  SIP_VIDEO_SERIES,
  SIP_YOUTUBE_VIDEOS,
} from "@/data/sip";
import { UI_DICT } from "@/data/i18n";
import { filterVisible } from "@/data/types";
import { SplitTextReveal, BUTTER_EASE } from "@/components/motion/SplitTextReveal";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { MagneticPill } from "@/components/motion/MagneticPill";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VentureBadge } from "@/components/ui/VentureBadge";
import { PlaceholderPlate } from "@/components/ui/PlaceholderPlate";
import { CrossVentureNav } from "@/components/pages/CrossVentureNav";
import { cn } from "@/lib/cn";

type SeriesFilter = (typeof SIP_VIDEO_SERIES)[number];

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="14" x="2" y="5" rx="4" />
      <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function SipFoundationPageClient() {
  const { locale, isHindi, t } = useLocale();
  const { openVideoModal, openContactModal } = useOverlay();
  const [selectedSeries, setSelectedSeries] = useState<SeriesFilter>("All");

  const visibleVideos = useMemo(() => {
    const verified = filterVisible(SIP_YOUTUBE_VIDEOS);
    if (selectedSeries === "All") return verified;
    return verified.filter((v) => v.series === selectedSeries);
  }, [selectedSeries]);

  const seriesLabel = (series: SeriesFilter) => {
    switch (series) {
      case "All":
        return t("All Discourses", "सभी वीडियो");
      case "Santmat Series":
        return t("Santmat Series", "संतमत श्रृंखला");
      case "Rational Faith":
        return t("Rational Faith", "तार्किक आस्था");
      case "Youth & Character":
        return t("Youth & Character", "युवा एवं चरित्र");
      case "Healing & Harmony":
        return t("Healing & Harmony", "हीलिंग एवं सामंजस्य");
    }
  };

  return (
    <main className="bg-bg text-ink">
      {/* Pure #000000 Responsive Venture Hero */}
      <section className="relative overflow-x-clip border-b border-[#1C1C20] bg-[#000000] pt-[120px] pb-[64px] text-[#F4F4F4] md:pt-[152px] md:pb-[96px]">
        <div className="container-fluid relative">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="dm-pill group inline-flex items-center gap-2 border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-white/75 uppercase backdrop-blur-md transition-colors hover:border-[#F8CB47]/60 hover:text-[#F8CB47]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>{t("Overview", "मुख्य पृष्ठ")}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <VentureBadge variant="sip" surface="cinema">
                {t(`Est. ${SIP_OVERVIEW.establishedYear}`, `स्थापित ${SIP_OVERVIEW.establishedYear}`)}
              </VentureBadge>
              <VentureBadge variant="neutral" surface="cinema">
                {SIP_OVERVIEW.city}
              </VentureBadge>
              <VentureBadge variant="neutral" surface="cinema">
                {SIP_OVERVIEW.rationalMotto[locale]}
              </VentureBadge>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_12px_32px_rgba(248,203,71,0.2)]">
                  <img
                    src={SIP_OVERVIEW.logo}
                    alt="SIP Foundation — Science of Inner Peace logo"
                    className="h-full w-full rounded-xl object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    {SIP_OVERVIEW.name}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.09em] text-[#F8CB47] uppercase">
                    {t(
                      "Science of Inner Peace",
                      "आंतरिक शांति का विज्ञान"
                    )}
                  </p>
                </div>
              </div>

              {isHindi ? (
                <SplitTextReveal as="h1" className="text-hero text-white">
                  {SIP_OVERVIEW.tagline.hi}
                </SplitTextReveal>
              ) : (
                <h1 className="text-hero text-white">
                  Peace doesn’t come from outside. It{" "}
                  <span className="font-serif-accent font-normal text-[#F8CB47] italic">
                    begins within.
                  </span>
                </h1>
              )}

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                {SIP_OVERVIEW.philosophy[locale]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticPill>
                  <a
                    href="#video-theater"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#F8CB47] px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#08131F] uppercase shadow-[0_0_32px_-6px_rgba(248,203,71,0.6)] transition-colors hover:bg-[#fbd76f]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>
                      {t("Watch 6 Discourses", "6 वीडियो देखें")}
                    </span>
                  </a>
                </MagneticPill>

                <button
                  type="button"
                  onClick={() => openContactModal("sip")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 font-mono text-[11px] tracking-[0.06em] text-white uppercase backdrop-blur-md transition-colors hover:border-[#F8CB47] hover:text-[#F8CB47]"
                >
                  <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t("Connect for Seva", "सेवा हेतु जुड़ें")}</span>
                </button>

                <a
                  href={SIP_OVERVIEW.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-3.5 font-mono text-[11px] tracking-[0.06em] text-white/75 uppercase transition-colors hover:border-white/35 hover:text-white"
                >
                  <span>sipfoundation.org</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5 font-mono text-[11px] text-white/65">
                <a
                  href={SIP_OVERVIEW.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F8CB47]"
                >
                  <YoutubeIcon className="h-3.5 w-3.5" />
                  <span>@ScienceofInnerPeace</span>
                </a>
                <a
                  href={SIP_OVERVIEW.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F8CB47]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>@science.of.inner.peace</span>
                </a>
                <a
                  href={SIP_OVERVIEW.phoneHref}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F8CB47]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SIP_OVERVIEW.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Serene Dawn Sanctuary Frame */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#F8CB47]/30 p-2 bg-white/[0.03] shadow-[0_32px_90px_-28px_rgba(248,203,71,0.22)] backdrop-blur-md">
                <div className="overflow-hidden rounded-2xl">
                  <ParallaxFrame className="aspect-[16/10] w-full" strength={7}>
                    <img
                      src={SIP_OVERVIEW.atmosphericImages.dawnSanctuary}
                      alt={t(
                        "Serene dawn sanctuary atmosphere representing inner peace",
                        "आंतरिक शांति का प्रतीक शांत भोर का वातावरण"
                      )}
                      className="h-full w-full object-cover"
                    />
                  </ParallaxFrame>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5 Core Values Strip
          ================================================================= */}
      <section className="hairline-b bg-bg-subtle/40 py-14 md:py-20">
        <div className="container-fluid">
          <p className="mb-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F8CB47]" aria-hidden="true" />
            <span>
              {t(
                "(01) · Five Guiding Values",
                "(01) · पाँच मार्गदर्शक मूल्य"
              )}
            </span>
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SIP_VALUES.map((val, idx) => (
              <div
                key={val.id}
                className="dm-card flex flex-col gap-2.5 rounded-3xl border border-line bg-bg-elevated/90 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F8CB47]/55"
              >
                <span className="font-mono text-[10px] tracking-[0.09em] text-accent-sip tabular-nums dark:text-[#F8CB47]">
                  0{idx + 1}
                </span>
                <h2 className="font-display text-xl font-semibold text-ink">
                  {val.label[locale]}
                </h2>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {val.description[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          Santmat & Surat Shabad Yoga Philosophy + 1 Billion Mission Highlight
          ================================================================= */}
      <section className="section-pad">
        <div className="container-fluid">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <SectionHeader
                index="02"
                eyebrow={t("Inner Science", "आंतरिक विज्ञान")}
                eyebrowVariant="sip"
                title={
                  isHindi ? (
                    "संतमत ज्ञान एवं सूरत शब्द योग"
                  ) : (
                    <>
                      Santmat wisdom &{" "}
                      <span className="font-serif-accent font-normal italic">
                        Surat Shabad
                      </span>{" "}
                      Yoga
                    </>
                  )
                }
              />

              <p className="text-base leading-relaxed text-ink-muted">
                {t(
                  "Rather than prescribing rigid dogma, SIP Foundation approaches spirituality as direct experiential inquiry—combining Surat Shabad Yoga (attuning to the subtle inner sound current) with rational reflection, ethical living, and humble service.",
                  "कठोर आडंबरों के बजाय, SIP फ़ाउंडेशन अध्यात्म को प्रत्यक्ष अनुभवात्मक खोज के रूप में देखता है—जहाँ सूरत शब्द योग (आंतरिक दिव्य ध्वनि धारा) को तार्किक चिंतन, नैतिक जीवन और विनम्र सेवा के साथ जोड़ा जाता है।"
                )}
              </p>

              {/* 1 Billion Mission Highlight */}
              <div className="relative overflow-hidden rounded-3xl border border-[#F8CB47]/35 bg-[#08131F] p-6 text-white md:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#F8CB47]/20 blur-3xl"
                />
                <div className="relative">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#F8CB47] uppercase">
                    {t("Aspirational Calling", "प्रेरणादायक लक्ष्य")}
                  </p>
                  <p className="mt-3 font-display text-2xl leading-snug font-semibold text-white md:text-3xl">
                    “1 Billion लोगों का मिशन.. Inner Peace, और Global Healing के लिए”
                  </p>
                  <p className="mt-2 text-sm text-white/70">
                    {t(
                      "Reconnect with nature, reconnect with yourself — an open invitation featured in our @ScienceofInnerPeace flagship discourse.",
                      "प्रकृति से जुड़ें, खुद से जुड़ें — @ScienceofInnerPeace के प्रमुख वीडियो संदेश में प्रस्तुत एक खुला आमंत्रण।"
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => openVideoModal("8SJkZt-YR1U")}
                    className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F8CB47] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#08131F] uppercase transition-colors hover:bg-[#fbd76f]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>{UI_DICT.cta.watchVideo[locale]}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-line bg-bg-subtle">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={SIP_OVERVIEW.atmosphericImages.innerLamp}
                    alt={t(
                      "Warm glowing inner lamp",
                      "आंतरिक प्रकाश का प्रतीक प्रज्वलित दीपक"
                    )}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-3xl border border-line bg-bg-subtle sm:mt-10">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={SIP_OVERVIEW.atmosphericImages.morningMist}
                    alt={t(
                      "Calm morning mist over nature",
                      "प्रकृति पर शांत सुबह की धुंध"
                    )}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4 Active Initiatives (Zero Invented Impact Counts!)
          ================================================================= */}
      <section className="hairline-t section-pad bg-bg-subtle/30">
        <div className="container-fluid">
          <SectionHeader
            index="03"
            eyebrow={t("Community Outreach", "सामुदायिक सेवा")}
            eyebrowVariant="sip"
            title={
              isHindi ? (
                "4 सक्रिय पहलें"
              ) : (
                <>
                  4 active{" "}
                  <span className="font-serif-accent font-normal italic">
                    initiatives
                  </span>
                </>
              )
            }
            lead={t(
              "Practical seva and inner development initiatives anchored in New Delhi. Verified quantitative records are withheld until audited documents are published.",
              "नई दिल्ली में केंद्रित व्यावहारिक सेवा और आंतरिक विकास पहलें। ऑडिट किए गए दस्तावेज़ प्रकाशित होने तक कोई अनुमानित संख्या प्रकाशित नहीं की जाती।"
            )}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SIP_INITIATIVES.map((init) => (
              <article
                key={init.id}
                className="dm-card flex flex-col overflow-hidden rounded-3xl border border-line bg-bg-elevated/90 transition-colors hover:border-[#F8CB47]/45"
              >
                {init.isPlaceholder ? (
                  <PlaceholderPlate
                    src={init.image}
                    alt={init.title[locale]}
                    title={init.title.en}
                    titleHi={init.title.hi}
                    slotKey="sipSevaPlaceholder"
                    ratio="16/10"
                    className="rounded-none border-0 border-b border-line"
                  />
                ) : (
                  <div className="aspect-[3/4] w-full overflow-hidden border-b border-line bg-bg-subtle">
                    <img
                      src={init.image}
                      alt={init.title[locale]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-accent-sip tabular-nums dark:text-[#F8CB47]">
                      ({init.index})
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.07em] text-ink-muted uppercase">
                      {init.subtitle[locale]}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                    {init.title[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {init.description[locale]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          Full 6-Video @ScienceofInnerPeace Theater Grid
          ================================================================= */}
      <section id="video-theater" className="relative overflow-hidden border-y border-white/10 bg-[#0A0A0A] py-20 text-[#F4F4F4] md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#F8CB47]/14 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-[#5363F6]/12 blur-[130px]"
        />

        <div className="container-fluid relative">
          <SectionHeader
            index="04"
            eyebrow="@ScienceofInnerPeace"
            eyebrowVariant="sip"
            surface="cinema"
            title={
              isHindi ? (
                "6-वीडियो संवाद थियेटर"
              ) : (
                <>
                  6-video discourse{" "}
                  <span className="font-serif-accent font-normal text-[#F8CB47] italic">
                    theater
                  </span>
                </>
              )
            }
            lead={t(
              "Select any discourse below to watch in our privacy-enhanced embedded player (youtube-nocookie.com).",
              "हमारे गोपनीयता-सुरक्षित एम्बेडेड प्लेयर में देखने के लिए नीचे किसी भी वीडियो पर क्लिक करें।"
            )}
            action={
              <a
                href={SIP_OVERVIEW.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono text-[11px] tracking-[0.06em] text-white uppercase transition-colors hover:border-[#F8CB47] hover:text-[#F8CB47]"
              >
                <YoutubeIcon className="h-3.5 w-3.5" />
                <span>{UI_DICT.cta.openYoutube[locale]}</span>
              </a>
            }
          />

          {/* Series Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SIP_VIDEO_SERIES.map((series) => {
              const active = selectedSeries === series;
              return (
                <button
                  key={series}
                  type="button"
                  onClick={() => setSelectedSeries(series)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors",
                    active
                      ? "border-[#F8CB47] bg-[#F8CB47] font-semibold text-[#08131F]"
                      : "border-white/15 bg-white/[0.04] text-white/75 hover:border-white/35 hover:text-white"
                  )}
                >
                  {seriesLabel(series)}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleVideos.map((video) => (
              <motion.button
                key={video.id}
                type="button"
                onClick={() => openVideoModal(video.id)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, ease: BUTTER_EASE }}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/12 bg-white/[0.03] text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F8CB47]/60"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#08131F]">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.displayTitle[locale]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-dm)] group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/20 to-transparent"
                  />

                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="rounded-full border border-white/20 bg-[#0A0A0A]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#F8CB47] uppercase backdrop-blur-md">
                      {video.seriesLabel[locale]}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="rounded-full border border-white/20 bg-[#0A0A0A]/75 px-2 py-1 font-mono text-[10px] text-white/85 backdrop-blur-md">
                      {video.languageTag}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F8CB47]/70 bg-[#0A0A0A]/80 text-[#F8CB47] shadow-[0_0_24px_rgba(248,203,71,0.35)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#F8CB47] group-hover:text-[#0A0A0A]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-2.5 p-5">
                  <h3 className="font-display text-lg leading-snug font-semibold text-white transition-colors group-hover:text-[#F8CB47]">
                    {video.displayTitle[locale]}
                  </h3>
                  <p className="text-xs leading-relaxed text-white/65">
                    {video.summary[locale]}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-mono text-[10px] tracking-[0.08em] text-[#F8CB47] uppercase">
                    <span>{UI_DICT.cta.watchVideo[locale]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          Prominent Transparency & Governance Note
          ================================================================= */}
      <section className="section-pad">
        <div className="container-fluid">
          <div className="dm-card mx-auto max-w-4xl rounded-3xl border border-[#F8CB47]/45 bg-[#F8CB47]/10 p-6 md:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F8CB47]/40 bg-bg-elevated text-accent-sip dark:text-[#F8CB47]">
                <ShieldAlert className="h-6 w-6" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-3">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-sip uppercase dark:text-[#F8CB47]">
                  {t(
                    "Transparency & Governance Policy",
                    "पारदर्शिता एवं शासन नीति"
                  )}
                </p>
                <p className="text-base leading-relaxed font-medium text-ink">
                  {SIP_OVERVIEW.transparencyNote[locale]}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openContactModal("sip")}
                    className="dm-pill inline-flex cursor-pointer items-center gap-2 bg-bg-elevated px-4 py-2 font-mono text-[11px] tracking-[0.06em] text-ink uppercase transition-colors hover:border-[#F8CB47] hover:text-accent-sip dark:hover:text-[#F8CB47]"
                  >
                    <span>
                      {t("Reach SIP Foundation Desk", "SIP फ़ाउंडेशन से संपर्क करें")}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {SIP_OVERVIEW.phoneDisplay}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CrossVentureNav current="sip" />
    </main>
  );
}
