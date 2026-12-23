"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import { CharAnimateText } from "@/components/ui/CharAnimateButton";
import { cn } from "@/lib/cn";

const TOP_LINKS = [
  { href: "/#manifesto", en: "Manifesto", hi: "दृष्टिकोण" },
  { href: "/#ventures", en: "Ventures", hi: "उपक्रम", sup: "3" },
  { href: "/#updates", en: "Updates", hi: "अपडेट" },
  { href: "/contact", en: "Contact", hi: "संपर्क" },
] as const;

const DRAWER_LINKS = [
  { href: "/", en: "Home", hi: "मुख्य पृष्ठ" },
  { href: "/#manifesto", en: "Manifesto", hi: "दृष्टिकोण" },
  { href: "/#ventures", en: "Ventures", hi: "उपक्रम", sup: "3" },
  { href: "/#updates", en: "Updates", hi: "अपडेट" },
  { href: "/contact", en: "Contact", hi: "संपर्क" },
] as const;

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://in.linkedin.com/in/sudhir-verma-9a946b17" },
  { label: "YouTube", href: "https://www.youtube.com/@ScienceofInnerPeace" },
  { label: "Instagram", href: "https://www.instagram.com/science.of.inner.peace" },
  { label: "WhatsApp", href: "https://wa.me/918512086086" },
] as const;

function BrandMark() {
  return (
    <span className="inline-flex flex-col leading-none select-none">
      <span
        className="inline-block w-fit rounded-[5px] bg-[#FFFFFF] px-1.5 py-[3px] text-[10px] font-bold tracking-[0.04em] text-[#000000] uppercase"
        style={{ transform: "rotate(-4deg) translateY(1px)" }}
      >
        Sudhir
      </span>
      <span className="text-[19px] font-bold tracking-[-0.04em] text-[#FFFFFF] uppercase">
        Verma
      </span>
    </span>
  );
}

export function FloatingPillNav() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLocale();
  const { openContactModal } = useOverlay();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Fixed Top-Left Brand Lockup (mix-blend-difference stays crisp on dark & light!) */}
      <Link
        href="/"
        aria-label="Sudhir Verma Home"
        className="fixed top-5 left-5 z-[75] mix-blend-difference transition-opacity duration-300 hover:opacity-80 md:top-6 md:left-10"
      >
        <BrandMark />
      </Link>

      {/* Transparent Static Top-Right Nav Links (no fill, no border, no blur, no pill) */}
      <header
        aria-label={t("Primary navigation", "मुख्य नेविगेशन")}
        className="pointer-events-none absolute inset-x-0 top-0 z-[70]"
      >
        <nav className="flex h-[98px] items-center justify-end px-5 md:px-10">
          <ul className="pointer-events-auto hidden items-center gap-7 lg:flex">
            {TOP_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-button-animate-chars=""
                  className="inline-flex items-start text-[14px] font-semibold tracking-[-0.01em] text-[#FFFFFF] transition-opacity hover:opacity-90"
                >
                  <CharAnimateText text={t(item.en, item.hi)} />
                  {"sup" in item && item.sup && (
                    <sup className="ml-0.5 text-[10px] font-medium text-[#9E9EA6]">
                      {item.sup}
                    </sup>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Scrolled Floating 72×72 Solid White Circular Menu Trigger (digitalmakers.nl exact spec) */}
      <button
        type="button"
        onClick={() => setDrawerOpen((prev) => !prev)}
        aria-label={
          drawerOpen
            ? t("Close menu", "मेनू बंद करें")
            : t("Open menu", "मेनू खोलें")
        }
        aria-expanded={drawerOpen}
        aria-controls="dm-slide-drawer"
        className={cn(
          "fixed top-3 right-5 z-[95] flex h-[60px] w-[60px] cursor-pointer items-center justify-center rounded-full border border-[#E4E4E7] bg-[#FFFFFF] text-[#111111] shadow-[0_8px_28px_rgba(0,0,0,0.22)] transition-transform duration-500 ease-[var(--ease-osmo)] hover:scale-[1.04] sm:h-[72px] sm:w-[72px] md:top-6 md:right-6",
          drawerOpen || scrolled
            ? "pointer-events-auto scale-100"
            : "pointer-events-none scale-100 lg:pointer-events-none lg:scale-0"
        )}
      >
        <span className="relative flex h-[14px] w-[20px] items-center justify-center" aria-hidden="true">
          <span
            className={cn(
              "absolute h-[1.5px] w-full bg-[#111111] transition-transform duration-300 ease-[var(--ease-osmo)]",
              drawerOpen ? "translate-y-0 rotate-45" : "-translate-y-[4px] rotate-0"
            )}
          />
          <span
            className={cn(
              "absolute h-[1.5px] w-full bg-[#111111] transition-transform duration-300 ease-[var(--ease-osmo)]",
              drawerOpen ? "translate-y-0 -rotate-45" : "translate-y-[4px] rotate-0"
            )}
          />
        </span>
      </button>

      {/* Dark Backdrop Overlay */}
      <div
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
        className={cn(
          "fixed inset-0 z-[80] bg-black/65 transition-opacity duration-500 ease-[var(--ease-osmo)]",
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      />

      {/* Solid White Slide-Over Drawer (55% desktop width, digitalmakers.nl exact layout) */}
      <aside
        id="dm-slide-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t("Site menu", "साइट मेनू")}
        data-lenis-prevent
        className={cn(
          "fixed inset-y-0 right-0 z-[85] flex w-full flex-col justify-between overflow-y-auto bg-[#FFFFFF] px-7 pt-10 pb-10 text-[#111111] transition-transform duration-500 ease-[var(--ease-osmo)] md:px-14 lg:w-[55vw] lg:max-w-[780px]",
          drawerOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Top Row inside Drawer (no clock) */}
        <div className="flex h-[52px] items-center">
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "hi" : "en")}
            className="cursor-pointer rounded-full border border-[#E4E4E7] px-4 py-1.5 text-[13px] font-medium text-[#111111] transition-colors hover:border-[#111111]"
          >
            {locale === "en" ? "हिन्दी" : "English"}
          </button>
        </div>

        {/* 2-Column Nav Grid: Left Social media / Right Menu */}
        <div className="my-auto grid grid-cols-1 gap-12 py-10 sm:grid-cols-12 sm:gap-8">
          <div className="order-2 flex flex-col gap-5 sm:order-1 sm:col-span-4">
            <p className="text-[14px] font-normal text-[#71717A]">
              {t("Social media", "सोशल मीडिया")}
            </p>
            <ul className="flex flex-col gap-4">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-button-animate-chars=""
                    className="text-[15px] font-medium text-[#111111] transition-opacity hover:opacity-65"
                  >
                    <CharAnimateText text={social.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 flex flex-col gap-5 sm:order-2 sm:col-span-8">
            <p className="text-[14px] font-normal text-[#71717A]">
              {t("Menu", "मेनू")}
            </p>
            <ul className="flex flex-col gap-1">
              {DRAWER_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      data-button-animate-chars=""
                      className={cn(
                        "inline-flex items-start text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.22] font-normal tracking-[-0.03em] transition-colors",
                        active
                          ? "text-[#0F3D4C]"
                          : "text-[#111111] hover:text-[#52525B]"
                      )}
                    >
                      <CharAnimateText text={t(item.en, item.hi)} />
                      {"sup" in item && item.sup && (
                        <sup className="ml-1 mt-2 text-[16px] font-normal text-[#71717A]">
                          {item.sup}
                        </sup>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Contact Row */}
        <div className="flex flex-col gap-3 border-t border-[#E4E4E7] pt-6">
          <p className="text-[14px] font-normal text-[#71717A]">
            {t("Get in touch", "संपर्क करें")}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="mailto:support@isotopeimaging.com"
              className="text-[15px] font-medium text-[#111111] transition-opacity hover:opacity-65"
            >
              support@isotopeimaging.com
            </a>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                openContactModal("hospital");
              }}
              data-button-animate-chars=""
              className="cursor-pointer text-[15px] font-medium text-[#111111] underline underline-offset-4 transition-opacity hover:opacity-65"
            >
              <CharAnimateText text={t("Start a conversation", "संवाद प्रारंभ करें")} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default FloatingPillNav;
