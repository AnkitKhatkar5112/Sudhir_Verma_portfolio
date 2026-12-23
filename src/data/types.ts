export type Locale = "en" | "hi";

export interface BiText {
  en: string;
  hi: string;
}

export type VerificationStatus = "verified" | "pending_review";

/**
 * Global editorial gate: unverified LinkedIn-only or brief-only records stay
 * hidden in production renders unless explicitly enabled for review.
 */
export const SHOW_PENDING_ITEMS = false;

export interface TrackedItem<T> {
  data: T;
  status: VerificationStatus;
  source?: string;
  note?: string;
}

export function isVisible(
  status: VerificationStatus,
  showPending: boolean = SHOW_PENDING_ITEMS
): boolean {
  return status === "verified" || showPending;
}

export function filterVisible<T extends { status: VerificationStatus }>(
  items: readonly T[],
  showPending: boolean = SHOW_PENDING_ITEMS
): T[] {
  return showPending ? [...items] : items.filter((i) => i.status === "verified");
}

export type VentureKey = "isomax" | "masterbatches" | "sip" | "personal";

export interface ProfileStat {
  id: string;
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: BiText;
  sublabel?: BiText;
  status: VerificationStatus;
  note?: string;
}

export interface ContactLine {
  id: string;
  venture: VentureKey;
  label: BiText;
  value: string;
  href: string;
  type: "email" | "phone" | "whatsapp" | "landline" | "web_form";
  isPrimary?: boolean;
  note?: string;
  status: VerificationStatus;
}

export interface LocationInfo {
  id: string;
  venture: VentureKey | "shared";
  type: "head_office" | "registered_office" | "regional_office" | "plant" | "factory" | "roots";
  name: BiText;
  shortLabel: BiText;
  address: string;
  city: string;
  stateOrRegion: string;
  country: string;
  postalCode?: string;
  partnerName?: string;
  status: VerificationStatus;
  note?: string;
}

export interface StatutoryId {
  id: string;
  label: BiText;
  code: string;
  entity: string;
  status: VerificationStatus;
  note?: string;
}

export interface SocialLink {
  id: string;
  venture: VentureKey;
  platform: "linkedin" | "youtube" | "instagram" | "whatsapp" | "website" | "directory";
  label: BiText;
  url: string;
  handle?: string;
  isCanonical?: boolean;
  status: VerificationStatus;
  note?: string;
}

export interface CertificationBadge {
  id: string;
  code: string;
  name: BiText;
  description: BiText;
  status: VerificationStatus;
}

export interface ProductSpecRow {
  label: BiText;
  value: string;
  note?: string;
}

export interface PicoradCategoryRow {
  id: string;
  category: BiText;
  models: number;
  isotopes: string;
  highlights: BiText;
}

export interface ServicePillar {
  id: string;
  slug: string;
  index: string;
  title: BiText;
  shortTitle: BiText;
  summary: BiText;
  partner?: string;
  image: string;
  highlights: BiText[];
  catalogueId?: string;
  status: VerificationStatus;
}

export interface InventoryUnit {
  id: string;
  sku: string;
  modality: "PET/CT" | "SPECT / Gamma Camera";
  oem: string;
  model: string;
  location: string;
  availability: "available" | "reserved";
  availabilityLabel: BiText;
  image: string;
  fallbackImage?: string;
  imageQualityNote?: string;
  highlights: BiText[];
  status: VerificationStatus;
}

export interface PdfCatalogue {
  id: string;
  title: BiText;
  shortTitle: BiText;
  description: BiText;
  filename: string;
  href: string;
  sizeBytes: number;
  sizeLabel: string;
  category: string;
  status: VerificationStatus;
}

export interface DeckSlide {
  index: number;
  paddedIndex: string;
  src: string;
  title: BiText;
  caption: BiText;
  isFounderMessage?: boolean;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  displayTitle: BiText;
  series: "Santmat Series" | "Rational Faith" | "Youth & Character" | "Healing & Harmony";
  seriesLabel: BiText;
  languageTag: "EN" | "HI" | "EN / HI";
  watchUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  summary: BiText;
  status: VerificationStatus;
}

export interface SipInitiative {
  id: string;
  index: string;
  title: BiText;
  subtitle: BiText;
  description: BiText;
  image: string;
  isPlaceholder: boolean;
  status: VerificationStatus;
}

export type HospitalCategory = "corporate" | "medical_college" | "private_centre";

export interface HospitalInstitution {
  id: string;
  name: string;
  city?: string;
  category: HospitalCategory;
  categoryLabel: BiText;
  isNemaReference?: boolean;
  status: VerificationStatus;
}

export interface HospitalGroup {
  id: HospitalCategory;
  title: BiText;
  description: BiText;
  count: number;
  institutions: HospitalInstitution[];
}

export interface HospitalLogo {
  id: string;
  name: string;
  src: string;
  alt: BiText;
  websiteUrl: string;
}

export type PolymerCategory =
  | "White"
  | "Black"
  | "Colour"
  | "Additive"
  | "UV Stabilizers"
  | "Biodegradable & Compostable"
  | "Filler"
  | "PET & Multi-Filament";

export interface PolymerGrade {
  code: string;
  name: BiText;
  category: PolymerCategory;
  categoryLabel: BiText;
  carriers: string[];
  processes: string[];
  ldrMin: number;
  ldrMax: number;
  ldrDefault: number;
  isNonWoven: boolean;
  loadingNote?: string;
  description: BiText;
  applications: BiText[];
  status: VerificationStatus;
}

export interface MasterbatchInsight {
  id: string;
  title: BiText;
  date: string;
  displayDate: BiText;
  category: BiText;
  summary: BiText;
  url: string;
  readMinutes: number;
  status: VerificationStatus;
}

export interface TimelineEntry {
  id: string;
  period: BiText;
  startYear: number;
  endYear: number | "present";
  role: BiText;
  organization: string;
  location?: string;
  venture?: VentureKey;
  summary: BiText;
  highlights?: BiText[];
  status: VerificationStatus;
  verificationNote?: string;
}

export interface EducationEntry {
  id: string;
  type: "degree" | "executive" | "certification";
  institution: string;
  credential: BiText;
  period: string;
  location?: string;
  status: VerificationStatus;
  verificationNote?: string;
}

export interface TestimonialEntry {
  id: string;
  quote: string;
  author: string;
  source: string;
  status: VerificationStatus;
  verificationNote?: string;
}

export type JournalCategory =
  | "conference"
  | "partnership"
  | "media"
  | "publication"
  | "foundation";

export interface JournalEntry {
  id: string;
  date: string;
  displayDate: BiText;
  year: "2026" | "2025";
  category: JournalCategory;
  categoryLabel: BiText;
  venture: VentureKey;
  title: BiText;
  location?: string;
  booth?: string;
  summary: BiText;
  externalUrl?: string;
  externalLabel?: BiText;
  image?: string;
  isPlaceholderImage?: boolean;
  badgeNote?: BiText;
  status: VerificationStatus;
  verificationNote?: string;
}

export interface MediaSlot {
  id: string;
  label: string;
  src: string;
  venture: VentureKey | "shared";
  isPlaceholder: boolean;
  recommendedSize: string;
  aspectRatio: string;
  alt: BiText;
  note?: string;
}
