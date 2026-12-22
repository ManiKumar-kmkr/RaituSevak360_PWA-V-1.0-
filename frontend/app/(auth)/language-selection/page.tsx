"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import { LanguageOption } from "@/types";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import LanguageCard from "@/components/auth/LanguageCard";
import PrimaryButton from "@/components/auth/PrimaryButton";

const LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English", englishLabel: "English (EN)" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", englishLabel: "Telugu (తెలుగు)" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", englishLabel: "Hindi (हिन्दी)" },
];

export default function LanguageSelectionPage() {
  const router = useRouter();
  const { language, setLanguage, t } = useTranslation();
  const [selected, setSelected] = useState<string>(
    language === "en" || language === "te" || language === "hi" ? language : "en"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelectLanguage = (code: string) => {
    setSelected(code);
    setLanguage(code);
  };

  const handleContinue = () => {
    if (!selected) return;
    setIsSubmitting(true);
    setLanguage(selected);
    router.push("/welcome");
  };

  return (
    <AuthPageLayout
      topBackHref="/splash"
      topBackLabel={t("common.back")}
      showLanguageSelector={false}
    >
      <div className="text-center">
        <h1 className="text-[1.45rem] font-extrabold tracking-[-0.02em] text-[#14532D]">
          {t("language.chooseTitle")}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-[#3E5647]">
          {t("language.chooseSubtitle")}
        </p>
      </div>

      {/* 3 Supported Languages Cards */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {LANGUAGES.map((lang) => (
          <LanguageCard
            key={lang.code}
            code={lang.code}
            nativeName={lang.nativeName}
            englishLabel={lang.englishLabel}
            isSelected={selected === lang.code}
            onSelect={handleSelectLanguage}
          />
        ))}
      </div>

      <div className="mt-6">
        <PrimaryButton
          type="button"
          onClick={handleContinue}
          isLoading={isSubmitting}
          disabled={!selected}
        >
          {t("language.continueButton")}
        </PrimaryButton>
      </div>
    </AuthPageLayout>
  );
}
