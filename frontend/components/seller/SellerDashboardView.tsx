"use client";

import React from "react";
import Link from "next/link";
import {
  Package,
  Sprout,
  Tractor,
  Trees,
  Layers,
  Store,
} from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

interface SellerServiceCard {
  title: string;
  desc: string;
  icon: React.ReactNode;
  iconTone: "green" | "yellow";
  href: string;
}

export default function SellerDashboardView() {
  const { t } = useTranslation();

  const cards: SellerServiceCard[] = [
    {
      title: t("seller.myProducts") || "My Products",
      desc: t("seller.shortDesc.myProducts") || "Manage farm products.",
      icon: <Package size={26} strokeWidth={2.2} />,
      iconTone: "green",
      href: "/dashboard/seller/products",
    },
    {
      title: t("seller.farmerProduce") || "Farmer Produce",
      desc: t("seller.shortDesc.farmerProduce") || "Find crops from farmers.",
      icon: <Sprout size={26} strokeWidth={2.2} />,
      iconTone: "yellow",
      href: "/dashboard/seller/leads",
    },
    {
      title: t("seller.equipmentRental") || "Equipment Rental",
      desc: t("seller.shortDesc.farmEquipment") || "Manage rental equipment.",
      icon: <Tractor size={26} strokeWidth={2.2} />,
      iconTone: "yellow",
      href: "/dashboard/seller/equipment",
    },
    {
      title: t("seller.farmLand") || "Farm Land",
      desc: t("seller.shortDesc.farmLand") || "Post agricultural land.",
      icon: <Trees size={26} strokeWidth={2.2} />,
      iconTone: "green",
      href: "/dashboard/seller/land",
    },
    {
      title: t("seller.myListings") || "My Listings",
      desc: t("seller.shortDesc.myListings") || "View all your listings.",
      icon: <Layers size={26} strokeWidth={2.2} />,
      iconTone: "green",
      href: "/dashboard/seller/listings",
    },
    {
      title: t("seller.businessProfile") || "Business Profile",
      desc: t("seller.shortDesc.businessProfile") || "Shop & contact details.",
      icon: <Store size={26} strokeWidth={2.2} />,
      iconTone: "yellow",
      href: "/dashboard/seller/onboarding",
    },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between px-0.5">
        <h2 className="text-sm sm:text-base font-bold text-gray-800">
          {t("seller.servicesHeading") || "Quick Services"}
        </h2>
      </div>

      <div
        id="seller-quick-services-grid"
        className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-3 sm:gap-4"
      >
        {cards.map((card) => {
          const isYellow = card.iconTone === "yellow";
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group flex min-h-[144px] sm:min-h-[156px] flex-col items-center justify-center rounded-2xl border border-gray-200/90 bg-white p-3.5 sm:p-4 text-center shadow-2xs transition hover:border-[#24833A]/60 hover:shadow-sm active:scale-[0.98]"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-105 ${
                  isYellow
                    ? "bg-[#FEF7E0] text-[#B45309]"
                    : "bg-[#EAF7EE] text-[#24833A]"
                }`}
              >
                {card.icon}
              </div>
              <h3 className="mt-2.5 text-sm sm:text-base font-bold text-gray-900 leading-snug">
                {card.title}
              </h3>
              <p className="mt-1 text-xs text-gray-600 leading-snug">
                {card.desc}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
