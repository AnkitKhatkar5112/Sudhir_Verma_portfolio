import {
  type ContactIntent,
  type ContactMessageFields,
  buildInquirySummary,
} from "./whatsapp";

export const EMAIL_ADDRESSES = {
  /** ISOMAX (Isotope Imaging Pvt. Ltd.) primary desk */
  isomax: "support@isotopeimaging.com",
  /** ISOMAX Masterbatches™ primary desk */
  masterbatches: "support@isomaxmb.com",
  /** ISOMAX Masterbatches™ direct export desk */
  masterbatchesExport: "isomaxofficial@gmail.com",
  /** Speaking / Media fallback until Sudhir confirms a personal direct email */
  speaking: "support@isotopeimaging.com",
  /** SIP Foundation note: no public email listed on sipfoundation.org; routed via office fallback */
  sipFallback: "support@isotopeimaging.com",
} as const;

const INTENT_SUBJECT_PREFIX: Record<ContactIntent, string> = {
  hospital: "[ISOMAX Healthcare] Inquiry",
  polymer: "[ISOMAX Masterbatches] RFQ / Sample Request",
  speaking: "[Sudhir Verma] Speaking / Media / Partnership",
  sip: "[SIP Foundation] Seva / Camp / Outreach",
};

/**
 * Returns the verified recipient email address for a given contact intent.
 */
export function getEmailForIntent(intent: ContactIntent): string {
  switch (intent) {
    case "hospital":
      return EMAIL_ADDRESSES.isomax;
    case "polymer":
      return EMAIL_ADDRESSES.masterbatches;
    case "speaking":
      return EMAIL_ADDRESSES.speaking;
    case "sip":
      return EMAIL_ADDRESSES.sipFallback;
  }
}

/**
 * Returns optional CC address for intents that maintain a dedicated secondary desk.
 */
export function getCcForIntent(intent: ContactIntent): string | undefined {
  if (intent === "polymer") return EMAIL_ADDRESSES.masterbatchesExport;
  return undefined;
}

export interface MailtoParams {
  to: string;
  subject: string;
  body: string;
  cc?: string;
}

/**
 * Builds a properly URL-encoded mailto: link (using %20 instead of +).
 */
export function buildMailtoUrl({ to, subject, body, cc }: MailtoParams): string {
  const params: string[] = [];
  if (cc?.trim()) params.push(`cc=${encodeURIComponent(cc.trim())}`);
  if (subject.trim()) params.push(`subject=${encodeURIComponent(subject.trim())}`);
  if (body.trim()) params.push(`body=${encodeURIComponent(body.trim())}`);

  const query = params.join("&");
  return query ? `mailto:${to}?${query}` : `mailto:${to}`;
}

/**
 * Builds a routed mailto: link from an intent and form fields.
 */
export function buildIntentMailtoUrl(
  intent: ContactIntent,
  fields: ContactMessageFields = {}
): string {
  const to = getEmailForIntent(intent);
  const cc = getCcForIntent(intent);
  const subjectSuffix = fields.topic?.trim() || fields.gradeCode?.trim();
  const subject = subjectSuffix
    ? `${INTENT_SUBJECT_PREFIX[intent]} — ${subjectSuffix}`
    : INTENT_SUBJECT_PREFIX[intent];
  const body = buildInquirySummary(intent, fields);

  return buildMailtoUrl({ to, cc, subject, body });
}
