"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Tractor, AlertCircle, ArrowLeft } from "lucide-react";
import { EquipmentItem } from "@/types/marketplace";
import marketplaceService from "@/services/marketplace";
import { useTranslation } from "@/hooks/useTranslation";
import { useSellerStore } from "@/store/seller-store";
import { formatListingLocation } from "@/lib/locations";
import ListingDetailsLayout, {
  SpecificationRow,
} from "@/components/discovery/ListingDetailsLayout";

export default function EquipmentDetailPage() {
  const { t } = useTranslation();
  const params = useParams();
  const equipmentId = params?.id as string;
  const sellerEquipment = useSellerStore((state) => state.equipment);

  const [equipment, setEquipment] = useState<EquipmentItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setIsLoading(true);
      if (equipmentId) {
        const found = await marketplaceService.getEquipmentById(equipmentId);
        if (isMounted) setEquipment(found);
      }
      if (isMounted) setIsLoading(false);
    }
    load();
    return () => {
      isMounted = false;
    };
  }, [equipmentId, sellerEquipment]);

  if (isLoading) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center py-24 text-center">
        <div className="h-9 w-9 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent" />
        <p className="mt-3 text-xs font-semibold text-gray-500">
          {t("equipment.loading") || "Loading equipment details..."}
        </p>
      </div>
    );
  }

  if (!equipment) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <AlertCircle size={32} />
        </div>
        <h1 className="text-lg font-bold text-gray-900">
          {t("equipment.notFoundTitle") || "Equipment Listing Not Found"}
        </h1>
        <p className="text-xs text-gray-500 max-w-sm">
          {t("equipment.notFoundDesc") ||
            "This equipment listing may no longer be active or available."}
        </p>
        <Link
          href="/dashboard/machinery"
          className="inline-flex items-center gap-2 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30]"
        >
          <ArrowLeft size={16} />
          <span>{t("equipment.backToList") || "Back to Farm Equipment"}</span>
        </Link>
      </div>
    );
  }

  const notProvided = t("discovery.notProvided") || "Not Provided";
  const contactOwner = t("discovery.contactOwner") || "Contact Owner";
  const yesLabel = t("discovery.yes") || "Yes";
  const noLabel = t("discovery.no") || "No";

  const priceParts: string[] = [
    `₹${equipment.dailyRate.toLocaleString("en-IN")} / ${t("discovery.dayUnit") || "day"}`,
  ];
  if (equipment.hourlyRate) {
    priceParts.push(
      `₹${equipment.hourlyRate.toLocaleString("en-IN")} / ${t("discovery.hourUnit") || "hr"}`
    );
  }
  if (equipment.perAcreRate) {
    priceParts.push(
      `₹${equipment.perAcreRate.toLocaleString("en-IN")} / ${t("discovery.acreUnit") || "acre"}`
    );
  }

  const specs: SpecificationRow[] = [
    {
      label: t("equipment.detail.brandModel") || "Brand & Model",
      value:
        [equipment.brand, equipment.model].filter(Boolean).join(" • ") ||
        notProvided,
    },
    {
      label: t("equipment.detail.hpCapacity") || "Horsepower / Capacity",
      value: equipment.horsepowerOrCapacity || notProvided,
    },
    {
      label: t("equipment.detail.condition") || "Equipment Condition",
      value: equipment.condition || contactOwner,
    },
    {
      label: t("equipment.detail.suitableWork") || "Suitable Agricultural Work",
      value: equipment.suitableWork || notProvided,
    },
    {
      label: t("equipment.detail.rentalRates") || "Indicative Rental Rates",
      value: priceParts.join(" • "),
    },
    {
      label: t("equipment.detail.operatorIncluded") || "Operator Included",
      value: equipment.operatorIncluded ? yesLabel : noLabel,
    },
    {
      label: t("equipment.detail.fuelIncluded") || "Fuel Included",
      value: equipment.fuelIncluded ? yesLabel : noLabel,
    },
    {
      label: t("equipment.detail.transportIncluded") || "Transportation Included",
      value:
        equipment.transportationIncluded === undefined
          ? contactOwner
          : equipment.transportationIncluded
          ? yesLabel
          : noLabel,
    },
    {
      label: t("equipment.detail.minDuration") || "Minimum Rental Duration",
      value: equipment.minimumRentalDuration || contactOwner,
    },
    ...Object.entries(equipment.specs || {}).map(([label, value]) => ({
      label,
      value: value || notProvided,
    })),
  ];

  const categoryLabels: Record<EquipmentItem["category"], string> = {
    tractor: t("equipment.categories.tractor") || "Tractor",
    harvester: t("equipment.categories.harvester") || "Harvester",
    sprayer: t("equipment.categories.sprayer") || "Drone Sprayer",
    implement: t("equipment.categories.implement") || "Implement",
    other: t("equipment.categories.other") || "Other",
  };

  return (
    <ListingDetailsLayout
      backHref="/dashboard/machinery"
      backLabel={t("equipment.backToList") || "Back to Farm Equipment"}
      title={equipment.name}
      categoryLabel={categoryLabels[equipment.category] || equipment.category}
      images={equipment.images || (equipment.image ? [equipment.image] : [])}
      isIllustrativeImage={equipment.isIllustrativeImage}
      fallbackIcon={<Tractor size={44} strokeWidth={2.2} />}
      priceDisplay={`₹${equipment.dailyRate.toLocaleString("en-IN")}`}
      priceUnit={`/ ${t("discovery.dayUnit") || "day"}`}
      priceNote={`${priceParts.join(" • ")} (${
        t("equipment.indicativePriceDisclaimer") ||
        "Indicative provider price — confirm final rate directly with the owner"
      })`}
      availabilityLabel={
        equipment.available
          ? t("discovery.available") || "Available"
          : t("discovery.unavailable") || "Unavailable"
      }
      isAvailable={equipment.available}
      isSample={equipment.isSample}
      locationText={formatListingLocation(equipment)}
      providerName={equipment.owner}
      providerLabel={t("equipment.detail.ownerProvider") || "Owner / Provider"}
      lastUpdated={equipment.lastUpdated || notProvided}
      specifications={specs}
      description={equipment.description || notProvided}
      safetyNotice={
        t("equipment.detail.safetyNotice") ||
        "RaituSevak360 helps connect farmers directly with equipment owners and does not handle online bookings, payments, fuel charges, or operator guarantees."
      }
      contactPhone={equipment.contactPhone}
      whatsappPhone={equipment.whatsappPhone}
      consentGranted={true}
    />
  );
}
