"use client";

import { useLocale } from "@/context/LocaleContext";

const HOSPITAL_NETWORKS = [
  "Manipal",
  "HCG",
  "American Oncology Institute",
  "Narayana Health",
  "Aster DM",
  "BLK-Max",
  "Artemis",
  "Aditya Birla",
  "KIMS",
  "Cytecare",
  "Thyrocare NHL",
  "Medicover",
] as const;

export function TrustMarquee() {
  const { t } = useLocale();

  return (
    <section
      id="trust"
      aria-label={t("Hospital network trust marquee", "अस्पताल नेटवर्क")}
      className="border-t border-[#1C1C20] bg-[#000000] py-[72px] text-[#F4F4F4]"
    >
      {/* Pure CSS Infinite Linear Marquee (~36s linear infinite) — zero micro labels */}
      <div className="dm-logo-marquee-wrap relative w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#000000] to-transparent md:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#000000] to-transparent md:w-32"
        />

        <div className="dm-logo-marquee items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? "true" : undefined}
              className="flex shrink-0 items-center"
            >
              {HOSPITAL_NETWORKS.map((name) => (
                <div
                  key={`${dup}-${name}`}
                  className="flex items-center px-8 md:px-12"
                >
                  <span className="whitespace-nowrap text-[clamp(1.25rem,2vw,1.75rem)] font-normal tracking-[-0.02em] text-[#D4D4D8] transition-colors duration-300 hover:text-[#FFFFFF]">
                    {name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-8 h-1.5 w-1.5 rounded-full bg-[#333333] md:ml-12"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustMarquee;
