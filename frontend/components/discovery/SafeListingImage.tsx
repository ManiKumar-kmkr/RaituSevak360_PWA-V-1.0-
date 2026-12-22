"use client";

import React, { useEffect, useState } from "react";
import { isKnownBrokenOrMismatchedUrl } from "@/lib/listing-images";

interface SafeListingImageProps {
  src?: string | null;
  alt: string;
  fallbackIcon: React.ReactNode;
  className?: string;
  imgClassName?: string;
  isIllustrative?: boolean;
  illustrativeLabel?: string;
}

export function isRenderableListingSrc(src?: string | null): boolean {
  if (!src || typeof src !== "string") return false;
  const trimmed = src.trim();
  if (!trimmed || isKnownBrokenOrMismatchedUrl(trimmed)) return false;
  return (
    trimmed.startsWith("/images/") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:image/")
  );
}

export default function SafeListingImage({
  src,
  alt,
  fallbackIcon,
  className = "h-full w-full",
  imgClassName = "h-full w-full object-cover",
  isIllustrative = false,
  illustrativeLabel,
}: SafeListingImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const canRender = !hasError && isRenderableListingSrc(src);

  if (!canRender) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        aria-label={alt}
      >
        <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-white text-[#24833A] shadow-xs">
          {fallbackIcon}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src!.trim()}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
      {(isIllustrative || src!.trim().startsWith("/images/listings/")) &&
        illustrativeLabel && (
          <span className="absolute bottom-2 right-2 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-gray-600 shadow-2xs backdrop-blur-xs">
            {illustrativeLabel}
          </span>
        )}
    </div>
  );
}
