"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Store } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export default function OrderConfirmationDisabledPage() {
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    router.replace("/dashboard/marketplace");
  }, [router]);

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center justify-center rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-2xs mt-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A] mb-3">
        <Store size={24} />
      </div>
      <h1 className="text-base font-bold text-gray-900">
        {t("discovery.directContactMovedTitle") || "Direct Seller Contact Only"}
      </h1>
      <p className="mt-1.5 text-xs text-gray-500 leading-relaxed">
        {t("discovery.redirectingMarketplace") ||
          "Order tracking is disabled for Farmers. Redirecting to Marketplace discovery."}
      </p>
      <Link
        href="/dashboard/marketplace"
        className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1e6e30] transition"
      >
        <ArrowLeft size={14} />
        <span>{t("marketplace.backToList") || "Open Marketplace"}</span>
      </Link>
    </div>
  );
}
