"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText, registerGsapPlugins } from "@/lib/motion";
import { useLocale } from "@/context/LocaleContext";

const CREDENTIALS_ROW = [
  "AERB RSO",
  "ISO 13485:2016",
  "CE Compliant",
  "CDSCO Aligned",
] as const;

export function ManifestoChapter() {
  const { t, isHindi } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const manifestoText = isHindi
    ? "हरियाणा के एक सरकारी विद्यालय से शुरू होकर, न्यूक्लियर मेडिसिन में क्लिनिकल विश्वास, 24,000 MTPA पॉलिमर निर्माण में अनुशासन और शांति व सेवा से प्रेरित एक मानवीय मंच का निर्माण।"
    : "From a government school in Bawanikhera to dependable oncology imaging, disciplined polymer engineering, and a quiet foundation built around dignity and inner peace.";

  useEffect(() => {
    registerGsapPlugins();
    const el = textRef.current;
    const section = sectionRef.current;
    if (!el || !section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, filter: "blur(0px)" });
      return;
    }

    const split = SplitText.create(el, {
      type: isHindi ? "words" : "words,chars",
      wordsClass: "word",
      charsClass: "char",
    });

    const targets = isHindi ? split.words : split.chars;

    const tween = gsap.fromTo(
      targets,
      {
        opacity: 0.14,
        filter: "blur(8px)",
      },
      {
        opacity: 1,
        filter: "blur(0px)",
        stagger: isHindi ? 0.06 : 0.02,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          end: "center 42%",
          scrub: 0.6,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      split.revert();
    };
  }, [isHindi, manifestoText]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="section-pad bg-[#F4F4F4] text-[#0A0A0A]"
    >
      <div className="container-md">
        {/* Blur-to-Clear Split-Character Manifesto (80px desktop scale) — zero micro labels */}
        <p
          ref={textRef}
          className="dm-sub-display max-w-[1180px] text-[#0A0A0A]"
        >
          {manifestoText}
        </p>

        {/* Bottom Narrative & Credentials Row */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#C5C5C5] pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="max-w-[620px] text-[16px] leading-[1.66] text-[#3F3F46]">
              {t(
                "Trained as a biomedical engineer at DCRUST Murthal and seasoned through seven years in Molecular Imaging and CT at Toshiba and GE HealthCare—including executive programs at GE Crotonville—Sudhir Verma built ISOMAX Group around verifiable engineering rigor rather than short-term scale. Every division operates on the same standard: measurable compliance, long-horizon partnerships, and genuine respect for the people it serves.",
                "DCRUST मुरथल से बायोमेडिकल इंजीनियरिंग और Toshiba व GE HealthCare में सात वर्षों के मॉलिक्यूलर इमेजिंग एवं CT अनुभव (GE Crotonville कार्यकारी प्रशिक्षण सहित) के साथ, सुधीर वर्मा ने ISOMAX ग्रुप को अल्पकालिक विस्तार नहीं बल्कि प्रमाणिक इंजीनियरिंग अनुशासन पर खड़ा किया है।"
              )}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <span className="dm-script-accent text-[#0F3D4C]">
              {t("Precision is a form of care.", "सटीकता ही सेवा का आधार है।")}
            </span>

            <div className="flex flex-wrap gap-2">
              {CREDENTIALS_ROW.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-[#C5C5C5] bg-[#FFFFFF] px-4 py-2 text-[13px] font-medium text-[#0A0A0A]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ManifestoChapter;
