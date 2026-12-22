"use client";

import React from "react";

interface BrandLogoProps {
  size?: number;
  variant?: "mark" | "full";
  className?: string;
  alt?: string;
}

export default function BrandLogo({
  size = 48,
  variant = "mark",
  className = "",
  alt = "RaituSevak360",
}: BrandLogoProps) {
  if (variant === "full") {
    return (
      <img
        src="/images/brand/raithusevak-full-logo.png"
        alt={alt}
        className={`h-auto w-full object-contain ${className}`}
      />
    );
  }

  return (
    <img
      src="/images/brand/raithusevak-logo-transparent.png"
      alt={alt}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
