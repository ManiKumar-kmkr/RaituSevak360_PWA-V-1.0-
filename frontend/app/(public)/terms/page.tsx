"use client";

import React from "react";
import Link from "next/link";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import { useTranslation } from "@/hooks/useTranslation";

export default function TermsPage() {
  const { t } = useTranslation();

  return (
    <AuthPageLayout
      maxWidthClass="max-w-[540px]"
      topBackHref="/register"
      topBackLabel={t("common.back")}
    >
      <h1 className="text-center text-xl font-extrabold text-[#14532D]">
        {t("register.termsLink")}
      </h1>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#3E5647]">
        <p>
          RaituSevak360 helps farmers, sellers, experts, and agricultural
          stakeholders discover market prices, equipment, labour, agricultural
          land, and official government scheme information.
        </p>
        <p>
          Listings, prices, and wages shared on RaituSevak360 are provided
          directly by independent owners and sellers. Always verify product
          details, pricing, and terms directly with the provider before entering
          into any agreement.
        </p>
        <p>
          Users must provide accurate contact information and use the platform
          responsibly for lawful agricultural communication.
        </p>
      </div>
      <div className="mt-6">
        <Link
          href="/register"
          className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#14532D] px-4 text-sm font-bold text-white transition hover:bg-[#0F3F22]"
        >
          {t("common.back")}
        </Link>
      </div>
    </AuthPageLayout>
  );
}
