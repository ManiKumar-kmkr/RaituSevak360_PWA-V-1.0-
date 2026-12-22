"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import BrandLogo from "@/components/auth/BrandLogo";
import PrimaryButton from "@/components/auth/PrimaryButton";

export default function WelcomePage() {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <AuthPageLayout
      topBackHref="/language-selection"
      topBackLabel={t("common.back")}
      showBrandHeader={false}
    >
      <div className="flex flex-col items-center text-center">
        {/* Original Demo RaituSevak Full Logo */}
        <div className="mb-4 w-full overflow-hidden rounded-2xl border border-[#DCE8DA] bg-white p-3 shadow-[0_8px_22px_rgba(20,83,45,0.08)]">
          <BrandLogo
            variant="full"
            alt={t("splash.subtagline")}
            className="mx-auto max-h-[195px] w-full object-contain"
          />
        </div>

        {/* Heading & Short Description */}
        <h1 className="text-[1.4rem] font-extrabold tracking-[-0.02em] text-[#14532D] sm:text-[1.55rem]">
          {t("welcome.title")}
        </h1>

        <p className="mt-2 max-w-[350px] text-sm font-medium leading-relaxed text-[#3E5647]">
          {t("welcome.subtitle")}
        </p>

        {/* Single Primary Action: Continue to Login */}
        <div className="mt-5 w-full">
          <PrimaryButton
            type="button"
            className="h-[52px] text-[15px] font-extrabold shadow-md"
            onClick={() => router.push("/login")}
          >
            {t("common.continue")}
          </PrimaryButton>
        </div>
      </div>
    </AuthPageLayout>
  );
}
