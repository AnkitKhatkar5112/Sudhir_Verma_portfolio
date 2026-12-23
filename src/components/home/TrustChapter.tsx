"use client";

import { HospitalDirectory } from "@/components/interactive/HospitalDirectory";
import { RollPill } from "@/components/home/RollPill";
import { UpNextLink } from "@/components/home/UpNextLink";
import { useLocale } from "@/context/LocaleContext";
import { TOTAL_VERIFIED_INSTITUTIONS } from "@/data/hospitals";

export function TrustChapter() {
  const { t } = useLocale();

  return (
    <section
      id="trust"
      className="relative overflow-x-clip border-t border-line bg-[#EAE6DA]/55 py-20 text-ink dark:bg-[#111013] md:py-28 lg:py-32"
    >
      <div className="container-fluid">
        {/* Digitalmakers-style Contrast Header */}
        <div className="mb-12 flex flex-col gap-6 border-b border-line pb-8 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs tracking-[0.12em] text-[#0B6E66] uppercase tabular-nums dark:text-[#37B7BB]">
                (04)
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0B6E66]/30 bg-[#37B7BB]/10 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-[#0B6E66] uppercase dark:border-[#37B7BB]/30 dark:text-[#37B7BB]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0B6E66] dark:bg-[#37B7BB]" />
                {t("Trusted by 150+ institutions", "150+ संस्थानों का विश्वास")}
              </span>
            </div>

            <h2 className="font-display text-[clamp(2rem,4.5vw,4rem)] leading-[1.04] font-bold tracking-[-0.035em] text-ink">
              {t(`${TOTAL_VERIFIED_INSTITUTIONS} named `, `${TOTAL_VERIFIED_INSTITUTIONS} नामित `)}
              <span className="font-serif-accent font-normal text-[#0B6E66] italic dark:text-[#37B7BB]">
                {t("institutions", "संस्थान")}
              </span>{" "}
              {t("verified live.", "लाइव सत्यापित।")}
            </h2>

            <p className="max-w-2xl text-base leading-relaxed text-ink-muted">
              {t(
                "Corporate hospital groups, apex medical colleges—including AIIMS New Delhi & Bhubaneshwar—and leading oncology & diagnostic centres across India.",
                "कॉर्पोरेट अस्पताल समूह, AIIMS नई दिल्ली व भुवनेश्वर जैसे शीर्ष मेडिकल कॉलेज और भारत भर के प्रमुख कैंसर एवं डायग्नोस्टिक केंद्र।"
              )}
            </p>
          </div>

          <div className="shrink-0">
            <RollPill href="/ventures/isomax#institutions" variant="ghost" size="md">
              {t(`Browse All ${TOTAL_VERIFIED_INSTITUTIONS}`, `सभी ${TOTAL_VERIFIED_INSTITUTIONS} देखें`)}
            </RollPill>
          </div>
        </div>

        <HospitalDirectory defaultCategory="corporate" compact showMarquee />

        <UpNextLink
          targetId="timeline"
          index="05"
          en="Journey & Leadership"
          hi="यात्रा एवं नेतृत्व"
        />
      </div>
    </section>
  );
}

export default TrustChapter;
