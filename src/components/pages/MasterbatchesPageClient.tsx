"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Factory,
  FlaskConical,
  Layers,
  Package,
  Sparkles,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import {
  MASTERBATCHES_OVERVIEW,
  MASTERBATCH_APPLICATIONS,
  MASTERBATCH_INSIGHTS,
  NON_WOVEN_SECTORS,
  POLYMER_CATEGORIES,
  POLYMER_GRADES,
} from "@/data/masterbatches";
import { LOCATIONS } from "@/data/profile";
import { UI_DICT } from "@/data/i18n";
import { filterVisible } from "@/data/types";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { MagneticPill } from "@/components/motion/MagneticPill";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VentureBadge } from "@/components/ui/VentureBadge";
import { PlaceholderPlate } from "@/components/ui/PlaceholderPlate";
import { GradeFinderLdr } from "@/components/interactive/GradeFinderLdr";
import { CrossVentureNav } from "@/components/pages/CrossVentureNav";

export function MasterbatchesPageClient() {
  const { locale, isHindi, t } = useLocale();
  const { openContactModal, showToast } = useOverlay();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const plantLocations = filterVisible(LOCATIONS).filter(
    (loc) => loc.venture === "masterbatches"
  );

  const handleCopyAddress = async (id: string, address: string, label: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedId(id);
      showToast(t(`${label} address copied`, `${label} का पता कॉपी हुआ`), "success");
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      showToast(t("Unable to copy", "कॉपी नहीं हो सका"), "warning");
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
              className="dm-pill group inline-flex items-center gap-2 border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-white/75 uppercase backdrop-blur-md transition-colors hover:border-[#FF5A0A]/60 hover:text-[#FF7433]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>{t("Overview", "मुख्य पृष्ठ")}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <VentureBadge variant="masterbatches" surface="cinema">
                {MASTERBATCHES_OVERVIEW.capacityLabel}
              </VentureBadge>
              <VentureBadge variant="neutral" surface="cinema">
                ISO 9001:2015
              </VentureBadge>
              <VentureBadge variant="neutral" surface="cinema">
                {t("Bhiwadi · North India", "भिवाड़ी · उत्तर भारत")}
              </VentureBadge>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-md">
                  <img
                    src={MASTERBATCHES_OVERVIEW.icon}
                    alt="ISOMAX Masterbatches™ icon"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    {MASTERBATCHES_OVERVIEW.name}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.08em] text-white/60 uppercase">
                    {MASTERBATCHES_OVERVIEW.parentEntity}
                  </p>
                </div>
              </div>

              {isHindi ? (
                <SplitTextReveal as="h1" className="text-hero text-white">
                  {MASTERBATCHES_OVERVIEW.taglines[0].hi}
                </SplitTextReveal>
              ) : (
                <h1 className="text-hero text-white">
                  Innovating{" "}
                  <span className="font-serif-accent font-normal text-[#FF7433] italic">
                    polymer
                  </span>{" "}
                  solutions globally
                </h1>
              )}

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                {MASTERBATCHES_OVERVIEW.summary[locale]}
              </p>

              {/* Monumental 24,000 MTPA Callout */}
              <div className="mt-8 flex flex-wrap items-end gap-8 border-t border-white/12 pt-6">
                <div>
                  <span className="font-display text-5xl font-bold tracking-tight text-[#FF5A0A] tabular-nums md:text-6xl">
                    24,000
                  </span>
                  <span className="ml-2 font-mono text-sm tracking-[0.08em] text-white/80 uppercase">
                    MTPA
                  </span>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.08em] text-white/55 uppercase">
                    {t(
                      "Combined Twin-Screw Extrusion Capacity",
                      "संयुक्त ट्विन-स्क्रू एक्सट्रूज़न क्षमता"
                    )}
                  </p>
                </div>

                <div>
                  <p className="font-display text-xl font-semibold text-white">
                    {MASTERBATCHES_OVERVIEW.partnerName}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] tracking-[0.06em] text-white/55 uppercase">
                    {MASTERBATCHES_OVERVIEW.partnerMeta[locale]}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticPill>
                  <button
                    type="button"
                    onClick={() => openContactModal("polymer")}
                    className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#C2410C] px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-white uppercase shadow-[0_0_32px_-6px_rgba(194,65,12,0.7)] transition-colors hover:bg-[#9A3412]"
                  >
                    <span>{UI_DICT.cta.requestSample[locale]}</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </MagneticPill>

                <a
                  href="#grade-finder"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 font-mono text-[11px] tracking-[0.06em] text-white uppercase backdrop-blur-md transition-colors hover:border-[#FF5A0A] hover:text-[#FF7433]"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t("Open Grade Finder & LDR", "ग्रेड फ़ाइंडर व LDR")}</span>
                </a>

                <a
                  href={MASTERBATCHES_OVERVIEW.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-3.5 font-mono text-[11px] tracking-[0.06em] text-white/75 uppercase transition-colors hover:border-white/35 hover:text-white"
                >
                  <span>isomaxmb.com</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Architectural Bhiwadi Plant Placeholder */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/12 bg-white/[0.03] p-2 shadow-[0_32px_80px_-28px_rgba(255,90,10,0.28)] backdrop-blur-md">
                <PlaceholderPlate
                  src={MASTERBATCHES_OVERVIEW.placeholderPlantImage}
                  alt={t(
                    "Architectural schematic placeholder for Bhiwadi Units I & II polymer plant",
                    "भिवाड़ी यूनिट I व II पॉलिमर प्लांट हेतु आर्किटेक्चरल प्लेसहोल्डर"
                  )}
                  title="Bhiwadi Units I & II — RSPTI"
                  titleHi="भिवाड़ी यूनिट I एवं II — RSPTI"
                  slotKey="bhiwadiPlantPlaceholder"
                  ratio="16/10"
                  surface="cinema"
                  className="rounded-2xl border-white/10"
                />
              </div>
              <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.03em] text-white/50">
                {MASTERBATCHES_OVERVIEW.founderAttributionNote[locale]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          RSPTI Partnership Units + QC Capabilities
          ================================================================= */}
      <section className="hairline-b bg-bg-subtle/40 py-14 md:py-20">
        <div className="container-fluid">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Manufacturing Units */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {plantLocations.map((loc) => {
                const isCopied = copiedId === loc.id;
                return (
                  <div
                    key={loc.id}
                    className="dm-card flex flex-col justify-between gap-4 rounded-3xl border border-line bg-bg-elevated/90 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F94A3A]/50"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#FF5A0A]/25 bg-[#FF5A0A]/12 text-[#FF5A0A]">
                          <Factory className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <VentureBadge variant="masterbatches" dot={false}>
                          {loc.shortLabel[locale]}
                        </VentureBadge>
                      </div>
                      <h2 className="font-display text-lg font-semibold text-ink">
                        {loc.name[locale]}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {loc.address}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyAddress(loc.id, loc.address, loc.shortLabel[locale])
                      }
                      className="dm-pill inline-flex cursor-pointer items-center gap-1.5 self-start bg-bg-subtle px-3.5 py-1.5 font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase transition-colors hover:border-[#FF5A0A] hover:text-[#FF5A0A]"
                    >
                      {isCopied ? (
                        <Check className="h-3 w-3 text-[#FF5A0A]" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>
                        {isCopied
                          ? UI_DICT.cta.copied[locale]
                          : UI_DICT.cta.copyAddress[locale]}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* QC Lab Capabilities */}
            <div className="dm-card flex flex-col justify-between gap-4 rounded-3xl border border-line bg-bg-elevated/90 p-6 lg:col-span-5">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-[#FF5A0A] uppercase">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {t(
                      "In-House Quality Control Lab",
                      "इन-हाउस गुणवत्ता नियंत्रण लैब"
                    )}
                  </span>
                </div>
                <p className="text-sm text-ink-muted">
                  {MASTERBATCHES_OVERVIEW.taglines[1][locale]}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {MASTERBATCHES_OVERVIEW.qcCapabilities.map((cap, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 rounded-2xl border border-line bg-bg-subtle/80 px-3.5 py-3 text-xs font-medium text-ink"
                  >
                    <span className="font-mono text-[10px] text-[#FF5A0A] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{cap[locale]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          Interactive Grade Finder + Live LDR Calculator
          ================================================================= */}
      <section id="grade-finder" className="section-pad">
        <div className="container-fluid">
          <SectionHeader
            index="01"
            eyebrow={t("Interactive Tooling", "इंटरैक्टिव उपकरण")}
            eyebrowVariant="masterbatches"
            title={
              isHindi ? (
                "पॉलिमर ग्रेड फ़ाइंडर एवं LDR कैलकुलेटर"
              ) : (
                <>
                  Polymer Grade Finder &{" "}
                  <span className="font-serif-accent font-normal italic">
                    LDR calculator
                  </span>
                </>
              )
            }
            lead={t(
              "Filter across all 10 verified masterbatch formulations by category, carrier resin, or non-woven compatibility — and compute exact batch dosage live.",
              "श्रेणी, कैरियर रेज़िन या नॉन-वोवन अनुकूलता के अनुसार सभी 10 सत्यापित मास्टरबैच फ़ॉर्म्यूलेशन खोजें — और लाइव बैच डोज़िंग की गणना करें।"
            )}
          />

          <div className="mt-10">
            <GradeFinderLdr />
          </div>
        </div>
      </section>

      {/* =================================================================
          8 Product Categories Grid
          ================================================================= */}
      <section className="hairline-t section-pad bg-bg-subtle/30">
        <div className="container-fluid">
          <SectionHeader
            index="02"
            eyebrow={t("Portfolio Architecture", "पोर्टफ़ोलियो संरचना")}
            eyebrowVariant="masterbatches"
            title={
              isHindi ? (
                "8 प्रमुख मास्टरबैच श्रेणियाँ"
              ) : (
                <>
                  8 core{" "}
                  <span className="font-serif-accent font-normal italic">
                    masterbatch
                  </span>{" "}
                  categories
                </>
              )
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {POLYMER_CATEGORIES.map((cat, idx) => {
              const count = POLYMER_GRADES.filter(
                (g) => g.category === cat.id
              ).length;
              return (
                <div
                  key={cat.id}
                  className="dm-card group relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-line bg-bg-elevated/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F94A3A]/55"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#FF5A0A]/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="font-mono text-xs text-[#FF5A0A] tabular-nums">
                      ({String(idx + 1).padStart(2, "0")})
                    </span>
                    <span className="rounded-full border border-line bg-bg-subtle px-2.5 py-0.5 font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase tabular-nums">
                      {count} {count === 1 ? t("Grade", "ग्रेड") : t("Grades", "ग्रेड")}
                    </span>
                  </div>
                  <h3 className="relative font-display text-xl font-semibold tracking-tight text-ink">
                    {cat.label[locale]}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          5 Non-Woven Sectors + 14 Applications + Export Packaging Specs
          ================================================================= */}
      <section className="hairline-t section-pad">
        <div className="container-fluid">
          <SectionHeader
            index="03"
            eyebrow={t("Non-Woven Specialization", "नॉन-वोवन विशेषज्ञता")}
            eyebrowVariant="masterbatches"
            title={
              isHindi ? (
                "5 समर्पित नॉन-वोवन क्षेत्र"
              ) : (
                <>
                  5 dedicated{" "}
                  <span className="font-serif-accent font-normal italic">
                    non-woven
                  </span>{" "}
                  sectors
                </>
              )
            }
            lead={t(
              "Engineered with tight Delta-E tolerance, MFI harmony, and low filter pressure value (FPV) for continuous spunbond, meltblown, and composite lines.",
              "निरंतर स्पनबॉन्ड, मेल्टब्लोन और कम्पोज़िट लाइनों के लिए सटीक Delta-E, MFI संतुलन और कम FPV के साथ निर्मित।"
            )}
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {NON_WOVEN_SECTORS.map((sector, idx) => (
              <div
                key={sector.id}
                className="dm-card flex flex-col gap-3 rounded-3xl border border-line bg-bg-elevated/90 p-5 transition-colors hover:border-[#FF5A0A]/45"
              >
                <span className="font-mono text-[10px] tracking-[0.09em] text-[#FF5A0A] uppercase">
                  0{idx + 1} · {t("Sector", "क्षेत्र")}
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {sector.title[locale]}
                </h3>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {sector.description[locale]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 14 Applications Pill Cloud */}
            <div className="dm-card rounded-3xl border border-line bg-bg-elevated/90 p-6 md:p-8 lg:col-span-8">
              <div className="mb-5 flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-ink-muted uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#FF5A0A]" aria-hidden="true" />
                <span>
                  {t(
                    "14 Industrial & Film Applications",
                    "14 औद्योगिक एवं फ़िल्म अनुप्रयोग"
                  )}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {MASTERBATCH_APPLICATIONS.map((app, i) => (
                  <span
                    key={i}
                    className="dm-pill bg-bg-subtle/80 px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-[#FF5A0A]/50 hover:bg-[#FF5A0A]/12 hover:text-[#FF5A0A]"
                  >
                    {app[locale]}
                  </span>
                ))}
              </div>
            </div>

            {/* Export Packaging Specs */}
            <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-[#FF5A0A]/35 bg-[#120416] p-6 text-white md:p-8 lg:col-span-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#FF5A0A]/25 blur-3xl"
              />
              <div className="relative">
                <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] text-[#FF7433] uppercase">
                  <Package className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {t("Export Packaging Specs", "निर्यात पैकेजिंग विनिर्देश")}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold">
                  {t("Domestic & Global Dispatch", "घरेलू एवं वैश्विक डिस्पैच")}
                </h3>
              </div>

              <div className="relative flex flex-col gap-3">
                {MASTERBATCHES_OVERVIEW.packaging.map((pkg, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3 text-sm font-medium text-white backdrop-blur-md"
                  >
                    <span className="font-mono text-xs text-[#FF7433] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{pkg[locale]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4 Technical Insights (Sep–Nov 2026)
          ================================================================= */}
      <section className="hairline-t section-pad bg-bg-subtle/30">
        <div className="container-fluid">
          <SectionHeader
            index="04"
            eyebrow={t("Technical Publications", "तकनीकी प्रकाशन")}
            eyebrowVariant="masterbatches"
            title={
              isHindi ? (
                "नवीनतम पॉलिमर तकनीकी लेख (सितंबर–नवंबर 2026)"
              ) : (
                <>
                  Recent polymer{" "}
                  <span className="font-serif-accent font-normal italic">
                    insights
                  </span>{" "}
                  (Sep–Nov 2026)
                </>
              )
            }
            action={
              <Link
                href="/journal"
                className="dm-pill inline-flex items-center gap-2 bg-bg-elevated px-4 py-2 font-mono text-[11px] tracking-[0.06em] text-ink uppercase transition-colors hover:border-[#FF5A0A] hover:text-[#FF5A0A]"
              >
                <span>{UI_DICT.cta.viewAllJournal[locale]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {MASTERBATCH_INSIGHTS.map((article) => (
              <a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="dm-card group flex flex-col justify-between gap-6 rounded-3xl border border-line bg-bg-elevated/90 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F94A3A]/55"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <VentureBadge variant="masterbatches" dot={false}>
                      {article.category[locale]}
                    </VentureBadge>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase tabular-nums">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {article.displayDate[locale]} · {article.readMinutes} min
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-[#FF5A0A]">
                    {article.title[locale]}
                  </h3>

                  <p className="text-sm leading-relaxed text-ink-muted">
                    {article.summary[locale]}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-[#FF5A0A] uppercase">
                  <span>{t("Read on isomaxmb.com", "isomaxmb.com पर पढ़ें")}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          Quick Polymer RFQ CTA Band
          ================================================================= */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#120416] py-20 text-white md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/2 h-[340px] w-[420px] -translate-y-1/2 rounded-full bg-[#FF5A0A]/22 blur-[120px]"
        />
        <div className="container-fluid relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#FF7433] uppercase">
              {MASTERBATCHES_OVERVIEW.taglines[2][locale]}
            </p>
            <h2 className="mt-3 text-display text-white">
              {isHindi ? (
                "कस्टम कलर मैचिंग या निर्यात सैंपल चाहिए?"
              ) : (
                <>
                  Need custom{" "}
                  <span className="font-serif-accent font-normal text-[#FF7433] italic">
                    colour matching
                  </span>{" "}
                  or samples?
                </>
              )}
            </h2>
            <p className="mt-3 text-sm text-white/70 md:text-base">
              {t(
                "Route directly to support@isomaxmb.com & isomaxofficial@gmail.com or WhatsApp +91 85120 86086.",
                "सीधे support@isomaxmb.com और isomaxofficial@gmail.com या व्हाट्सऐप +91 85120 86086 पर संपर्क करें।"
              )}
            </p>
          </div>
          <MagneticPill>
            <button
              type="button"
              onClick={() => openContactModal("polymer")}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#C2410C] px-7 py-4 font-mono text-xs font-semibold tracking-[0.08em] text-white uppercase shadow-[0_0_32px_-6px_rgba(194,65,12,0.7)] transition-colors hover:bg-[#9A3412]"
            >
              <span>{t("Launch Polymer RFQ", "पॉलिमर RFQ भेजें")}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </MagneticPill>
        </div>
      </section>

      <CrossVentureNav current="masterbatches" />
    </main>
  );
}
