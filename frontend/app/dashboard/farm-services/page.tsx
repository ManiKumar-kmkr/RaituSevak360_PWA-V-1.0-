"use client";

import React from "react";
import Link from "next/link";
import { Trees, Tractor, PhoneCall, Sprout } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export default function FarmServicesPage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 pb-36 md:pb-24">
      {/* Compact Page Header */}
      <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E4F0DD] text-[#24833A]">
          <Sprout size={24} strokeWidth={2.3} />
        </div>
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">
            {t("farmServices.title") || "Farm Services"}
          </h1>
          <p className="text-xs text-gray-600 font-medium mt-0.5">
            {t("farmServices.compactSubtitle") ||
              "Choose Farm Land or Farm Equipment"}
          </p>
        </div>
      </div>

      {/* Exactly Two Compact Equal-Height Service Cards (Side-by-side at 360px+ & desktop; 1 col only at <340px) */}
      <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-3 sm:gap-4 items-stretch">
        {/* Card 1: Farm Land */}
        <Link
          id="btn-explore-farm-land"
          href="/dashboard/farm"
          className="group flex h-full min-h-[168px] flex-col items-center justify-between rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 text-center shadow-2xs transition hover:border-[#24833A]/60 hover:shadow-sm active:scale-[0.99]"
        >
          <div className="flex flex-col items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7EE] text-[#24833A] transition-transform group-hover:scale-105">
              <Trees size={30} strokeWidth={2.1} />
            </div>
            <h2 className="mt-3 text-sm sm:text-base font-bold text-gray-900 leading-snug">
              {t("farmServices.landCardTitle") || "Farm Land"}
            </h2>
            <p className="mt-1 text-xs text-gray-600 leading-snug">
              {t("farmServices.compactLandDesc") || "Find agricultural land."}
            </p>
          </div>

          <span className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-[#24833A] px-3 py-2.5 text-xs font-bold text-white transition group-hover:bg-[#1e6e30]">
            {t("farmServices.exploreLand") || "Explore Land"}
          </span>
        </Link>

        {/* Card 2: Farm Equipment */}
        <Link
          id="btn-explore-farm-equipment"
          href="/dashboard/machinery"
          className="group flex h-full min-h-[168px] flex-col items-center justify-between rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 text-center shadow-2xs transition hover:border-[#24833A]/60 hover:shadow-sm active:scale-[0.99]"
        >
          <div className="flex flex-col items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FEF7E0] text-[#B45309] transition-transform group-hover:scale-105">
              <Tractor size={30} strokeWidth={2.1} />
            </div>
            <h2 className="mt-3 text-sm sm:text-base font-bold text-gray-900 leading-snug">
              {t("farmServices.equipmentCardTitle") || "Farm Equipment"}
            </h2>
            <p className="mt-1 text-xs text-gray-600 leading-snug">
              {t("farmServices.compactEquipmentDesc") || "Find farm machinery."}
            </p>
          </div>

          <span className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-[#24833A] px-3 py-2.5 text-xs font-bold text-white transition group-hover:bg-[#1e6e30]">
            {t("farmServices.exploreEquipment") || "Explore Equipment"}
          </span>
        </Link>
      </div>

      {/* Compact Direct-Contact Info Note */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-[#24833A]/20 bg-[#F4FBF5] px-4 py-3 text-xs text-[#174D25]">
        <PhoneCall size={16} className="shrink-0 text-[#24833A]" />
        <p className="font-medium leading-snug">
          {t("farmServices.connectDirectlyNote") ||
            "Connect directly — Find a listing, view details and contact the owner."}
        </p>
      </div>
    </div>
  );
}
