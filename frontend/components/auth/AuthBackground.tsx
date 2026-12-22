"use client";

import React from "react";

export const SPLASH_BACKGROUND_IMAGE = "/images/brand/hero-farm.jpg";
export const SPLASH_OVERLAY_GRADIENT =
  "linear-gradient(180deg, rgba(11, 44, 24, 0.72) 0%, rgba(15, 63, 34, 0.78) 52%, rgba(10, 38, 20, 0.90) 100%)";

export default function AuthBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 bg-[#14532D] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('${SPLASH_BACKGROUND_IMAGE}')` }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{ background: SPLASH_OVERLAY_GRADIENT }}
      />
    </div>
  );
}
