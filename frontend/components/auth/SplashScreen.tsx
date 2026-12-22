"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuthStore } from "@/store/auth-store";
import AuthBackground from "./AuthBackground";
import BrandLogo from "./BrandLogo";

interface SplashScreenProps {
  autoRedirect?: boolean;
  redirectUrl?: string;
  delayMs?: number;
}

export default function SplashScreen({
  autoRedirect = true,
  redirectUrl = "/language-selection",
  delayMs = 2400,
}: SplashScreenProps) {
  const router = useRouter();
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const selectedRole = useAuthStore((state) => state.selectedRole);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const getTargetUrl = React.useCallback(() => {
    if (!isAuthenticated) return redirectUrl;
    if (!user?.mobile) return "/complete-profile";
    if (selectedRole) return "/dashboard";
    return "/role-selection";
  }, [isAuthenticated, redirectUrl, selectedRole, user?.mobile]);

  useEffect(() => {
    if (!autoRedirect) return;

    const targetUrl = getTargetUrl();
    const timer = setTimeout(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        router.push(targetUrl);
      }, 220);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [autoRedirect, delayMs, getTargetUrl, router]);

  const handleManualSkip = () => {
    setIsTransitioning(true);
    router.push(getTargetUrl());
  };

  return (
    <div
      onClick={handleManualSkip}
      className={`
        relative flex min-h-screen min-h-[100dvh] w-full max-w-full flex-col justify-between
        px-6 py-8 text-white transition-opacity duration-300 motion-reduce:transition-none
        cursor-pointer select-none overflow-x-hidden overflow-y-auto
        ${isTransitioning ? "opacity-0" : "opacity-100"}
      `}
      role="button"
      tabIndex={0}
      aria-label="RaituSevak360 Splash Screen. Click to continue."
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handleManualSkip();
        }
      }}
    >
      {/* Shared agricultural field background & dark-green gradient overlay */}
      <AuthBackground />

      {/* Top Skip Control */}
      <div className="relative z-10 flex items-center justify-end">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleManualSkip();
          }}
          className="rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
        >
          {t("splash.skip")}
        </button>
      </div>

      {/* Center Brand Identity Section */}
      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center justify-center text-center">
        {/* Single Clean White Circular Container holding the Transparent Original Logo */}
        <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-white p-3 shadow-[0_18px_45px_rgba(7,28,15,0.42)] transition-transform duration-300 motion-reduce:transition-none sm:h-32 sm:w-32">
          <BrandLogo size={96} className="h-full w-full" />
        </div>

        {/* Brand Name */}
        <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-4xl">
          {t("splash.brand")}
        </h1>

        {/* Tagline */}
        <p className="mt-2.5 text-base font-bold tracking-wide text-[#FEF9C3] sm:text-lg">
          {t("splash.tagline")}
        </p>

        {/* Subtagline */}
        <p className="mt-2 max-w-sm text-xs font-medium leading-relaxed text-emerald-100/95 sm:text-sm">
          {t("splash.subtagline")}
        </p>
      </div>

      {/* Bottom Area: Subtle Loading Ring */}
      <div className="relative z-10 flex flex-col items-center gap-4 pb-2">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-white/25 border-t-[#FEF9C3] motion-reduce:animate-none"
          aria-label="Loading application"
        />
        <div className="h-1 w-28 rounded-full bg-white/25" />
      </div>
    </div>
  );
}
