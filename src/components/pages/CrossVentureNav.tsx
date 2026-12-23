"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { CharAnimateButton } from "@/components/ui/CharAnimateButton";
import { cn } from "@/lib/cn";

export type VentureRouteKey =
  | "isomax"
  | "masterbatches"
  | "sip"
  | "journal"
  | "contact";

interface NavItem {
  key: VentureRouteKey;
  href: string;
  labelEn: string;
  labelHi: string;
}

const ITEMS: NavItem[] = [
  {
    key: "isomax",
    href: "/ventures/isomax",
    labelEn: "ISOMAX Nuclear Medicine",
    labelHi: "ISOMAX न्यूक्लियर मेडिसिन",
  },
  {
    key: "masterbatches",
    href: "/ventures/masterbatches",
    labelEn: "ISOMAX Masterbatches",
    labelHi: "ISOMAX मास्टरबैचेज़",
  },
  {
    key: "sip",
    href: "/ventures/sip-foundation",
    labelEn: "SIP Foundation",
    labelHi: "SIP फ़ाउंडेशन",
  },
  {
    key: "journal",
    href: "/journal",
    labelEn: "Update log",
    labelHi: "अपडेट लॉग",
  },
  {
    key: "contact",
    href: "/contact",
    labelEn: "Contact",
    labelHi: "संपर्क",
  },
];

export interface CrossVentureNavProps {
  current: VentureRouteKey;
  className?: string;
}

export function CrossVentureNav({ current, className }: CrossVentureNavProps) {
  const { t } = useLocale();
  const nextItems = ITEMS.filter((item) => item.key !== current).slice(0, 3);

  return (
    <section
      aria-label={t("Explore more pages", "अन्य पृष्ठ देखें")}
      className={cn(
        "border-t border-[#1C1C20] bg-[#000000] py-[88px] md:py-[112px]",
        className
      )}
    >
      <div className="container-md">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[clamp(1.8rem,3.4vw,2.75rem)] leading-[1.1] font-normal tracking-[-0.025em] text-[#FFFFFF]">
            {t("Across the portfolio", "अन्य विभाग देखें")}
          </h2>

          <CharAnimateButton
            variant="outline-dark"
            size="md"
            href="/"
            icon={<ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
          >
            {t("Back to home", "मुख्य पृष्ठ")}
          </CharAnimateButton>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {nextItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="group flex items-center justify-between gap-4 rounded-[20px] border border-[#1E1E22] bg-[#0D0D10] p-7 transition-colors duration-300 hover:border-[#52525B]"
            >
              <span className="text-[20px] leading-snug font-medium tracking-[-0.015em] text-[#FFFFFF]">
                {t(item.labelEn, item.labelHi)}
              </span>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[#71717A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FFFFFF]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
