"use client";

import React from "react";
import { Tractor } from "lucide-react";
import { EquipmentItem } from "@/types/marketplace";
import { useTranslation } from "@/hooks/useTranslation";
import ListingCard from "@/components/discovery/ListingCard";

interface MachineryCardProps {
  equipment: EquipmentItem;
}

export default function MachineryCard({ equipment }: MachineryCardProps) {
  const { t } = useTranslation();

  const categoryLabels: Record<EquipmentItem["category"], string> = {
    tractor: t("equipment.categories.tractor") || "Tractor",
    harvester: t("equipment.categories.harvester") || "Harvester",
    sprayer: t("equipment.categories.sprayer") || "Drone Sprayer",
    implement: t("equipment.categories.implement") || "Implement",
    other: t("equipment.categories.other") || "Other",
  };

  const secondaryParts: string[] = [];
  if (equipment.hourlyRate) {
    secondaryParts.push(`₹${equipment.hourlyRate.toLocaleString("en-IN")}/${t("discovery.hourUnit") || "hr"}`);
  }
  if (equipment.perAcreRate) {
    secondaryParts.push(`₹${equipment.perAcreRate.toLocaleString("en-IN")}/${t("discovery.acreUnit") || "acre"}`);
  }

  return (
    <ListingCard
      title={equipment.name}
      categoryLabel={categoryLabels[equipment.category] || equipment.category}
      providerName={equipment.owner}
      district={equipment.district}
      mandal={equipment.mandal}
      village={equipment.village}
      priceDisplay={`₹${equipment.dailyRate.toLocaleString("en-IN")}`}
      priceUnit={`/ ${t("discovery.dayUnit") || "day"}`}
      secondaryPriceLine={
        secondaryParts.length > 0
          ? `${t("discovery.indicativeRatePrefix") || "Indicative"}: ${secondaryParts.join(" • ")}`
          : t("discovery.indicativePriceShort") || "Indicative provider price"
      }
      availabilityLabel={
        equipment.available
          ? t("discovery.available") || "Available"
          : t("discovery.unavailable") || "Unavailable"
      }
      isAvailable={equipment.available}
      shortDescription={
        equipment.suitableWork || equipment.description || undefined
      }
      imageUrl={equipment.image}
      isIllustrative={equipment.isIllustrativeImage}
      fallbackIcon={<Tractor size={34} strokeWidth={2.2} />}
      detailsHref={`/dashboard/machinery/${equipment.id}`}
      contactPhone={equipment.contactPhone}
      isSample={equipment.isSample}
      metaLine={
        equipment.operatorIncluded
          ? t("equipment.operatorIncludedShort") || "Operator Included"
          : t("equipment.operatorNotIncludedShort") || "Equipment Only"
      }
    />
  );
}
