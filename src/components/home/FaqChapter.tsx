"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { PORTFOLIO_FAQS } from "@/lib/seo";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/cn";

export function FaqChapter() {
  const { t } = useLocale();
  const [openId, setOpenId] = useState<string>(PORTFOLIO_FAQS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#DCDCDC] bg-[#F4F4F4] py-14 text-[#0A0A0A] sm:py-20 md:py-[96px]"
    >
      <div className="container-sm">
        <div className="mb-8 flex flex-col items-center gap-2 text-center md:mb-12 md:gap-3">
          <h2
            id="faq-heading"
            className="text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-[#0A0A0A] sm:text-[2.75rem] md:text-[3.5rem]"
          >
            {t("Key facts", "मुख्य जानकारी")}
          </h2>
          <p className="max-w-[520px] text-[14px] leading-[1.6] text-[#52525B] sm:text-[15.5px]">
            {t(
              "Direct answers covering Sudhir Verma, ISOMAX Group, authorizations, and official contact desks.",
              "सुधीर वर्मा, ISOMAX ग्रुप, प्रमाणन और आधिकारिक संपर्क माध्यमों के सीधे उत्तर।"
            )}
          </p>
        </div>

        <div className="border-t border-[#C5C5C5]">
          {PORTFOLIO_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            return (
              <div key={faq.id} className="border-b border-[#C5C5C5]">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#0F3D4C] sm:py-5"
                >
                  <span className="text-[15px] leading-[1.35] font-medium tracking-[-0.015em] text-[#0A0A0A] sm:text-[17px] md:text-[18px]">
                    {t(faq.question, faq.questionHi)}
                  </span>
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C5C5C5] text-[#0A0A0A] transition-transform duration-300 ease-[var(--ease-osmo)] sm:h-8 sm:w-8",
                      isOpen && "rotate-45 border-[#0A0A0A] bg-[#0A0A0A] text-[#FFFFFF]"
                    )}
                    aria-hidden="true"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  className={cn(
                    "grid transition-all duration-350 ease-[var(--ease-osmo)]",
                    isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[740px] text-[13.5px] leading-[1.64] text-[#3F3F46] sm:text-[15px]">
                      {t(faq.answer, faq.answerHi)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqChapter;
