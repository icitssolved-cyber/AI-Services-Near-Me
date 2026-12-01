export interface LeadInput {
  leadType: 'consultation' | 'contact' | 'assessment';
  firstName: string;
  lastName: string;
  companyName: string;
  phone: string;
  email: string;
  website: string;
  industry: string;
  interestedServices: string[];
  primaryChallenge: string;
  preferredContactMethod: 'phone' | 'email' | 'text' | 'either';
  preferredDate: string;
  preferredTime: string;
  additionalInfo: string;
  serviceInquiryConsent: boolean;
  marketingConsent: boolean;
  sourcePage: string;
}

export interface VideoRequestInput {
  customerName: string;
  businessName: string;
  email: string;
  phone: string;
  website: string;
  videoType: string;
  videoDuration: string;
  targetAudience: string;
  preferredPlatform: string;
  projectDescription: string;
  desiredCompletionDate: string;
  referenceMaterial: string;
  serviceInquiryConsent: boolean;
  marketingConsent: boolean;
}

export interface WaitlistInput {
  productId: string;
  productName: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  notes: string;
  serviceInquiryConsent: boolean;
  marketingConsent: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[0-9+().\-\s]{7,30}$/;
const DOC_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

export function isValidDocumentId(id: string): boolean {
  return DOC_ID_REGEX.test(id);
}

export function sanitizeText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function sanitizeSafeUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^(javascript|data|vbscript):/i.test(trimmed)) {
    return '';
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed.slice(0, 500);
  }
  if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(trimmed)) {
    return `https://${trimmed}`.slice(0, 500);
  }
  return '';
}

export function isValidSafeEmbedUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    const allowedHosts = [
      'www.youtube.com',
      'youtube.com',
      'www.youtube-nocookie.com',
      'player.vimeo.com',
      'vimeo.com',
      'www.loom.com',
      'loom.com',
    ];
    return allowedHosts.includes(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function validateLeadPayload(input: LeadInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.firstName.trim() || input.firstName.trim().length > 80) {
    errors.firstName = 'Please enter your first name (1 to 80 characters).';
  }
  if (!input.lastName.trim() || input.lastName.trim().length > 80) {
    errors.lastName = 'Please enter your last name (1 to 80 characters).';
  }
  if (input.companyName.trim().length > 140) {
    errors.companyName = 'Company name must be 140 characters or fewer.';
  }
  if (!PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Please enter a valid telephone number (7 to 30 characters).';
  }
  if (!EMAIL_REGEX.test(input.email.trim()) || input.email.trim().length > 160) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.website.trim() && !sanitizeSafeUrl(input.website)) {
    errors.website = 'Please enter a valid http(s) website URL or leave blank.';
  }
  if (!input.industry.trim() || input.industry.trim().length > 100) {
    errors.industry = 'Please select or enter your industry.';
  }
  if (input.interestedServices.length > 15) {
    errors.interestedServices = 'You can select up to 15 services.';
  }
  if (input.primaryChallenge.trim().length > 1000) {
    errors.primaryChallenge = 'Please keep your challenge summary under 1,000 characters.';
  }
  if (input.additionalInfo.trim().length > 2000) {
    errors.additionalInfo = 'Additional information must be 2,000 characters or fewer.';
  }
  if (!input.serviceInquiryConsent) {
    errors.serviceInquiryConsent =
      'Please confirm that we may respond to your service inquiry.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateVideoRequestPayload(input: VideoRequestInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.customerName.trim() || input.customerName.trim().length > 120) {
    errors.customerName = 'Please enter your full name.';
  }
  if (!input.businessName.trim() || input.businessName.trim().length > 140) {
    errors.businessName = 'Please enter your business name.';
  }
  if (!EMAIL_REGEX.test(input.email.trim()) || input.email.trim().length > 160) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Please enter a valid telephone number.';
  }
  if (input.website.trim() && !sanitizeSafeUrl(input.website)) {
    errors.website = 'Please enter a valid website URL or leave blank.';
  }
  if (!input.videoType.trim()) {
    errors.videoType = 'Please choose a video type.';
  }
  if (!input.videoDuration.trim()) {
    errors.videoDuration = 'Please choose an approximate video duration.';
  }
  if (!input.targetAudience.trim() || input.targetAudience.trim().length > 300) {
    errors.targetAudience = 'Please describe your target audience (max 300 characters).';
  }
  if (!input.preferredPlatform.trim()) {
    errors.preferredPlatform = 'Please select your primary distribution platform.';
  }
  if (input.projectDescription.trim().length < 10 || input.projectDescription.trim().length > 3000) {
    errors.projectDescription =
      'Please describe your video project in 10 to 3,000 characters.';
  }
  if (input.referenceMaterial.trim().length > 500) {
    errors.referenceMaterial = 'Reference notes or links must be 500 characters or fewer.';
  }
  if (!input.serviceInquiryConsent) {
    errors.serviceInquiryConsent =
      'Please confirm that we may contact you regarding this video project request.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateWaitlistPayload(input: WaitlistInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.productId.trim() || !input.productName.trim()) {
    errors.productId = 'A product selection is required.';
  }
  if (!input.fullName.trim() || input.fullName.trim().length > 120) {
    errors.fullName = 'Please enter your name.';
  }
  if (!EMAIL_REGEX.test(input.email.trim()) || input.email.trim().length > 160) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.phone.trim() && !PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Please enter a valid telephone number or leave blank.';
  }
  if (!input.serviceInquiryConsent) {
    errors.serviceInquiryConsent =
      'Please confirm that we may notify you when this product launches.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function generateLeadCode(prefix: 'LEAD' | 'VID' = 'LEAD'): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `${prefix}-${y}${m}${d}-${rand}`;
}

export function formatCsvCell(value: unknown): string {
  const raw = String(value ?? '');
  // Guard against spreadsheet formula injection (=, +, -, @, tab, CR)
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  const escaped = neutralized.replace(/"/g, '""');
  return `"${escaped}"`;
}
