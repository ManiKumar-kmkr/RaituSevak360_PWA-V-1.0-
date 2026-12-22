"use client";

import React from "react";
import { Trees } from "lucide-react";
import { LandPlot } from "@/types/land";
import { useTranslation } from "@/hooks/useTranslation";
import ListingCard from "@/components/discovery/ListingCard";

interface LandCardProps {
  land: LandPlot;
}

export default function LandCard({ land }: LandCardProps) {
  const { t } = useTranslation();
  const isAvailable = land.availability === "available";

  const availabilityLabel =
    land.availability === "available"
      ? t("discovery.available") || "Available"
      : land.availability === "reserved"
      ? t("land.statusReserved") || "Reserved"
      : t("land.statusLeased") || "Leased Out";

  const shortDesc =
    land.description ||
    [
      land.irrigation,
      land.suitableCrops?.length ? `${t("land.cropsLabel") || "Crops"}: ${land.suitableCrops.slice(0, 3).join(", ")}` : "",
    ]
      .filter(Boolean)
      .join(" • ");

  return (
    <ListingCard
      title={land.title}
      categoryLabel={land.soilTypeName}
      providerName={land.ownerName}
      district={land.district}
      mandal={land.mandal}
      village={land.village}
      priceDisplay={`₹${land.pricePerAcrePerYear.toLocaleString("en-IN")}`}
      priceUnit={`${t("discovery.acreUnit") || "acre"} / ${t("land.yearUnit") || "yr"}`}
      secondaryPriceLine={`${land.acreage} ${t("land.acresUnit") || "Acres"} • ${
        t("discovery.indicativePriceShort") || "Indicative provider price"
      }`}
      availabilityLabel={availabilityLabel}
      isAvailable={isAvailable}
      shortDescription={shortDesc}
      imageUrl={land.image}
      fallbackIcon={<Trees size={30} />}
      detailsHref={`/dashboard/farm/${land.id}`}
      contactPhone={land.ownerPhone}
      consentGranted={land.contactConsent !== false}
      isSample={land.isSample}
      metaLine={`${land.acreage} ${t("land.acresUnit") || "Acres"}`}
    />
  );
}
