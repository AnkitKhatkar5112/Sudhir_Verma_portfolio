"use client";

import { useId, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  Copy,
  Factory,
  HeartHandshake,
  Mail,
  MessageCircle,
  Mic,
  Stethoscope,
} from "lucide-react";
import { UI_DICT } from "@/data/i18n";
import { useLocale } from "@/context/LocaleContext";
import { useOverlay } from "@/context/OverlayContext";
import {
  buildInquirySummary,
  buildIntentWhatsAppUrl,
  getWhatsAppDisplayForIntent,
  type ContactIntent,
  type ContactMessageFields,
} from "@/lib/whatsapp";
import {
  buildIntentMailtoUrl,
  getCcForIntent,
  getEmailForIntent,
} from "@/lib/mailto";
import { cn } from "@/lib/cn";

export interface ContactRouterProps {
  defaultIntent?: ContactIntent;
  prefillSubject?: string;
  prefillMessage?: string;
  prefillGradeCode?: string;
  prefillBatchKg?: number;
  prefillLdrPercent?: number;
  compact?: boolean;
  surface?: "auto" | "cinema";
  className?: string;
  onIntentChange?: (intent: ContactIntent) => void;
}

const BUTTER_EASE: [number, number, number, number] = [0.2, 0.715, 0.205, 0.99];

interface IntentMeta {
  id: ContactIntent;
  icon: typeof Stethoscope;
  chipActiveAuto: string;
  chipActiveCinema: string;
  accentTextAuto: string;
  accentTextCinema: string;
  badgeBorderAuto: string;
  badgeBorderCinema: string;
  buttonBgAuto: string;
  shortLabelEn: string;
  shortLabelHi: string;
}

const INTENT_META: IntentMeta[] = [
  {
    id: "hospital",
    icon: Stethoscope,
    chipActiveAuto:
      "border-[#0B6E66] bg-accent-isomax-soft text-[#0B6E66] shadow-[0_0_0_1px_#0B6E66] dark:border-[#2DD4BF] dark:text-[#37B7BB] dark:shadow-[0_0_0_1px_#2DD4BF]",
    chipActiveCinema:
      "border-[#2DD4BF] bg-[#2DD4BF]/14 text-[#2DD4BF] shadow-[0_0_0_1px_#2DD4BF]",
    accentTextAuto: "text-[#0B6E66] dark:text-[#37B7BB]",
    accentTextCinema: "text-[#2DD4BF]",
    badgeBorderAuto: "border-accent-isomax/30 bg-accent-isomax-soft/60",
    badgeBorderCinema: "border-[#2DD4BF]/30 bg-[#2DD4BF]/10",
    buttonBgAuto: "bg-[#0B6E66] text-white hover:bg-[#095952]",
    shortLabelEn: "Hospital / NM",
    shortLabelHi: "अस्पताल / NM",
  },
  {
    id: "polymer",
    icon: Factory,
    chipActiveAuto:
      "border-[#C2410C] bg-accent-mb-soft text-[#B83200] shadow-[0_0_0_1px_#C2410C] dark:border-[#FF7433] dark:text-[#FF7433] dark:shadow-[0_0_0_1px_#FF7433]",
    chipActiveCinema:
      "border-[#FF7433] bg-[#FF7433]/14 text-[#FF7433] shadow-[0_0_0_1px_#FF7433]",
    accentTextAuto: "text-[#B83200] dark:text-[#FF7433]",
    accentTextCinema: "text-[#FF7433]",
    badgeBorderAuto: "border-accent-mb/30 bg-accent-mb-soft/60",
    badgeBorderCinema: "border-[#FF7433]/30 bg-[#FF7433]/10",
    buttonBgAuto: "bg-[#C2410C] text-white hover:bg-[#9A3412]",
    shortLabelEn: "Polymer / RFQ",
    shortLabelHi: "पॉलिमर / RFQ",
  },
  {
    id: "speaking",
    icon: Mic,
    chipActiveAuto:
      "border-ink bg-ink text-bg shadow-[0_0_0_1px_var(--ink)]",
    chipActiveCinema:
      "border-white bg-white text-[#070a14] shadow-[0_0_0_1px_#ffffff]",
    accentTextAuto: "text-ink",
    accentTextCinema: "text-ink-cinema",
    badgeBorderAuto: "border-line-strong bg-bg-subtle",
    badgeBorderCinema: "border-white/25 bg-white/[0.08]",
    buttonBgAuto: "bg-ink text-bg hover:opacity-90",
    shortLabelEn: "Speaking / Media",
    shortLabelHi: "वक्ता / मीडिया",
  },
  {
    id: "sip",
    icon: HeartHandshake,
    chipActiveAuto:
      "border-[#8F5E0A] bg-accent-sip-soft text-[#7A4F08] shadow-[0_0_0_1px_#8F5E0A] dark:border-[#F6C96E] dark:text-[#F6C96E] dark:shadow-[0_0_0_1px_#F6C96E]",
    chipActiveCinema:
      "border-[#F6C96E] bg-[#F6C96E]/14 text-[#F6C96E] shadow-[0_0_0_1px_#F6C96E]",
    accentTextAuto: "text-[#7A4F08] dark:text-[#F6C96E]",
    accentTextCinema: "text-[#F6C96E]",
    badgeBorderAuto: "border-accent-sip/35 bg-accent-sip-soft/60",
    badgeBorderCinema: "border-[#F6C96E]/35 bg-[#F6C96E]/10",
    buttonBgAuto: "bg-[#8F5E0A] text-white hover:bg-[#734A08]",
    shortLabelEn: "SIP / Seva",
    shortLabelHi: "SIP / सेवा",
  },
];

function isValidEmailMaybe(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

function isValidPhoneMaybe(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (!/^\+?[\d\s\-()]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function ContactRouter({
  defaultIntent = "hospital",
  prefillSubject = "",
  prefillMessage = "",
  prefillGradeCode,
  prefillBatchKg,
  prefillLdrPercent,
  compact = false,
  surface = "auto",
  className,
  onIntentChange,
}: ContactRouterProps) {
  const { t } = useLocale();
  const { showToast } = useOverlay();
  const formId = useId();
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const contactInputRef = useRef<HTMLInputElement | null>(null);

  const isCinema = surface === "cinema";

  const [intent, setIntent] = useState<ContactIntent>(defaultIntent);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState(prefillSubject);
  const [message, setMessage] = useState(prefillMessage);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeMeta = useMemo(
    () => INTENT_META.find((m) => m.id === intent) ?? INTENT_META[0],
    [intent]
  );

  const routingEmail = getEmailForIntent(intent);
  const routingCc = getCcForIntent(intent);
  const routingWhatsApp = getWhatsAppDisplayForIntent(intent);

  const intentCopy = UI_DICT.contactIntents[intent];

  const handleSelectIntent = (next: ContactIntent) => {
    setIntent(next);
    setErrorMsg(null);
    onIntentChange?.(next);
  };

  const buildFields = (): ContactMessageFields => {
    const rawContact = contact.trim();
    const looksLikeEmail = rawContact.includes("@");
    return {
      name: name.trim() || undefined,
      organization: organization.trim() || undefined,
      email: looksLikeEmail ? rawContact : undefined,
      phone: !looksLikeEmail && rawContact ? rawContact : undefined,
      topic: topic.trim() || undefined,
      message: message.trim() || undefined,
      gradeCode: intent === "polymer" ? prefillGradeCode : undefined,
      batchKg: intent === "polymer" ? prefillBatchKg : undefined,
      ldrPercent: intent === "polymer" ? prefillLdrPercent : undefined,
    };
  };

  const validateForAction = (): boolean => {
    if (!message.trim() && !topic.trim() && !prefillGradeCode) {
      setErrorMsg(
        t(
          "Please add a subject or brief message before sending.",
          "भेजने से पहले कृपया विषय या संक्षिप्त संदेश लिखें।"
        )
      );
      messageRef.current?.focus();
      return false;
    }

    const rawContact = contact.trim();
    if (rawContact) {
      if (rawContact.includes("@")) {
        if (!isValidEmailMaybe(rawContact)) {
          setErrorMsg(
            t(
              "Please enter a valid email address or phone number.",
              "कृपया सही ईमेल पता या फ़ोन नंबर दर्ज करें।"
            )
          );
          contactInputRef.current?.focus();
          return false;
        }
      } else if (!isValidPhoneMaybe(rawContact)) {
        setErrorMsg(
          t(
            "Please enter a valid phone number (7–15 digits) or email address.",
            "कृपया सही फ़ोन नंबर (7–15 अंक) या ईमेल पता दर्ज करें।"
          )
        );
        contactInputRef.current?.focus();
        return false;
      }
    }

    setErrorMsg(null);
    return true;
  };

  const handleWhatsApp = () => {
    if (!validateForAction()) return;
    const url = buildIntentWhatsAppUrl(intent, buildFields());
    window.open(url, "_blank", "noopener,noreferrer");
    showToast(
      t(
        `Opening WhatsApp desk (${routingWhatsApp})`,
        `व्हाट्सऐप डेस्क खुल रहा है (${routingWhatsApp})`
      ),
      "success"
    );
  };

  const handleMailto = () => {
    if (!validateForAction()) return;
    const url = buildIntentMailtoUrl(intent, buildFields());
    window.location.href = url;
    showToast(
      t(
        `Opening email client to ${routingEmail}`,
        `${routingEmail} हेतु ईमेल ऐप खुल रहा है`
      ),
      "info"
    );
  };

  const handleCopy = async () => {
    if (!validateForAction()) return;
    const summary = buildInquirySummary(intent, buildFields());
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(summary);
      } else {
        const helper = document.createElement("textarea");
        helper.value = summary;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
      showToast(
        t(
          "Inquiry message copied to clipboard.",
          "संदेश क्लिपबोर्ड पर कॉपी हो गया।"
        ),
        "success"
      );
    } catch {
      showToast(
        t(
          "Could not copy automatically. Please copy manually.",
          "स्वचालित कॉपी संभव नहीं हुई। कृपया मैन्युअल रूप से कॉपी करें।"
        ),
        "error"
      );
    }
  };

  const inputBase = cn(
    "w-full rounded-xl border px-3.5 text-sm transition-colors focus:outline-none",
    compact ? "h-10" : "h-11",
    isCinema
      ? "border-line-cinema bg-white/[0.04] text-ink-cinema placeholder:text-ink-cinema-muted/60 focus:border-white/45"
      : "border-line bg-bg text-ink placeholder:text-ink-muted/65 focus:border-ink"
  );

  const labelBase = cn(
    "mb-1.5 block font-mono text-[10px] tracking-[0.08em] uppercase",
    isCinema ? "text-ink-cinema-muted" : "text-ink-muted"
  );

  return (
    <div
      className={cn(
        "rounded-2xl border",
        compact ? "p-4 sm:p-5" : "p-5 sm:p-7",
        isCinema
          ? "border-line-cinema bg-white/[0.02] text-ink-cinema"
          : "border-line bg-bg-elevated text-ink",
        className
      )}
    >
      {/* Intent Selector Chips */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className={labelBase}>
            {t("1. Route Your Inquiry", "1. सही डेस्क चुनें")}
          </span>
          {prefillGradeCode && intent === "polymer" && (
            <span className="rounded-full border border-accent-mb/35 bg-accent-mb-soft px-2.5 py-0.5 font-mono text-[10px] text-[#B83200] dark:text-[#FF7433]">
              {prefillGradeCode}
              {prefillBatchKg ? ` · ${prefillBatchKg} kg` : ""}
              {prefillLdrPercent ? ` · ${prefillLdrPercent}%` : ""}
            </span>
          )}
        </div>

        <div
          role="radiogroup"
          aria-label={t("Inquiry intent", "पूछताछ का विषय")}
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {INTENT_META.map((item) => {
            const active = intent === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => handleSelectIntent(item.id)}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-all duration-200 ease-[var(--ease-butter)]",
                  active
                    ? isCinema
                      ? item.chipActiveCinema
                      : item.chipActiveAuto
                    : isCinema
                      ? "border-line-cinema bg-white/[0.03] text-ink-cinema-muted hover:border-white/25 hover:text-ink-cinema"
                      : "border-line bg-bg text-ink-muted hover:border-line-strong hover:text-ink"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {t(item.shortLabelEn, item.shortLabelHi)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Routing Destination Card */}
        <motion.div
          key={intent}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: BUTTER_EASE }}
          className={cn(
            "flex flex-col gap-2.5 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:justify-between",
            isCinema
              ? activeMeta.badgeBorderCinema
              : activeMeta.badgeBorderAuto
          )}
        >
          <div className="min-w-0 space-y-0.5">
            <p
              className={cn(
                "text-xs font-semibold",
                isCinema
                  ? activeMeta.accentTextCinema
                  : activeMeta.accentTextAuto
              )}
            >
              {t(intentCopy.title.en, intentCopy.title.hi)}
            </p>
            <p
              className={cn(
                "text-[11px] leading-relaxed",
                isCinema ? "text-ink-cinema-muted" : "text-ink-muted"
              )}
            >
              {t(intentCopy.description.en, intentCopy.description.hi)}
            </p>
            {intent === "sip" && (
              <p
                className={cn(
                  "text-[10px] leading-snug opacity-95",
                  isCinema
                    ? "text-[#F6C96E]"
                    : "text-[#7A4F08] dark:text-[#F6C96E]"
                )}
              >
                {t(
                  "Note: sipfoundation.org publishes no public email; email routes via the office fallback.",
                  "सूचना: sipfoundation.org पर सार्वजनिक ईमेल सूचीबद्ध नहीं है; ईमेल कार्यालय फ़ॉलबैक पर जाता है।"
                )}
              </p>
            )}
          </div>

          <div
            className={cn(
              "flex shrink-0 flex-col gap-1 font-mono text-[11px]",
              isCinema ? "text-ink-cinema" : "text-ink"
            )}
          >
            <a
              href={`mailto:${routingEmail}`}
              className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-75"
            >
              <Mail className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
              <span>{routingEmail}</span>
            </a>
            {routingCc && (
              <span
                className={cn(
                  "pl-4.5 text-[10px]",
                  isCinema ? "text-ink-cinema-muted" : "text-ink-muted"
                )}
              >
                CC: {routingCc}
              </span>
            )}
            <a
              href={`https://wa.me/${routingWhatsApp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-75"
            >
              <MessageCircle
                className="h-3 w-3 shrink-0 opacity-70"
                aria-hidden="true"
              />
              <span>{routingWhatsApp}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Form Fields */}
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          handleWhatsApp();
        }}
        className={cn(compact ? "mt-4 space-y-3" : "mt-6 space-y-4")}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-name`} className={labelBase}>
              {t(UI_DICT.contactForm.name.en, UI_DICT.contactForm.name.hi)}
            </label>
            <input
              id={`${formId}-name`}
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t(
                UI_DICT.contactForm.namePlaceholder.en,
                UI_DICT.contactForm.namePlaceholder.hi
              )}
              className={inputBase}
            />
          </div>

          <div>
            <label htmlFor={`${formId}-org`} className={labelBase}>
              {t(
                UI_DICT.contactForm.organization.en,
                UI_DICT.contactForm.organization.hi
              )}
            </label>
            <input
              id={`${formId}-org`}
              type="text"
              autoComplete="organization"
              value={organization}
              onChange={(event) => setOrganization(event.target.value)}
              placeholder={t(
                UI_DICT.contactForm.orgPlaceholder.en,
                UI_DICT.contactForm.orgPlaceholder.hi
              )}
              className={inputBase}
            />
          </div>

          <div>
            <label htmlFor={`${formId}-contact`} className={labelBase}>
              {t("Email / Phone", "ईमेल / फ़ोन")}
            </label>
            <input
              ref={contactInputRef}
              id={`${formId}-contact`}
              type="text"
              value={contact}
              onChange={(event) => {
                setContact(event.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder={t(
                "name@organization.com or +91…",
                "name@organization.com या +91…"
              )}
              className={inputBase}
            />
          </div>

          <div>
            <label htmlFor={`${formId}-topic`} className={labelBase}>
              {t(UI_DICT.contactForm.topic.en, UI_DICT.contactForm.topic.hi)}
            </label>
            <input
              id={`${formId}-topic`}
              type="text"
              value={topic}
              onChange={(event) => {
                setTopic(event.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder={t(
                "Model, grade code, or event…",
                "मॉडल, ग्रेड कोड या कार्यक्रम…"
              )}
              className={inputBase}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${formId}-message`} className={labelBase}>
            {t(UI_DICT.contactForm.message.en, UI_DICT.contactForm.message.hi)}
          </label>
          <textarea
            ref={messageRef}
            id={`${formId}-message`}
            rows={compact ? 3 : 4}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder={t(
              UI_DICT.contactForm.messagePlaceholder.en,
              UI_DICT.contactForm.messagePlaceholder.hi
            )}
            className={cn(
              "w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed transition-colors focus:outline-none",
              isCinema
                ? "border-line-cinema bg-white/[0.04] text-ink-cinema placeholder:text-ink-cinema-muted/60 focus:border-white/45"
                : "border-line bg-bg text-ink placeholder:text-ink-muted/65 focus:border-ink"
            )}
          />
        </div>

        {/* Inline Validation Alert */}
        {errorMsg && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-700 dark:text-amber-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* 3 Instant Client-Side Actions */}
        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="submit"
            className={cn(
              "inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-200 sm:flex-none sm:text-[13px]",
              isCinema
                ? "bg-[#25D366] text-[#04140b] hover:opacity-90"
                : activeMeta.buttonBgAuto
            )}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t(
              UI_DICT.cta.sendWhatsApp.en,
              UI_DICT.cta.sendWhatsApp.hi
            )}
          </button>

          <button
            type="button"
            onClick={handleMailto}
            className={cn(
              "inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border px-5 text-xs font-medium whitespace-nowrap transition-colors sm:flex-none sm:text-[13px]",
              isCinema
                ? "border-line-cinema bg-white/[0.06] text-ink-cinema hover:bg-white/[0.14]"
                : "border-line-strong bg-bg text-ink hover:bg-bg-subtle"
            )}
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t("Open Email Client", "ईमेल ऐप खोलें")}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              "inline-flex h-11 items-center justify-center gap-2 rounded-full border px-4 text-xs font-medium whitespace-nowrap transition-colors sm:text-[13px]",
              isCinema
                ? "border-line-cinema bg-transparent text-ink-cinema-muted hover:border-white/30 hover:text-ink-cinema"
                : "border-line bg-transparent text-ink-muted hover:border-line-strong hover:text-ink"
            )}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                {t("Copied", "कॉपी हो गया")}
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                {t("Copy Message", "संदेश कॉपी करें")}
              </>
            )}
          </button>
        </div>

        <p
          className={cn(
            "text-[11px] leading-relaxed",
            isCinema ? "text-ink-cinema-muted/80" : "text-ink-muted"
          )}
        >
          {t(
            UI_DICT.contactForm.routingNote.en,
            UI_DICT.contactForm.routingNote.hi
          )}
        </p>
      </form>
    </div>
  );
}

export default ContactRouter;
