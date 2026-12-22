"use client";

import React from "react";
import Link from "next/link";
import { Trees, Tractor, PhoneCall, Sprout } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export default function SellerFarmServicesPage() {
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
            {t("seller.farmHubSubtitle") ||
              "Manage Farm Land or Equipment Rental listings"}
          </p>
        </div>
      </div>

      {/* Exactly Two Compact Equal-Height Service Cards with Agricultural Images */}
      <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-3 sm:gap-4 items-stretch">
        {/* Card 1: Farm Land */}
        <Link
          id="btn-seller-farm-land"
          href="/dashboard/seller/land"
          className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs transition hover:border-[#24833A]/60 hover:shadow-sm active:scale-[0.99]"
        >
          <div>
            <div className="relative h-28 sm:h-36 w-full overflow-hidden bg-[#EAF7EE]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/listings/farmland.svg"
                alt={t("seller.farmLand") || "Farm Land"}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute top-2.5 left-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-[#24833A] shadow-xs">
                <Trees size={18} strokeWidth={2.2} />
              </div>
            </div>

            <div className="p-3.5 sm:p-4 text-center">
              <h2 className="text-sm sm:text-base font-bold text-gray-900 leading-snug">
                {t("seller.farmLand") || "Farm Land"}
              </h2>
              <p className="mt-1 text-xs text-gray-600 leading-snug">
                {t("seller.shortDesc.farmLand") || "Post agricultural land."}
              </p>
            </div>
          </div>

          <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4">
            <span className="inline-flex w-full items-center justify-center rounded-xl bg-[#24833A] px-3 py-2.5 text-xs font-bold text-white transition group-hover:bg-[#1e6e30]">
              {t("seller.manageLandBtn") || "Manage Farm Land"}
            </span>
          </div>
        </Link>

        {/* Card 2: Equipment Rental */}
        <Link
          id="btn-seller-equipment-rental"
          href="/dashboard/seller/equipment"
          className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs transition hover:border-[#24833A]/60 hover:shadow-sm active:scale-[0.99]"
        >
          <div>
            <div className="relative h-28 sm:h-36 w-full overflow-hidden bg-[#FEF7E0]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/listings/tractor.svg"
                alt={t("seller.equipmentRental") || "Equipment Rental"}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute top-2.5 left-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-[#B45309] shadow-xs">
                <Tractor size={18} strokeWidth={2.2} />
              </div>
            </div>

            <div className="p-3.5 sm:p-4 text-center">
              <h2 className="text-sm sm:text-base font-bold text-gray-900 leading-snug">
                {t("seller.equipmentRental") || "Equipment Rental"}
              </h2>
              <p className="mt-1 text-xs text-gray-600 leading-snug">
                {t("seller.shortDesc.farmEquipment") || "Manage rental equipment."}
              </p>
            </div>
          </div>

          <div className="px-3.5 pb-3.5 sm:px-4 sm:pb-4">
            <span className="inline-flex w-full items-center justify-center rounded-xl bg-[#24833A] px-3 py-2.5 text-xs font-bold text-white transition group-hover:bg-[#1e6e30]">
              {t("seller.manageEquipmentBtn") || "Manage Equipment Rental"}
            </span>
          </div>
        </Link>
      </div>

      {/* Direct-contact Info Note */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-[#24833A]/20 bg-[#F4FBF5] px-4 py-3 text-xs text-[#174D25]">
        <PhoneCall size={16} className="shrink-0 text-[#24833A]" />
        <p className="font-medium leading-snug">
          {t("seller.farmHubDirectNote") ||
            "Farmers can view your published land and equipment rental listings and contact you directly."}
        </p>
      </div>
    </div>
  );
}
