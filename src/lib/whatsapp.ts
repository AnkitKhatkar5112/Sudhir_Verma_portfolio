export type ContactIntent = "hospital" | "polymer" | "speaking" | "sip";

export const WHATSAPP_NUMBERS = {
  /** ISOMAX Nuclear Medicine primary mobile / WhatsApp */
  isomax: "918512086086",
  /** ISOMAX Masterbatches™ Sales & Export desk */
  masterbatches: "918512086086",
  /** ISOMAX Masterbatches™ direct business inquiry line */
  masterbatchesBusiness: "919971722257",
  /** SIP Foundation (Science of Inner Peace) primary line */
  sip: "919305722257",
} as const;

export const WHATSAPP_DISPLAY = {
  isomax: "+91 85120 86086",
  masterbatches: "+91 85120 86086",
  masterbatchesBusiness: "+91 99717 22257",
  sip: "+91 93057 22257",
} as const;

export interface ContactMessageFields {
  name?: string;
  organization?: string;
  email?: string;
  phone?: string;
  topic?: string;
  message?: string;
  /** Optional polymer grade code for Masterbatches sample/RFQ inquiries */
  gradeCode?: string;
  /** Optional batch weight in kg for LDR calculator inquiries */
  batchKg?: number;
  /** Optional LDR percentage for polymer inquiries */
  ldrPercent?: number;
}

const INTENT_GREETING: Record<ContactIntent, string> = {
  hospital: "Hello ISOMAX Healthcare Team,",
  polymer: "Hello ISOMAX Masterbatches™ Export Desk,",
  speaking: "Hello Sudhir Verma's Team,",
  sip: "Namaste SIP Foundation Team,",
};

const INTENT_LABEL: Record<ContactIntent, string> = {
  hospital: "Nuclear Medicine / Hospital Inquiry",
  polymer: "Polymer Masterbatch / Export RFQ",
  speaking: "Speaking / Media / Partnership Inquiry",
  sip: "SIP Foundation / Seva / Medical Camp Inquiry",
};

/**
 * Returns the verified WhatsApp phone number (E.164 digits only) for an intent.
 */
export function getWhatsAppNumberForIntent(intent: ContactIntent): string {
  switch (intent) {
    case "hospital":
      return WHATSAPP_NUMBERS.isomax;
    case "polymer":
      return WHATSAPP_NUMBERS.masterbatches;
    case "speaking":
      return WHATSAPP_NUMBERS.isomax;
    case "sip":
      return WHATSAPP_NUMBERS.sip;
  }
}

/**
 * Returns the human-readable phone display string for an intent.
 */
export function getWhatsAppDisplayForIntent(intent: ContactIntent): string {
  switch (intent) {
    case "hospital":
    case "speaking":
      return WHATSAPP_DISPLAY.isomax;
    case "polymer":
      return WHATSAPP_DISPLAY.masterbatches;
    case "sip":
      return WHATSAPP_DISPLAY.sip;
  }
}

/**
 * Builds a clean, structured plain-text inquiry message tailored to the selected intent.
 */
export function buildInquirySummary(
  intent: ContactIntent,
  fields: ContactMessageFields = {}
): string {
  const lines: string[] = [
    INTENT_GREETING[intent],
    `Inquiry Type: ${INTENT_LABEL[intent]}`,
  ];

  if (fields.topic?.trim()) lines.push(`Subject: ${fields.topic.trim()}`);
  if (fields.name?.trim()) lines.push(`Name: ${fields.name.trim()}`);
  if (fields.organization?.trim())
    lines.push(`Organization: ${fields.organization.trim()}`);
  if (fields.email?.trim()) lines.push(`Email: ${fields.email.trim()}`);
  if (fields.phone?.trim()) lines.push(`Phone: ${fields.phone.trim()}`);

  if (fields.gradeCode?.trim()) {
    lines.push(`Grade Code: ${fields.gradeCode.trim()}`);
  }
  if (typeof fields.batchKg === "number" && fields.batchKg > 0) {
    lines.push(`Base Resin Batch: ${fields.batchKg} kg`);
  }
  if (typeof fields.ldrPercent === "number" && fields.ldrPercent > 0) {
    lines.push(`Target LDR: ${fields.ldrPercent}%`);
  }

  if (fields.message?.trim()) {
    lines.push("");
    lines.push(fields.message.trim());
  }

  return lines.join("\n");
}

/**
 * Builds a wa.me deep-link URL using either a raw phone number or a ContactIntent.
 */
export function buildWhatsAppUrl(
  intentOrPhone: ContactIntent | string,
  message?: string
): string {
  const isIntent =
    intentOrPhone === "hospital" ||
    intentOrPhone === "polymer" ||
    intentOrPhone === "speaking" ||
    intentOrPhone === "sip";

  const phone = isIntent
    ? getWhatsAppNumberForIntent(intentOrPhone)
    : intentOrPhone.replace(/\D/g, "");

  const base = `https://wa.me/${phone}`;
  if (!message?.trim()) return base;

  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Convenience helper combining intent routing + structured inquiry formatting.
 */
export function buildIntentWhatsAppUrl(
  intent: ContactIntent,
  fields: ContactMessageFields = {}
): string {
  return buildWhatsAppUrl(intent, buildInquirySummary(intent, fields));
}
