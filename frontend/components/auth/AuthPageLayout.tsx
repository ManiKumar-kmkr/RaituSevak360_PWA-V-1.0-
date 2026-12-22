"use client";

import React, { ReactNode, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, Globe } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import AuthBackground from "./AuthBackground";
import BrandLogo from "./BrandLogo";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" },
] as const;

interface AuthPageLayoutProps {
  children: ReactNode;
  className?: string;
  maxWidthClass?: string;
  topBackHref?: string;
  topBackLabel?: string;
  showLanguageSelector?: boolean;
  showBrandHeader?: boolean;
  brandHref?: string;
}

export default function AuthPageLayout({
  children,
  className = "",
  maxWidthClass = "max-w-[460px]",
  topBackHref,
  topBackLabel,
  showLanguageSelector = true,
  showBrandHeader = true,
  brandHref = "/welcome",
}: AuthPageLayoutProps) {
  const { t, language, setLanguage } = useTranslation();
  const [langOpen, setLangOpen] = useState(false);

  const activeLangLabel =
    LANGUAGES.find((item) => item.code === language)?.label || "English";

  return (
    <div className="relative flex min-h-screen min-h-[100dvh] w-full max-w-full flex-col items-center overflow-x-hidden px-3.5 py-5 sm:px-6 sm:py-8">
      {/* Shared Splash Screen Background & Dark-Green Gradient Overlay */}
      <AuthBackground />

      <main
        className={`relative z-10 my-auto w-full min-w-0 ${maxWidthClass} rounded-[24px] border border-white/25 bg-white px-4 pb-6 pt-4 shadow-[0_24px_60px_rgba(7,28,15,0.34)] sm:px-8 sm:pb-8 sm:pt-6 ${className}`}
      >
        {(topBackHref || showLanguageSelector) && (
          <div className="mb-4 flex items-center justify-between gap-2">
            {topBackHref ? (
              <Link
                href={topBackHref}
                className="-ml-1.5 inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] px-2 text-xs font-semibold text-[#3E5647] transition hover:bg-[#ECFDF3] hover:text-[#14532D] sm:text-sm"
              >
                <ArrowLeft size={17} strokeWidth={2.2} />
                <span>{topBackLabel || t("auth.backToHome")}</span>
              </Link>
            ) : (
              <div className="h-10" />
            )}

            {showLanguageSelector && (
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setLangOpen((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] border border-[#DCE8DA] bg-[#F8FAF5] px-2.5 text-xs font-bold text-[#14532D] transition hover:border-[#BDD3BE] hover:bg-[#ECFDF3]"
                  aria-label={t("language.chooseTitle")}
                  aria-expanded={langOpen}
                >
                  <Globe size={14} className="text-[#16A34A]" />
                  <span>{activeLangLabel}</span>
                  <ChevronDown size={13} className="text-[#5C7365]" />
                </button>

                {langOpen && (
                  <div
                    className="absolute right-0 z-30 mt-1.5 w-32 rounded-xl border border-[#DCE8DA] bg-white py-1 shadow-lg"
                    onMouseLeave={() => setLangOpen(false)}
                  >
                    {LANGUAGES.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setLanguage(item.code);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs font-semibold transition ${
                          language === item.code
                            ? "bg-[#ECFDF3] font-bold text-[#14532D]"
                            : "text-[#3E5647] hover:bg-[#F8FAF5]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {language === item.code && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {showBrandHeader && (
          <div className="mb-5 flex justify-center">
            <Link
              href={brandHref}
              className="inline-flex items-center gap-2.5 text-[1.25rem] font-extrabold tracking-[-0.02em] text-[#14532D] no-underline transition hover:opacity-90 sm:text-[1.32rem]"
              aria-label="RaituSevak360"
            >
              <BrandLogo size={64} />
              <span>{t("common.appName")}</span>
            </Link>
          </div>
        )}

        {children}
      </main>
    </div>
  );
}
