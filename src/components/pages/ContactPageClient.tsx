"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import { LOCATIONS, STATUTORY_IDS } from "@/data/profile";
import { filterVisible } from "@/data/types";
import { CrossVentureNav } from "@/components/pages/CrossVentureNav";
import { CharAnimateButton, CharAnimateText } from "@/components/ui/CharAnimateButton";
import { cn } from "@/lib/cn";

const TOPIC_OPTIONS = [
  "ISOMAX Nuclear Medicine",
  "Calibration Sources",
  "NEMA QA Testing",
  "Masterbatches",
  "Speaking / Media",
  "SIP Foundation",
] as const;

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://in.linkedin.com/in/sudhir-verma-9a946b17" },
  { label: "YouTube", href: "https://www.youtube.com/@ScienceofInnerPeace" },
  { label: "Instagram", href: "https://www.instagram.com/science.of.inner.peace" },
] as const;

export function ContactPageClient() {
  const { locale, t } = useLocale();
  const { showToast } = useOverlay();

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "ISOMAX Nuclear Medicine",
  ]);
  const [details, setDetails] = useState("");
  const [hasTimeline, setHasTimeline] = useState(true);
  const [remarks, setRemarks] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const visibleLocations = filterVisible(LOCATIONS);
  const visibleStatutory = filterVisible(STATUTORY_IDS);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const buildSummary = () => {
    const lines = [
      `Name: ${fullName || "—"}`,
      `Organization: ${company || "—"}`,
      `Email: ${email || "—"}`,
      `Phone: ${phone || "—"}`,
      `Topics: ${selectedTopics.length ? selectedTopics.join(", ") : "General"}`,
      `Details: ${details || "—"}`,
      `Timeline ready: ${hasTimeline ? "Yes" : "Exploring"}`,
      remarks ? `Remarks: ${remarks}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const isMb =
      selectedTopics.length === 1 && selectedTopics[0] === "Masterbatches";
    const isSip =
      selectedTopics.length === 1 && selectedTopics[0] === "SIP Foundation";
    const waNumber = isSip ? "919305722257" : "918512086086";
    const text = encodeURIComponent(
      `Hello ${isSip ? "SIP Foundation" : isMb ? "ISOMAX Masterbatches" : "Sudhir Verma / ISOMAX"},\n\n${buildSummary()}`
    );
    window.open(`https://wa.me/${waNumber}?text=${text}`, "_blank", "noopener,noreferrer");
    showToast(t("Opening WhatsApp desk", "व्हाट्सऐप खुल रहा है"), "success");
  };

  const handleMailto = () => {
    const isMb =
      selectedTopics.length === 1 && selectedTopics[0] === "Masterbatches";
    const recipient = isMb ? "support@isomaxmb.com" : "support@isotopeimaging.com";
    const subject = encodeURIComponent(
      `Inquiry — ${selectedTopics.join(", ") || "General"}`
    );
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const copyText = async (key: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast(t(`${label} copied`, `${label} कॉपी हो गया`), "success");
      window.setTimeout(() => setCopiedKey((p) => (p === key ? null : p)), 2000);
    } catch {
      showToast(t("Unable to copy", "कॉपी नहीं हो सका"), "warning");
    }
  };

  const pillInputClass =
    "h-[56px] w-full rounded-full border border-[#26262B] bg-[#111113] px-6 text-[15px] text-[#FFFFFF] placeholder:text-[#71717A] transition-colors focus:border-[#FFFFFF] focus:outline-none sm:h-[62px]";

  return (
    <main className="min-h-screen overflow-x-clip bg-[#000000] text-[#F4F4F4]">
      {/* ================================================================
          Hero — Exact digitalmakers.nl/contact structure (pure #000000)
          ================================================================ */}
      <section className="flex min-h-[76svh] flex-col justify-end pt-[148px] pb-16 md:pt-[180px] md:pb-24">
        <div className="container-md flex flex-col gap-12">
          <div className="flex flex-col items-start gap-7">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-[#FFFFFF] px-4 py-2 text-[13px] font-medium text-[#111111]">
              <span>{t("Open for dialogue · 2026", "संवाद हेतु उपलब्ध · 2026")}</span>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#5FB875]"
              />
            </span>

            <h1 className="max-w-[820px] text-[clamp(2.75rem,6.8vw,6rem)] leading-[1.0] font-normal tracking-[-0.035em] text-[#FFFFFF]">
              {t(
                "Let's start a conversation",
                "आइए एक संवाद शुरू करें"
              )}
            </h1>
          </div>

          {/* 3-Column Bottom Strip (exact digitalmakers.nl/contact .social-cols) */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#1C1C20] pt-8 sm:grid-cols-3 sm:gap-10">
            <div className="flex flex-col gap-1.5 text-[14px]">
              <p className="text-[#71717A]">
                {t("Visit the head office", "मुख्यालय पता")}
              </p>
              <p className="font-medium text-[#FFFFFF]">DLF Industrial Area, Sector 32</p>
              <p className="font-medium text-[#FFFFFF]">Faridabad, Delhi NCR 121003</p>
              <p className="font-medium text-[#FFFFFF]">India</p>
            </div>

            <div className="flex flex-col gap-1.5 text-[14px]">
              <p className="text-[#71717A]">{t("Socials", "सोशल मीडिया")}</p>
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-button-animate-chars=""
                  className="w-fit font-medium text-[#FFFFFF] transition-opacity hover:opacity-70"
                >
                  <CharAnimateText text={item.label} />
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-1.5 text-[14px]">
              <p className="text-[#71717A]">{t("Contact details", "संपर्क विवरण")}</p>
              <a
                href="mailto:support@isotopeimaging.com"
                className="w-fit font-medium text-[#FFFFFF] transition-opacity hover:opacity-70"
              >
                support@isotopeimaging.com
              </a>
              <a
                href="mailto:support@isomaxmb.com"
                className="w-fit font-medium text-[#FFFFFF] transition-opacity hover:opacity-70"
              >
                support@isomaxmb.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          Main 2-Column Asymmetric Form Split (640px form + sticky sidebar)
          ================================================================ */}
      <section className="py-[72px] md:py-[112px]">
        <div className="container-md">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left — Capsule-Pill Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-10 lg:col-span-7"
            >
              <div className="flex flex-col gap-3">
                <h2 className="text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.15] font-normal tracking-[-0.025em] text-[#FFFFFF]">
                  {t("Want to get in touch?", "संपर्क करना चाहते हैं?")}
                </h2>
                <p className="max-w-[540px] text-[15.5px] leading-[1.65] text-[#9E9EA6]">
                  {t(
                    "Share your details and inquiry scope. Messages route straight to the right verified desk via WhatsApp or email—no third-party relays.",
                    "अपना विवरण और विषय साझा करें। आपका संदेश सीधे सही सत्यापित व्हाट्सऐप या ईमेल डेस्क तक पहुँचता है।"
                  )}
                </p>
              </div>

              {/* 2×2 Capsule Inputs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t("Full name*", "पूरा नाम*")}
                  className={pillInputClass}
                />
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t("Organization*", "संस्था / कंपनी*")}
                  className={pillInputClass}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("E-mail*", "ईमेल*")}
                  className={pillInputClass}
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t("Phone number*", "फ़ोन नंबर*")}
                  className={pillInputClass}
                />
              </div>

              {/* Pill Multi-Select Topics */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-[18px] font-medium text-[#FFFFFF]">
                    {t("Inquiry area", "विषय चुनें")}
                  </h3>
                  <p className="text-[14.5px] text-[#9E9EA6]">
                    {t(
                      "Select one or more areas you would like to discuss.",
                      "एक या अधिक संबंधित विषय चुनें।"
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {TOPIC_OPTIONS.map((topic) => {
                    const active = selectedTopics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => toggleTopic(topic)}
                        className={cn(
                          "cursor-pointer rounded-full border px-5 py-2.5 text-[14px] font-medium transition-colors duration-200",
                          active
                            ? "border-[#FFFFFF] bg-[#FFFFFF] text-[#111111]"
                            : "border-[#26262B] bg-[#111113] text-[#F4F4F4] hover:border-[#52525B]"
                        )}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Details Input */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-[18px] font-medium text-[#FFFFFF]">
                    {t("Project or inquiry details", "परियोजना या संदेश विवरण")}
                  </h3>
                  <p className="text-[14.5px] text-[#9E9EA6]">
                    {t(
                      "Briefly describe your requirement, scanner model, polymer grade, or speaking inquiry.",
                      "अपनी आवश्यकता, मॉडल, पॉलिमर ग्रेड या कार्यक्रम के बारे में संक्षेप में लिखें।"
                    )}
                  </p>
                </div>
                <input
                  type="text"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={t("Inquiry details", "विवरण लिखें")}
                  className={pillInputClass}
                />
              </div>

              {/* Timeline Radio Pills */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-[18px] font-medium text-[#FFFFFF]">
                    {t("Timeline & readiness", "समय-सीमा")}
                  </h3>
                  <p className="text-[14.5px] text-[#9E9EA6]">
                    {t(
                      "Do you already have a target timeline in mind?",
                      "क्या आपके पास कोई निर्धारित समय-सीमा है?"
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setHasTimeline(true)}
                    className={cn(
                      "cursor-pointer rounded-full border px-5 py-2.5 text-[14px] font-medium transition-colors duration-200",
                      hasTimeline
                        ? "border-[#FFFFFF] bg-[#FFFFFF] text-[#111111]"
                        : "border-[#26262B] bg-[#111113] text-[#F4F4F4] hover:border-[#52525B]"
                    )}
                  >
                    {t("Yes, I know", "हाँ, तय है")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasTimeline(false)}
                    className={cn(
                      "cursor-pointer rounded-full border px-5 py-2.5 text-[14px] font-medium transition-colors duration-200",
                      !hasTimeline
                        ? "border-[#FFFFFF] bg-[#FFFFFF] text-[#111111]"
                        : "border-[#26262B] bg-[#111113] text-[#F4F4F4] hover:border-[#52525B]"
                    )}
                  >
                    {t("Not yet", "अभी नहीं")}
                  </button>
                </div>

                <input
                  type="text"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder={t(
                    "Any timeline or location remarks (optional)",
                    "समय-सीमा या स्थान से जुड़ी टिप्पणी (वैकल्पिक)"
                  )}
                  className={pillInputClass}
                />
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <CharAnimateButton
                  type="submit"
                  variant="white"
                  size="lg"
                  icon={<MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
                >
                  {t("Start the conversation", "व्हाट्सऐप पर भेजें")}
                </CharAnimateButton>

                <CharAnimateButton
                  type="button"
                  variant="outline-dark"
                  size="lg"
                  onClick={handleMailto}
                  icon={<Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
                >
                  {t("Send email", "ईमेल भेजें")}
                </CharAnimateButton>

                <button
                  type="button"
                  onClick={() =>
                    copyText("summary", buildSummary(), t("Message", "संदेश"))
                  }
                  className="inline-flex h-14 cursor-pointer items-center gap-2 rounded-full border border-[#26262B] px-6 text-[14px] font-medium text-[#D4D4D8] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
                >
                  {copiedKey === "summary" ? (
                    <Check className="h-4 w-4 text-[#5FB875]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{copiedKey === "summary" ? t("Copied", "कॉपी हो गया") : t("Copy", "कॉपी")}</span>
                </button>
              </div>
            </form>

            {/* Right — Sticky Direct Desk Card (hidden on mobile just like digitalmakers.nl) */}
            <aside className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
              <div className="flex flex-col gap-8 rounded-[22px] border border-[#26262B] bg-[#0D0D10] p-9">
                <h2 className="text-[28px] leading-[1.2] font-normal tracking-[-0.025em] text-[#FFFFFF]">
                  {t(
                    "Or connect directly with the office desk",
                    "या सीधे कार्यालय डेस्क से जुड़ें"
                  )}
                </h2>

                <div className="flex items-center gap-3.5">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#333333] bg-[#16161A] text-[15px] font-semibold text-[#FFFFFF]">
                    SV
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-[#0D0D10] bg-[#5FB875]"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[15px] font-medium text-[#FFFFFF]">
                      Sudhir Verma
                    </span>
                    <span className="text-[13.5px] text-[#9E9EA6]">
                      Founder & CEO · ISOMAX Group
                    </span>
                  </div>
                </div>

                <CharAnimateButton
                  variant="white"
                  size="lg"
                  href="https://wa.me/918512086086"
                  external
                  className="w-full justify-between"
                  icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
                >
                  +91 85120 86086
                </CharAnimateButton>

                <div className="flex flex-col gap-3 border-t border-[#222226] pt-6 text-[14.5px]">
                  <a
                    href="mailto:support@isotopeimaging.com"
                    className="inline-flex items-center justify-between text-[#D4D4D8] transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>support@isotopeimaging.com</span>
                    <ArrowUpRight className="h-4 w-4 text-[#71717A]" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <a
                    href="mailto:support@isomaxmb.com"
                    className="inline-flex items-center justify-between text-[#D4D4D8] transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>support@isomaxmb.com</span>
                    <ArrowUpRight className="h-4 w-4 text-[#71717A]" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                  <a
                    href="tel:01294161696"
                    className="inline-flex items-center justify-between text-[#D4D4D8] transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>0129-4161696</span>
                    <ArrowUpRight className="h-4 w-4 text-[#71717A]" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ================================================================
          Verified Locations & Statutory Rows (Pure Monochrome Hairlines)
          ================================================================ */}
      <section className="border-t border-[#1C1C20] py-[88px] md:py-[112px]">
        <div className="container-md flex flex-col gap-16">
          <div className="flex flex-col gap-3">
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-normal tracking-[-0.03em] text-[#FFFFFF]">
              {t("Offices & facilities", "कार्यालय एवं इकाइयाँ")}
            </h2>
            <p className="max-w-[540px] text-[15.5px] leading-[1.65] text-[#9E9EA6]">
              {t(
                "Across Delhi–NCR, Pune, Bhiwadi, and Istanbul.",
                "दिल्ली–एनसीआर, पुणे, भिवाड़ी और इस्तांबुल में।"
              )}
            </p>
          </div>

          <div className="divide-y divide-[#1C1C20] border-y border-[#1C1C20]">
            {visibleLocations.map((loc) => {
              const copied = copiedKey === `loc-${loc.id}`;
              return (
                <div
                  key={loc.id}
                  className="grid grid-cols-1 items-center gap-4 py-6 md:grid-cols-12 md:gap-6"
                >
                  <div className="md:col-span-4">
                    <p className="text-[18px] font-medium text-[#FFFFFF]">
                      {loc.name[locale]}
                    </p>
                    <p className="text-[13.5px] text-[#71717A]">
                      {loc.city}, {loc.country}
                    </p>
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-[#9E9EA6] md:col-span-6">
                    {loc.address}
                  </p>
                  <div className="md:col-span-2 md:flex md:justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        copyText(`loc-${loc.id}`, loc.address, loc.shortLabel[locale])
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#26262B] px-4 py-2 text-[13px] text-[#D4D4D8] transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-[#5FB875]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{copied ? t("Copied", "कॉपी") : t("Copy", "कॉपी")}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Statutory identifiers — clean horizontal hairline grid */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 pt-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStatutory.map((item) => {
              const copied = copiedKey === `stat-${item.id}`;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => copyText(`stat-${item.id}`, item.code, item.label[locale])}
                  className="group flex cursor-pointer items-center justify-between gap-3 border-b border-[#1C1C20] pb-4 text-left transition-colors hover:border-[#52525B]"
                >
                  <div className="min-w-0">
                    <p className="text-[13px] text-[#71717A]">{item.label[locale]}</p>
                    <p className="truncate text-[15px] font-medium text-[#FFFFFF] tabular-nums">
                      {item.code}
                    </p>
                  </div>
                  {copied ? (
                    <Check className="h-4 w-4 shrink-0 text-[#5FB875]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-[#52525B] transition-colors group-hover:text-[#FFFFFF]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <CrossVentureNav current="contact" />
    </main>
  );
}
