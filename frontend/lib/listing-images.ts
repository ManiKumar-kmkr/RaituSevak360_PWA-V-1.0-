/**
 * Reliable Listing Image Resolver & Sanitizer
 *
 * Prevents broken image URLs, fixes mismatched third-party stock photos
 * (including stale values persisted in localStorage), and clearly marks
 * local reference illustrations as illustrative rather than actual field photos.
 */

export type ListingKind = "equipment" | "product" | "land" | "labour" | "produce";

export interface ResolvedListingImage {
  src: string | null;
  isIllustrative: boolean;
}

const KNOWN_BROKEN_OR_MISMATCHED_URLS = [
  "images.unsplash.com/photo-1592861956120-e524fc739696", // restaurant dining photo mistakenly mapped to Mahindra tractor
  "images.unsplash.com/photo-1543883072-a193cb9d4692", // broken combine harvester URL
  "images.unsplash.com/photo-1628352081506-83c43123ed6d", // unrelated spraying photo mapped to Bio-Neem fertilizer
  "images.unsplash.com/photo-1589923188900-85dae523342b", // unverified rotavator stock photo
  "images.unsplash.com/photo-1527977966376-1c8408f9f108", // unverified stock drone photo
  "images.unsplash.com/photo-1574323347407-f5e1ad6d020b", // unverified seed stock photo
  "images.unsplash.com/photo-1592417817098-8f3d6910985b", // unverified tool stock photo
  "images.unsplash.com/photo-1585314062340-f1a5a7c9328d", // unverified crop care stock photo
  "images.unsplash.com/photo-1563514227147-6d2ff665a6a0", // unverified irrigation pipe photo
  "images.unsplash.com/photo-1500937386664-56d1dfef3854", // wheat/sunset stock photo mistakenly mapped to Paddy
  "images.unsplash.com/photo-1605000797499-95a51c5269ae", // generic stock photo mapped to cotton produce
  "images.unsplash.com/photo-1588252303782-cb80119abd6d", // third-party chilli stock photo
  "images.unsplash.com/photo-1551754655-cd27e38d2076", // third-party maize stock photo
  "images.unsplash.com/photo-1592924357228-91a4daadcfea", // third-party tomato stock photo
];

export function getIllustrativeImageForListing(
  kind: ListingKind,
  category?: string,
  title?: string
): string | null {
  const cat = (category || "").toLowerCase();
  const name = (title || "").toLowerCase();

  if (kind === "equipment") {
    if (cat.includes("tractor") || name.includes("tractor")) {
      return "/images/listings/tractor.svg";
    }
    if (
      (cat.includes("harvester") && !cat.includes("implement")) ||
      name.includes("harvester") ||
      name.includes("combine")
    ) {
      return "/images/listings/harvester.svg";
    }
    if (cat.includes("drone") || cat.includes("sprayer") || name.includes("drone")) {
      return "/images/listings/drone-sprayer.svg";
    }
    if (cat.includes("implement") || name.includes("rotavator") || name.includes("tiller") || cat.includes("cultivator")) {
      return "/images/listings/rotavator.svg";
    }
    return "/images/listings/tractor.svg";
  }

  if (kind === "product") {
    if (cat.includes("seed") || name.includes("seed") || name.includes("paddy") || name.includes("rice")) {
      return "/images/listings/seeds.svg";
    }
    if (
      cat.includes("fertiliz") ||
      name.includes("neem") ||
      name.includes("npk") ||
      name.includes("compost") ||
      name.includes("manure")
    ) {
      return "/images/listings/fertilizer.svg";
    }
    if (cat.includes("pesticid") || name.includes("fungicide") || name.includes("neem oil")) {
      return "/images/listings/crop-care.svg";
    }
    if (cat.includes("machiner") || name.includes("tractor") || name.includes("seeder")) {
      return "/images/listings/tractor.svg";
    }
    return "/images/listings/sprayer-tools.svg";
  }

  if (kind === "produce") {
    if (name.includes("paddy") || name.includes("rice")) {
      return "/images/listings/paddy.svg";
    }
    if (name.includes("cotton")) {
      return "/images/listings/cotton.svg";
    }
    if (name.includes("chilli") || name.includes("mirchi")) {
      return "/images/listings/chilli.svg";
    }
    if (name.includes("maize") || name.includes("corn")) {
      return "/images/listings/maize.svg";
    }
    if (name.includes("tomato") || cat.includes("vegetable")) {
      return "/images/listings/tomato.svg";
    }
    return "/images/listings/paddy.svg";
  }

  // Land and Labour never claim generic reference drawings as actual properties or workers
  return null;
}

export function isKnownBrokenOrMismatchedUrl(rawUrl?: string | null): boolean {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;

  if (trimmed.startsWith("/images/marketplace/")) {
    return true;
  }

  return KNOWN_BROKEN_OR_MISMATCHED_URLS.some((bad) => trimmed.includes(bad));
}

export function resolveListingImage(
  rawUrl: string | undefined | null,
  kind: ListingKind,
  category?: string,
  title?: string
): ResolvedListingImage {
  const trimmed = (rawUrl || "").trim();

  if (trimmed.startsWith("/images/listings/")) {
    return { src: trimmed, isIllustrative: true };
  }

  if (
    trimmed &&
    !isKnownBrokenOrMismatchedUrl(trimmed) &&
    (trimmed.startsWith("https://") || trimmed.startsWith("data:image/"))
  ) {
    return { src: trimmed, isIllustrative: false };
  }

  const illustrative = getIllustrativeImageForListing(kind, category, title);
  return {
    src: illustrative,
    isIllustrative: Boolean(illustrative),
  };
}
