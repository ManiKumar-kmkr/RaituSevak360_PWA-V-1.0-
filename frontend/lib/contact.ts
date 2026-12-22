/**
 * Contact Utilities for RaituSevak360 Direct Discovery
 *
 * Ensures Call Now (tel:) and WhatsApp (wa.me) links only target
 * explicitly authorized, validated 10-digit Indian mobile numbers and
 * NEVER trigger real external calls or messages from sample/fixture listings.
 */

const VALID_INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

/**
 * Extracts a validated 10-digit Indian mobile number from user/provider input.
 * Accepts formats like "9876543210", "+91 98765 43210", "91-9876543210".
 */
export function normalizeIndianPhone(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;

  let digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  if (!VALID_INDIAN_MOBILE_REGEX.test(digits)) {
    return null;
  }

  return digits;
}

/**
 * Formats a validated number for display (+91 XXXXX XXXXX).
 */
export function formatIndianPhone(raw?: string | null): string | null {
  const normalized = normalizeIndianPhone(raw);
  if (!normalized) return null;
  return `+91 ${normalized.slice(0, 5)} ${normalized.slice(5)}`;
}

/**
 * Builds a tel: URI only when the listing is non-sample and has a valid provider contact.
 */
export function buildTelUrl(
  rawPhone?: string | null,
  options?: { isSample?: boolean; consentGranted?: boolean }
): string | null {
  if (options?.isSample) return null;
  if (options?.consentGranted === false) return null;
  const normalized = normalizeIndianPhone(rawPhone);
  if (!normalized) return null;
  return `tel:+91${normalized}`;
}

/**
 * Generates an optional prefilled inquiry message in English or Telugu.
 */
export function getDefaultInquiryMessage(
  language: string,
  listingTitle?: string
): string {
  const itemPart = listingTitle ? `"${listingTitle}" ` : '';
  if (language === 'te') {
    return `నమస్కారం, నేను రైతుసేవక్360లో మీ ${itemPart}ప్రకటనను చూశాను. దీని ధర మరియు లభ్యత గురించి మరిన్ని వివరాలు తెలుసుకోవాలనుకుంటున్నాను.`;
  }
  return `Hello, I found your ${itemPart}listing on RaituSevak360. I would like to know more about its price and availability.`;
}

/**
 * Builds an encoded WhatsApp URL (https://wa.me/...) only for non-sample,
 * explicitly consented, valid provider phone numbers.
 */
export function buildWhatsAppUrl(
  rawPhone?: string | null,
  message?: string,
  options?: { isSample?: boolean; consentGranted?: boolean }
): string | null {
  if (options?.isSample) return null;
  if (options?.consentGranted === false) return null;
  const normalized = normalizeIndianPhone(rawPhone);
  if (!normalized) return null;

  const base = `https://wa.me/91${normalized}`;
  if (message && message.trim()) {
    return `${base}?text=${encodeURIComponent(message.trim())}`;
  }
  return base;
}
