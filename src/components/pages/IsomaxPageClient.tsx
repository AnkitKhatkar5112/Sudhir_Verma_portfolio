"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Layers,
  MapPin,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import {
  CRYSTAL_GAMMA_PROBE_SPECS,
  ISOMAX_CERTIFICATIONS,
  ISOMAX_INVENTORY,
  ISOMAX_METRICS,
  ISOMAX_OVERVIEW,
  ISOMAX_PDF_CATALOGUES,
  ISOMAX_PILLARS,
  NEMA_REFERENCE_SITES,
  PICORAD_SUMMARY_TABLE,
  PICORAD_TOTAL_MODELS,
} from "@/data/isomax";
import { STATUTORY_IDS } from "@/data/profile";
import { TRANSPARENCY_NOTES, UI_DICT } from "@/data/i18n";
import { TOTAL_VERIFIED_INSTITUTIONS } from "@/data/hospitals";
import { filterVisible, type InventoryUnit } from "@/data/types";
import { SplitTextReveal, BUTTER_EASE } from "@/components/motion/SplitTextReveal";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { MagneticPill } from "@/components/motion/MagneticPill";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VentureBadge } from "@/components/ui/VentureBadge";
import { HospitalDirectory } from "@/components/interactive/HospitalDirectory";
import { CrossVentureNav } from "@/components/pages/CrossVentureNav";
import { cn } from "@/lib/cn";

function InventoryCard({ unit }: { unit: InventoryUnit }) {
  const { locale, t } = useLocale();
  const { openContactModal } = useOverlay();
  const [imgSrc, setImgSrc] = useState(unit.image);
  const isCutout = imgSrc.endsWith(".png");

  return (
    <article className="dm-card group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-bg-elevated/90 transition-all duration-500 ease-[var(--ease-dm)] hover:-translate-y-1 hover:border-[#37B7BB]/55 hover:shadow-[0_24px_60px_-24px_rgba(55,183,187,0.22)]">
      <div
        className={cn(
          "relative aspect-[4/3] w-full overflow-hidden border-b border-line",
          isCutout ? "bg-bg-subtle/80 p-6" : "bg-bg-subtle/80"
        )}
      >
        <img
          src={imgSrc}
          alt={`${unit.oem} ${unit.model} (${unit.sku})`}
          loading="lazy"
          decoding="async"
          onError={() => {
            if (unit.fallbackImage && imgSrc !== unit.fallbackImage) {
              setImgSrc(unit.fallbackImage);
            }
          }}
          className={cn(
            "h-full w-full transition-transform duration-700 ease-[var(--ease-dm)] group-hover:scale-[1.04]",
            isCutout ? "object-contain" : "object-cover"
          )}
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="dm-pill bg-bg-elevated/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-ink uppercase backdrop-blur-md">
            {unit.sku}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] uppercase backdrop-blur-md",
              unit.availability === "available"
                ? "border-[#37B7BB]/45 bg-[#37B7BB]/15 text-[#0D9488] dark:text-[#37B7BB]"
                : "border-[#F8CB47]/45 bg-[#F8CB47]/15 text-amber-800 dark:text-[#F8CB47]"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                unit.availability === "available"
                  ? "bg-[#37B7BB] shadow-[0_0_8px_rgba(55,183,187,0.8)]"
                  : "bg-[#F8CB47]"
              )}
            />
            {unit.availabilityLabel[locale]}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="font-mono text-[10px] tracking-[0.09em] text-ink-muted uppercase">
            {unit.modality} · {unit.oem}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink">
            {unit.model}
          </h3>
          <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
            <MapPin className="h-3.5 w-3.5 text-[#37B7BB]" aria-hidden="true" />
            <span>{unit.location}</span>
          </p>
        </div>

        <ul className="flex flex-col gap-1.5 text-sm text-ink-muted">
          {unit.highlights.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#37B7BB]"
              />
              <span>{item[locale]}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-2">
          <button
            type="button"
            onClick={() =>
              openContactModal("hospital", {
                topic: `${unit.sku} — ${unit.oem} ${unit.model}`,
                message: `Requesting availability, inspection report, and commercial quote for ${unit.sku} (${unit.oem} ${unit.model}, ${unit.location}).`,
              })
            }
            className="group/btn inline-flex w-full cursor-pointer items-center justify-between rounded-full border border-line bg-bg-subtle px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.06em] text-ink uppercase transition-all duration-300 hover:border-[#37B7BB] hover:bg-[#37B7BB] hover:text-[#0A0A0A]"
          >
            <span>
              {unit.availability === "available"
                ? t("Inquire About Unit", "इस यूनिट की पूछताछ")
                : t("Request Similar Pipeline", "समकक्ष विकल्प पूछें")}
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current/25">
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function IsomaxPageClient() {
  const { locale, isHindi, t } = useLocale();
  const { openPdfDrawer, openContactModal, showToast } = useOverlay();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleStatutory = filterVisible(STATUTORY_IDS);

  const handleCopy = async (id: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      showToast(
        t(`${label} copied to clipboard`, `${label} कॉपी हो गया`),
        "success"
      );
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      showToast(t("Unable to copy automatically", "कॉपी नहीं हो सका"), "warning");
    }
  };

  return (
    <main className="bg-bg text-ink">
      {/* Pure #000000 Responsive Venture Hero */}
      <section className="relative overflow-x-clip border-b border-[#1C1C20] bg-[#000000] pt-[120px] pb-[64px] md:pt-[152px] md:pb-[96px]">
        <div className="container-fluid relative">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="dm-pill group inline-flex items-center gap-2 bg-bg-elevated/70 px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase transition-colors hover:border-[#37B7BB]/50 hover:text-ink"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>{t("Overview", "मुख्य पृष्ठ")}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <VentureBadge variant="isomax">
                {t("AERB DL-101166", "AERB DL-101166")}
              </VentureBadge>
              <VentureBadge variant="neutral">ISO 13485:2016</VentureBadge>
              <VentureBadge variant="neutral">
                {ISOMAX_OVERVIEW.estDisplay[locale]}
              </VentureBadge>
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {/* Theme-aware ISOMAX Logo Swap */}
              <div className="mb-7 inline-flex items-center rounded-2xl border border-line bg-bg-elevated/80 px-4 py-2.5 backdrop-blur-md">
                <img
                  src={ISOMAX_OVERVIEW.logoLight}
                  alt="ISOMAX — Isotope Imaging Pvt. Ltd."
                  className="h-11 w-auto object-contain dark:hidden md:h-12"
                />
                <img
                  src={ISOMAX_OVERVIEW.logoDark}
                  alt="ISOMAX — Isotope Imaging Pvt. Ltd."
                  className="hidden h-11 w-auto object-contain dark:block md:h-12"
                />
              </div>

              {isHindi ? (
                <SplitTextReveal as="h1" className="text-hero text-ink">
                  {ISOMAX_OVERVIEW.taglines[0].hi}
                </SplitTextReveal>
              ) : (
                <h1 className="text-hero text-ink">
                  Nuclear medicine,{" "}
                  <span className="font-serif-accent font-normal text-[#0D9488] italic dark:text-[#37B7BB]">
                    end to end
                  </span>{" "}
                  connected.
                </h1>
              )}

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
                {ISOMAX_OVERVIEW.summary[locale]}
              </p>

              <p className="mt-4 inline-flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-ink-muted uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#37B7BB]" aria-hidden="true" />
                <span>{ISOMAX_OVERVIEW.legalName}</span>
                <span className="opacity-40">·</span>
                <span>{ISOMAX_OVERVIEW.taglines[1][locale]}</span>
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-4 lg:flex-col lg:items-end">
              <MagneticPill>
                <button
                  type="button"
                  onClick={() => openContactModal("hospital")}
                  className="group inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-[#37B7BB] px-6 py-3.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase shadow-[0_0_32px_-6px_rgba(55,183,187,0.65)] transition-all duration-300 hover:bg-[#49ccd0]"
                >
                  <span>{t("ISOMAX Inquiry Desk", "ISOMAX पूछताछ डेस्क")}</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0A0A0A]/15">
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </MagneticPill>

              <div className="flex flex-wrap gap-2 lg:justify-end">
                <button
                  type="button"
                  onClick={() => openPdfDrawer({ tab: "deck", slide: 1 })}
                  className="dm-pill inline-flex cursor-pointer items-center gap-2 bg-bg-elevated/85 px-4 py-2.5 font-mono text-[11px] tracking-[0.06em] text-ink uppercase transition-colors hover:border-[#37B7BB]/60 hover:text-[#37B7BB]"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{UI_DICT.cta.viewDeck[locale]}</span>
                </button>

                <button
                  type="button"
                  onClick={() => openPdfDrawer({ tab: "catalogues" })}
                  className="dm-pill inline-flex cursor-pointer items-center gap-2 bg-bg-elevated/85 px-4 py-2.5 font-mono text-[11px] tracking-[0.06em] text-ink uppercase transition-colors hover:border-[#37B7BB]/60 hover:text-[#37B7BB]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{UI_DICT.cta.viewCatalogues[locale]}</span>
                </button>

                <a
                  href={ISOMAX_OVERVIEW.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dm-pill inline-flex items-center gap-1.5 bg-transparent px-4 py-2.5 font-mono text-[11px] tracking-[0.06em] text-ink-muted uppercase transition-colors hover:border-line-strong hover:text-ink"
                >
                  <span>isotopeimaging.com</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Hero Visual Suite */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-[#0B1D31] shadow-[0_32px_80px_-32px_rgba(55,183,187,0.28)]">
            <ParallaxFrame className="aspect-[16/8] w-full md:aspect-[5/2]" strength={6}>
              <img
                src={ISOMAX_OVERVIEW.heroImage}
                alt={t(
                  "ISOMAX Nuclear Medicine & PET/CT Imaging Suite",
                  "ISOMAX न्यूक्लियर मेडिसिन एवं PET/CT इमेजिंग सुइट"
                )}
                className="h-full w-full object-cover"
              />
            </ParallaxFrame>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0A0A0A]/75 px-6 py-3.5 text-white/75 backdrop-blur-md">
              <span className="font-mono text-[10px] tracking-[0.1em] uppercase">
                {ISOMAX_OVERVIEW.taglines[2][locale]}
              </span>
              <a
                href="#institutions"
                className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.09em] text-[#37B7BB] uppercase hover:underline"
              >
                <Building2 className="h-3 w-3" aria-hidden="true" />
                <span>
                  {t(
                    `Browse ${TOTAL_VERIFIED_INSTITUTIONS} Verified Institutions`,
                    `${TOTAL_VERIFIED_INSTITUTIONS} सत्यापित संस्थान देखें`
                  )}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          Key Metrics Grid (7 Verified Metrics)
          ================================================================= */}
      <section className="hairline-y bg-bg-subtle/40 py-14 md:py-20">
        <div className="container-fluid">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#37B7BB]" aria-hidden="true" />
              <span>
                {t(
                  "(01) · Verified Operational Track Record",
                  "(01) · सत्यापित परिचालन रिकॉर्ड"
                )}
              </span>
            </p>
            <span className="font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase">
              {t("Source: isotopeimaging.com", "स्रोत: isotopeimaging.com")}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-7">
            {ISOMAX_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="group relative flex flex-col justify-between gap-3 bg-bg-elevated p-5 transition-colors hover:bg-bg-subtle/70 md:p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 scale-x-0 bg-[#37B7BB] transition-transform duration-300 group-hover:scale-x-100"
                />
                <span className="font-display text-3xl font-bold tracking-tight text-[#0D9488] tabular-nums dark:text-[#37B7BB] md:text-4xl">
                  {metric.value}
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">
                    {metric.label[locale]}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
                    {metric.detail[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          Certifications (4) + Statutory IDs Strip
          ================================================================= */}
      <section className="section-pad">
        <div className="container-fluid">
          <SectionHeader
            index="02"
            eyebrow={t("Regulatory Trust", "नियामक विश्वास")}
            eyebrowVariant="isomax"
            title={
              isHindi ? (
                "प्रमाणन एवं वैधानिक पहचान संख्याएँ"
              ) : (
                <>
                  Certifications &{" "}
                  <span className="font-serif-accent font-normal italic">
                    statutory
                  </span>{" "}
                  IDs
                </>
              )
            }
            lead={t(
              "Compliance is the foundation of every nuclear medicine supply, NEMA audit, scanner relocation, and source disposal engagement.",
              "प्रत्येक न्यूक्लियर मेडिसिन आपूर्ति, NEMA ऑडिट, स्कैनर रिलोकेशन और स्रोत निपटान की नींव पूर्ण नियामक अनुपालन है।"
            )}
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ISOMAX_CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="dm-card flex flex-col gap-3 rounded-3xl border border-line bg-bg-elevated/90 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#37B7BB]/55"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#37B7BB]/25 bg-[#37B7BB]/12 text-[#0D9488] dark:text-[#37B7BB]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-[#37B7BB]/25 bg-[#37B7BB]/10 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.08em] text-[#0D9488] uppercase dark:text-[#37B7BB]">
                    {UI_DICT.badges.verified[locale]}
                  </span>
                </div>
                <p className="font-mono text-xs font-medium tracking-[0.09em] text-ink uppercase">
                  {cert.code}
                </p>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {cert.name[locale]}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {cert.description[locale]}
                </p>
              </div>
            ))}
          </div>

          {/* Statutory IDs Copy Strip */}
          <div className="dm-card mt-6 rounded-3xl border border-line bg-bg-subtle/60 p-6 md:p-7">
            <p className="mb-4 font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
              {t(
                "Public Corporate & Regulatory Registrations — Click to copy",
                "सार्वजनिक कॉर्पोरेट एवं नियामक पंजीकरण — कॉपी करने हेतु क्लिक करें"
              )}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {visibleStatutory.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      handleCopy(item.id, item.code, item.label[locale])
                    }
                    className="group flex cursor-pointer flex-col items-start gap-1.5 rounded-2xl border border-line bg-bg-elevated p-4 text-left transition-all duration-300 hover:border-[#37B7BB]/55"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase">
                        {item.label[locale]}
                      </span>
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[#37B7BB]" />
                      ) : (
                        <Copy className="h-3 w-3 text-ink-muted opacity-60 transition-opacity group-hover:opacity-100" />
                      )}
                    </div>
                    <span className="font-mono text-xs font-semibold text-ink break-all">
                      {item.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6 Core Product & Service Pillars (+ PICORAD, NEMA, Gamma Probe Specs)
          ================================================================= */}
      <section className="hairline-t section-pad bg-bg-subtle/30">
        <div className="container-fluid">
          <SectionHeader
            index="03"
            eyebrow={t("End-to-End Ecosystem", "समग्र इकोसिस्टम")}
            eyebrowVariant="isomax"
            title={
              isHindi ? (
                "6 प्रमुख उत्पाद एवं सेवा स्तंभ"
              ) : (
                <>
                  6 core{" "}
                  <span className="font-serif-accent font-normal italic">
                    product & service
                  </span>{" "}
                  pillars
                </>
              )
            }
            lead={t(
              "From NIST-traceable reference sources and NEMA acceptance audits to surgical gamma probes, pre-owned scanners, and safe radioactive source disposal.",
              "NIST-ट्रेसेबल संदर्भ स्रोतों और NEMA स्वीकृति ऑडिट से लेकर सर्जिकल गामा प्रोब, प्री-ओन्ड स्कैनर और सुरक्षित स्रोत निपटान तक।"
            )}
          />

          <div className="mt-14 flex flex-col gap-12">
            {ISOMAX_PILLARS.map((pillar, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={pillar.id}
                  id={pillar.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.65, ease: BUTTER_EASE }}
                  className="dm-card rounded-3xl border border-line bg-bg-elevated/90 p-6 transition-colors duration-500 hover:border-[#37B7BB]/40 md:p-8 lg:p-10"
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className={cn("lg:col-span-5", reversed && "lg:order-2")}>
                      <div className="overflow-hidden rounded-2xl border border-line bg-bg-subtle">
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={pillar.image}
                            alt={pillar.title[locale]}
                            loading="lazy"
                            decoding="async"
                            className={cn(
                              "h-full w-full transition-transform duration-700 hover:scale-[1.03]",
                              pillar.image.endsWith(".png") &&
                                pillar.id === "relocation-commissioning"
                                ? "object-contain p-4"
                                : "object-cover"
                            )}
                          />
                        </div>
                      </div>
                    </div>

                    <div
                      className={cn(
                        "flex flex-col gap-5 lg:col-span-7",
                        reversed && "lg:order-1"
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-medium tracking-[0.12em] text-[#0D9488] uppercase dark:text-[#37B7BB]">
                          ({pillar.index})
                        </span>
                        {pillar.partner && (
                          <VentureBadge variant="neutral" dot={false}>
                            {pillar.partner}
                          </VentureBadge>
                        )}
                      </div>

                      <h3 className="text-heading text-ink">
                        {pillar.title[locale]}
                      </h3>

                      <p className="text-base leading-relaxed text-ink-muted">
                        {pillar.summary[locale]}
                      </p>

                      <ul className="grid grid-cols-1 gap-2.5 text-sm">
                        {pillar.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#37B7BB]"
                            />
                            <span className="text-ink-muted">{h[locale]}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {pillar.catalogueId && (
                          <button
                            type="button"
                            onClick={() =>
                              openPdfDrawer({
                                tab: "catalogues",
                                pdfId: pillar.catalogueId,
                              })
                            }
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#37B7BB]/35 bg-[#37B7BB]/12 px-4 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[#0D9488] uppercase transition-colors hover:bg-[#37B7BB] hover:text-[#0A0A0A] dark:text-[#37B7BB] dark:hover:text-[#0A0A0A]"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {t("Open Technical PDF", "तकनीकी PDF खोलें")}
                            </span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            openContactModal("hospital", {
                              topic: pillar.title.en,
                            })
                          }
                          className="dm-pill inline-flex cursor-pointer items-center gap-1.5 bg-transparent px-4 py-2 font-mono text-[11px] tracking-[0.06em] text-ink uppercase transition-colors hover:border-line-strong hover:bg-bg-subtle"
                        >
                          <span>{UI_DICT.cta.requestQuote[locale]}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Embedded Pillar 01: PICORAD 68-Model Table */}
                  {pillar.id === "calibration-sources" && (
                    <div className="mt-10 border-t border-line pt-8">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-mono text-xs font-medium tracking-[0.09em] text-ink uppercase">
                          {t(
                            `PICORAD Portfolio Breakdown — ${PICORAD_TOTAL_MODELS} Verified Models`,
                            `PICORAD पोर्टफ़ोलियो विवरण — ${PICORAD_TOTAL_MODELS} सत्यापित मॉडल`
                          )}
                        </h4>
                        <span className="font-mono text-[10px] tracking-[0.08em] text-[#0D9488] uppercase dark:text-[#37B7BB]">
                          NIST-Traceable · UN2910 / UN2915
                        </span>
                      </div>
                      <div className="overflow-x-auto rounded-2xl border border-line">
                        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                          <thead>
                            <tr className="border-b border-line bg-bg-subtle font-mono text-[10px] tracking-[0.08em] text-ink-muted uppercase">
                              <th className="px-4 py-3 font-medium">
                                {t("Category", "श्रेणी")}
                              </th>
                              <th className="px-4 py-3 font-medium">
                                {t("Models", "मॉडल")}
                              </th>
                              <th className="px-4 py-3 font-medium">
                                {t("Isotopes", "आइसोटोप")}
                              </th>
                              <th className="px-4 py-3 font-medium">
                                {t("Key Specification", "मुख्य विशेषता")}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-line">
                            {PICORAD_SUMMARY_TABLE.map((row) => (
                              <tr
                                key={row.id}
                                className="bg-bg-elevated transition-colors hover:bg-bg-subtle/60"
                              >
                                <td className="px-4 py-3 font-medium text-ink">
                                  {row.category[locale]}
                                </td>
                                <td className="px-4 py-3 font-mono font-semibold text-[#0D9488] tabular-nums dark:text-[#37B7BB]">
                                  {row.models}
                                </td>
                                <td className="px-4 py-3 font-mono text-xs text-ink-muted">
                                  {row.isotopes}
                                </td>
                                <td className="px-4 py-3 text-ink-muted">
                                  {row.highlights[locale]}
                                </td>
                              </tr>
                            ))}
                            <tr className="bg-bg-subtle font-semibold">
                              <td className="px-4 py-3 text-ink">
                                {t("Total Catalogued Models", "कुल मॉडल")}
                              </td>
                              <td className="px-4 py-3 font-mono text-[#0D9488] tabular-nums dark:text-[#37B7BB]">
                                {PICORAD_TOTAL_MODELS}
                              </td>
                              <td className="px-4 py-3 font-mono text-xs text-ink-muted">
                                Ge-68 · Co-57 · Cs-137 · Ba-133
                              </td>
                              <td className="px-4 py-3 text-xs font-normal text-ink-muted">
                                {t(
                                  "Istanbul factory: Sancaktepe, Turkey",
                                  "इस्तांबुल फ़ैक्टरी: Sancaktepe, तुर्की"
                                )}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Embedded Pillar 02: NEMA 9 Reference Hospital Sites */}
                  {pillar.id === "nema-testing" && (
                    <div className="mt-10 border-t border-line pt-8">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-mono text-xs font-medium tracking-[0.09em] text-ink uppercase">
                          {t(
                            `NEMA NU 1 / NU 2 Reference Hospitals (${NEMA_REFERENCE_SITES.length} Verified Sites)`,
                            `NEMA NU 1 / NU 2 संदर्भ अस्पताल (${NEMA_REFERENCE_SITES.length} सत्यापित स्थल)`
                          )}
                        </h4>
                        <span className="font-mono text-[10px] tracking-[0.08em] text-[#0D9488] uppercase dark:text-[#37B7BB]">
                          {t("100% e-LORA Acceptance", "100% e-LORA स्वीकृति")}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {NEMA_REFERENCE_SITES.map((site, i) => (
                          <div
                            key={site}
                            className="flex items-center gap-3 rounded-2xl border border-line bg-bg-subtle/70 px-4 py-3 text-sm transition-colors hover:border-[#37B7BB]/40"
                          >
                            <span className="font-mono text-[10px] text-[#0D9488] tabular-nums dark:text-[#37B7BB]">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="font-medium text-ink">{site}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Embedded Pillar 04: Crystal GAGG Art. #200103 Factory Spec Table */}
                  {pillar.id === "gamma-probe" && (
                    <div className="mt-10 border-t border-line pt-8">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-mono text-xs font-medium tracking-[0.09em] text-ink uppercase">
                          {t(
                            "Crystal GAGG:Ce Factory Specification Table (Art. #200103)",
                            "Crystal GAGG:Ce फ़ैक्टरी स्पेसिफ़िकेशन तालिका (Art. #200103)"
                          )}
                        </h4>
                        <span className="font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase">
                          Crystal Photonics GmbH · Germany
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                        {CRYSTAL_GAMMA_PROBE_SPECS.map((spec) => (
                          <div
                            key={spec.label.en}
                            className="flex flex-col gap-1 bg-bg-elevated px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                          >
                            <span className="font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase">
                              {spec.label[locale]}
                            </span>
                            <span className="text-sm font-medium text-ink sm:text-right">
                              {spec.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-dashed border-[#37B7BB]/40 bg-[#37B7BB]/10 px-4 py-3 text-xs text-ink-muted">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488] dark:text-[#37B7BB]"
                          aria-hidden="true"
                        />
                        <span>
                          {TRANSPARENCY_NOTES.gammaProbeDiscrepancy[locale]}
                        </span>
                      </div>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          Pre-Owned Live Inventory (4 Units)
          ================================================================= */}
      <section id="inventory" className="hairline-t section-pad">
        <div className="container-fluid">
          <SectionHeader
            index="04"
            eyebrow={t("Live Inventory", "लाइव इन्वेंटरी")}
            eyebrowVariant="isomax"
            title={
              isHindi ? (
                "प्री-ओन्ड PET/CT एवं SPECT सिस्टम"
              ) : (
                <>
                  Pre-owned{" "}
                  <span className="font-serif-accent font-normal italic">
                    PET/CT & SPECT
                  </span>{" "}
                  systems
                </>
              )
            }
            lead={t(
              "Quality-audited molecular imaging systems across Mumbai, Delhi NCR, Pune, and Istanbul — delivered with turnkey AERB e-LORA and NEMA commissioning support.",
              "मुंबई, दिल्ली एनसीआर, पुणे और इस्तांबुल में गुणवत्ता-ऑडिटेड मॉलिक्यूलर इमेजिंग सिस्टम — टर्नकी AERB e-LORA और NEMA कमीशनिंग सहायता सहित।"
            )}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ISOMAX_INVENTORY.map((unit) => (
              <InventoryCard key={unit.id} unit={unit} />
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          Founder's Letter + PDF Catalogue Strip (Obsidian Cinema Contrast)
          ================================================================= */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#0A0A0A] py-20 text-[#F4F4F4] md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-0 h-[420px] w-[420px] rounded-full bg-[#37B7BB]/16 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[420px] rounded-full bg-[#5363F6]/16 blur-[130px]"
        />

        <div className="container-fluid relative">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Founder's Letter */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#37B7BB] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#37B7BB]" aria-hidden="true" />
                  <span>{t("(05) · Founder's Letter", "(05) · संस्थापक का पत्र")}</span>
                </p>
                <Quote
                  className="mt-6 h-8 w-8 text-[#37B7BB]/70"
                  aria-hidden="true"
                />
                <blockquote className="mt-4 font-display text-2xl leading-snug font-medium tracking-tight text-white md:text-3xl">
                  “{ISOMAX_OVERVIEW.founderLetterQuote[locale]}”
                </blockquote>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    Sudhir Verma
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.06em] text-white/60 uppercase">
                    Founder & CEO · {ISOMAX_OVERVIEW.founderLetterSource}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openPdfDrawer({ tab: "deck", slide: 2 })}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-[11px] tracking-[0.06em] text-white uppercase transition-colors hover:border-[#37B7BB] hover:bg-[#37B7BB] hover:text-[#0A0A0A]"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {t("Read Slide 02 (Deck)", "स्लाइड 02 पढ़ें (डेक)")}
                  </span>
                </button>
              </div>
            </div>

            {/* Technical Library (5 PDFs) */}
            <div className="flex flex-col gap-4 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] tracking-[0.12em] text-white/60 uppercase">
                  {t(
                    "Technical PDF Library (5 Catalogues)",
                    "तकनीकी PDF लाइब्रेरी (5 कैटलॉग)"
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => openPdfDrawer({ tab: "deck", slide: 1 })}
                  className="cursor-pointer font-mono text-[10px] tracking-[0.08em] text-[#37B7BB] uppercase hover:underline"
                >
                  {t("Open 18-Slide Deck →", "18-स्लाइड डेक खोलें →")}
                </button>
              </div>

              <div className="flex flex-col divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/12 bg-white/[0.03] backdrop-blur-md">
                {ISOMAX_PDF_CATALOGUES.map((pdf) => (
                  <button
                    key={pdf.id}
                    type="button"
                    onClick={() =>
                      openPdfDrawer({ tab: "catalogues", pdfId: pdf.id })
                    }
                    className="group flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.07]"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <FileText
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#37B7BB]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-white">
                          {pdf.title[locale]}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] tracking-[0.05em] text-white/55 uppercase">
                          {pdf.category} · {pdf.sizeLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#37B7BB]"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          Full 53 Verified Institutions Directory
          ================================================================= */}
      <section id="institutions" className="section-pad">
        <div className="container-fluid">
          <SectionHeader
            index="06"
            eyebrow={t("Institutional Trust", "संस्थागत विश्वास")}
            eyebrowVariant="isomax"
            title={
              isHindi ? (
                `${TOTAL_VERIFIED_INSTITUTIONS} सत्यापित अस्पताल संस्थान`
              ) : (
                <>
                  {TOTAL_VERIFIED_INSTITUTIONS}{" "}
                  <span className="font-serif-accent font-normal italic">
                    verified
                  </span>{" "}
                  hospital institutions
                </>
              )
            }
            lead={t(
              "Serving corporate hospital groups, apex teaching institutions including AIIMS New Delhi & AIIMS Bhubaneshwar, and private cancer & diagnostic centres across India.",
              "AIIMS नई दिल्ली और AIIMS भुवनेश्वर सहित कॉर्पोरेट अस्पताल समूहों, शीर्ष शिक्षण संस्थानों और निजी कैंसर व डायग्नोस्टिक केंद्रों की सेवा।"
            )}
            action={
              <button
                type="button"
                onClick={() => openContactModal("hospital")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#37B7BB] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#49ccd0]"
              >
                <span>{t("Schedule Hospital Call", "अस्पताल कॉल बुक करें")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            }
          />

          <div className="mt-10">
            <HospitalDirectory defaultCategory="all" showMarquee />
          </div>
        </div>
      </section>

      <CrossVentureNav current="isomax" />
    </main>
  );
}
