"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import { CharAnimateButton, CharAnimateText } from "@/components/ui/CharAnimateButton";

const VENTURE_LINKS = [
  { href: "/ventures/isomax", en: "ISOMAX Nuclear Medicine", hi: "ISOMAX न्यूक्लियर मेडिसिन" },
  { href: "/ventures/masterbatches", en: "ISOMAX Masterbatches", hi: "ISOMAX मास्टरबैचेज़" },
  { href: "/ventures/sip-foundation", en: "SIP Foundation", hi: "SIP फ़ाउंडेशन" },
] as const;

const DIRECTORY_LINKS = [
  { href: "/", en: "Home", hi: "मुख्य पृष्ठ" },
  { href: "/#manifesto", en: "Manifesto", hi: "दृष्टिकोण" },
  { href: "/journal", en: "Update log", hi: "अपडेट लॉग" },
  { href: "/contact", en: "Contact", hi: "संपर्क" },
] as const;

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://in.linkedin.com/in/sudhir-verma-9a946b17" },
  { label: "YouTube", href: "https://www.youtube.com/@ScienceofInnerPeace" },
  { label: "Instagram", href: "https://www.instagram.com/science.of.inner.peace" },
  { label: "WhatsApp", href: "https://wa.me/918512086086" },
] as const;

const FOOTPRINT = [
  { city: "Faridabad", note: "Head office" },
  { city: "West Delhi", note: "Registered office" },
  { city: "Pune", note: "Regional office" },
  { city: "Bhiwadi", note: "Manufacturing & QC lab" },
  { city: "Istanbul", note: "Calibration desk" },
  { city: "New Delhi", note: "SIP Foundation" },
] as const;

export function Footer() {
  const { t } = useLocale();
  const { openContactModal } = useOverlay();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="dm-footer-pad border-t border-[#1C1C20] bg-[#000000] text-[#F4F4F4]">
      <div className="container-lg">
        {/* Asymmetric 1:2 (400px / 800px) Grid — zero clock, zero micro labels */}
        <div className="dm-footer-grid">
          <div className="flex flex-col justify-between gap-12">
            <div className="flex flex-col gap-5">
              <p className="text-[34px] leading-[1.08] font-normal tracking-[-0.025em] text-[#FFFFFF]">
                Sudhir Verma
              </p>

              <p className="max-w-[340px] text-[15px] leading-[1.66] text-[#9E9EA6]">
                {t(
                  "Founder & CEO, ISOMAX Group. Founder, SIP Foundation. Biomedical Engineer & AERB-certified RSO working across India and Europe.",
                  "संस्थापक एवं सीईओ, ISOMAX ग्रुप। संस्थापक, SIP फ़ाउंडेशन। बायोमेडिकल इंजीनियर एवं AERB-प्रमाणित RSO।"
                )}
              </p>
            </div>

            <p className="border-t border-[#26262B] pt-6 text-[13px] leading-relaxed text-[#7A7A85]">
              Isotope Imaging Pvt. Ltd. · CIN U51909DL2021PTC383156
            </p>
          </div>

          <div className="flex flex-col gap-14">
            <div className="flex flex-col gap-7 border-b border-[#333333] pb-12">
              <h2 className="dm-footer-h2 text-[#FFFFFF]">
                {t(
                  "Precision ventures, quiet purpose.",
                  "सटीक उद्यम, शांत उद्देश्य।"
                )}
              </h2>
              <div className="flex flex-wrap items-center gap-3">
                <CharAnimateButton
                  variant="white"
                  size="lg"
                  onClick={() => openContactModal("hospital")}
                  icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
                >
                  {t("Start a Dialogue", "संवाद प्रारंभ करें")}
                </CharAnimateButton>

                <CharAnimateButton
                  variant="outline-dark"
                  size="lg"
                  href="https://wa.me/918512086086"
                  external
                >
                  {t("WhatsApp Direct", "व्हाट्सऐप")}
                </CharAnimateButton>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 min-[380px]:grid-cols-2 md:grid-cols-3">
              <div className="flex flex-col gap-4 min-[380px]:col-span-2 md:col-span-1">
                <h3 className="text-[14px] font-normal text-[#7A7A85]">
                  {t("Ventures", "उपक्रम")}
                </h3>
                <ul className="flex flex-col gap-3">
                  {VENTURE_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        data-button-animate-chars=""
                        className="text-[14px] text-[#D4D4D8] transition-colors hover:text-[#FFFFFF]"
                      >
                        <CharAnimateText text={t(item.en, item.hi)} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="text-[14px] font-normal text-[#7A7A85]">
                  {t("Directory", "निर्देशिका")}
                </h3>
                <ul className="flex flex-col gap-3">
                  {DIRECTORY_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        data-button-animate-chars=""
                        className="text-[14px] text-[#D4D4D8] transition-colors hover:text-[#FFFFFF]"
                      >
                        <CharAnimateText text={t(item.en, item.hi)} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="text-[14px] font-normal text-[#7A7A85]">
                  {t("Channels", "संपर्क माध्यम")}
                </h3>
                <ul className="flex flex-col gap-3">
                  {SOCIAL_LINKS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-button-animate-chars=""
                        className="inline-flex items-center gap-1.5 text-[14px] text-[#D4D4D8] transition-colors hover:text-[#FFFFFF]"
                      >
                        <CharAnimateText text={item.label} />
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#7A7A85]" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#333333] pt-8 sm:grid-cols-3">
              {FOOTPRINT.map((loc) => (
                <div key={loc.city} className="flex flex-col gap-0.5">
                  <span className="text-[14px] font-medium text-[#F4F4F4]">
                    {loc.city}
                  </span>
                  <span className="text-[13px] text-[#7A7A85]">
                    {loc.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-[#26262B] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-[#7A7A85]">
            © {new Date().getFullYear()} Sudhir Verma · Delhi–NCR, India
          </p>

          <CharAnimateButton
            variant="outline-dark"
            size="sm"
            onClick={handleBackToTop}
            icon={<ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />}
          >
            {t("Back to top", "शीर्ष पर जाएँ")}
          </CharAnimateButton>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
