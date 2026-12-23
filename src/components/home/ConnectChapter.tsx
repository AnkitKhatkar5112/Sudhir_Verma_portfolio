"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Globe,
  MessageCircle,
  PlaySquare,
  Share2,
} from "lucide-react";
import { ContactRouter } from "@/components/interactive/ContactRouter";
import { RollPill } from "@/components/home/RollPill";
import { useLocale } from "@/context/LocaleContext";
import { SOCIAL_LINKS } from "@/data/profile";
import { SHOW_PENDING_ITEMS, filterVisible, type SocialLink } from "@/data/types";

function socialIcon(platform: SocialLink["platform"]) {
  switch (platform) {
    case "linkedin":
      return Share2;
    case "youtube":
      return PlaySquare;
    case "instagram":
      return Camera;
    case "whatsapp":
      return MessageCircle;
    default:
      return Globe;
  }
}

export function ConnectChapter() {
  const { t } = useLocale();

  const visibleSocials = filterVisible(SOCIAL_LINKS, SHOW_PENDING_ITEMS).filter(
    (s) => s.isCanonical !== false
  );

  return (
    <section
      id="connect"
      className="relative overflow-x-clip border-t border-line bg-bg py-20 text-ink md:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#5363F6]/30 to-transparent"
      />

      <div className="container-fluid relative">
        <div className="mb-12 flex flex-col gap-6 border-b border-line pb-8 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs tracking-[0.12em] text-[#3F4EE0] uppercase tabular-nums dark:text-[#9AA3FF]">
                (07)
              </span>
              <span className="rounded-full border border-line bg-bg-elevated/70 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-ink uppercase">
                {t("Direct Routing", "प्रत्यक्ष संपर्क")}
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.1rem,4.8vw,4.35rem)] leading-[1.02] font-bold tracking-[-0.035em] text-ink">
              {t("Ready to ", "बातचीत के लिए ")}
              <span className="font-serif-accent font-normal text-[#3F4EE0] italic dark:text-[#9AA3FF]">
                {t("connect?", "तैयार?")}
              </span>
            </h2>

            <p className="max-w-2xl text-base leading-relaxed text-ink-muted">
              {t(
                "Pick the right venture desk to route your inquiry directly into the verified WhatsApp or email channel—zero third-party relays.",
                "अपना संदेश सीधे सत्यापित व्हाट्सऐप या ईमेल चैनल में भेजने हेतु सही उद्यम डेस्क चुनें।"
              )}
            </p>
          </div>

          <RollPill href="/contact" variant="ghost" size="md">
            {t("All Offices & Hotlines", "सभी कार्यालय एवं संपर्क")}
          </RollPill>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Embedded Intent Router */}
          <div className="min-w-0 rounded-[2rem] border border-line bg-bg-elevated/85 p-5 sm:p-7 lg:col-span-8 lg:p-8">
            <ContactRouter compact />
          </div>

          {/* Right Rail: Availability + Venture Links + Canonical Socials */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-4">
            {/* Live Availability Card */}
            <div className="rounded-[1.75rem] border border-[#5363F6]/25 bg-linear-to-br from-[#5363F6]/[0.08] via-bg-elevated to-bg-elevated p-6">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#37B7BB] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#37B7BB]" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.09em] text-ink uppercase">
                  {t("Open for Strategic Dialogue", "रणनीतिक संवाद हेतु उपलब्ध")}
                </span>
              </div>
              <p className="mt-3 font-display text-lg font-bold text-ink">
                {t("Delhi–NCR · India → Global", "दिल्ली–एनसीआर · भारत → विश्व")}
              </p>
              <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-ink-muted">
                {t(
                  "Faridabad HQ · Bhiwadi Units I & II · Pune · New Delhi · Istanbul partner plant.",
                  "फ़रीदाबाद मुख्यालय · भिवाड़ी यूनिट I व II · पुणे · नई दिल्ली · इस्तांबुल भागीदार संयंत्र।"
                )}
              </p>
            </div>

            {/* Venture Shortcuts */}
            <div className="rounded-[1.75rem] border border-line bg-bg-elevated/80 p-6">
              <p className="font-mono text-[10px] tracking-[0.09em] text-ink-muted uppercase">
                {t("Explore Deep Dives", "विस्तृत पृष्ठ देखें")}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {[
                  {
                    href: "/ventures/isomax",
                    label: t("ISOMAX Nuclear Medicine", "ISOMAX न्यूक्लियर मेडिसिन"),
                    dot: "#37B7BB",
                  },
                  {
                    href: "/ventures/masterbatches",
                    label: t("ISOMAX Masterbatches™", "ISOMAX मास्टरबैच™"),
                    dot: "#F94A3A",
                  },
                  {
                    href: "/ventures/sip-foundation",
                    label: t("SIP Foundation", "SIP फ़ाउंडेशन"),
                    dot: "#F8CB47",
                  },
                  {
                    href: "/journal",
                    label: t("2025–2026 Update Log", "2025–2026 अपडेट लॉग"),
                    dot: "#5363F6",
                  },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-bg-subtle/40 px-4 py-3 text-sm font-medium text-ink transition-all duration-300 hover:border-line-strong hover:bg-bg-subtle"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.dot }}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* Canonical Verified Socials */}
            <div className="rounded-[1.75rem] border border-line bg-bg-elevated/80 p-6">
              <p className="font-mono text-[10px] tracking-[0.09em] text-ink-muted uppercase">
                {t("Verified Channels", "सत्यापित आधिकारिक चैनल")}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {visibleSocials.map((link) => {
                  const Icon = socialIcon(link.platform);
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-subtle/50 px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-[#5363F6]/50 hover:bg-bg-subtle"
                    >
                      <Icon className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                      <span>{t(link.label.en, link.label.hi)}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConnectChapter;
