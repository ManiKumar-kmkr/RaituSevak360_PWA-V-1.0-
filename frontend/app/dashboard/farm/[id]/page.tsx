"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Trees } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { LandPlot } from "@/types/land";
import { landService } from "@/services/land";
import { useCartStore } from "@/store/cart-store";
import { formatListingLocation } from "@/lib/locations";
import ListingDetailsLayout from "@/components/discovery/ListingDetailsLayout";
import BackButton from "@/components/ui/BackButton";

export default function FarmLandDetailPage() {
  const params = useParams<{ id: string }>();
  const { t } = useTranslation();
  const myLandListings = useCartStore((state) => state.myLandListings || []);

  const [land, setLand] = useState<LandPlot | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setIsLoading(true);
      try {
        const found = await landService.getLandById(params.id, myLandListings);
        if (isMounted) setLand(found || null);
      } catch (err) {
        console.error("Failed to load land details", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    if (params.id) {
      load();
    }
    return () => {
      isMounted = false;
    };
  }, [params.id, myLandListings]);

  if (isLoading) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center p-16 text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent mb-3" />
        <p className="text-xs text-gray-500 font-medium">
          {t("common.loading") || "Please wait..."}
        </p>
      </div>
    );
  }

  if (!land) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <BackButton href="/dashboard/farm" label={t("land.backToList") || "Back to Farm Land"} />
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-2xs">
          <h1 className="text-base font-bold text-gray-900">
            {t("land.notFoundTitle") || "Land Listing Not Found"}
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            {t("land.notFoundDesc") || "This agricultural land listing may no longer be active."}
          </p>
        </div>
      </div>
    );
  }

  const notProvided = t("discovery.notProvided") || "Not Provided";
  const yesText = t("discovery.yes") || "Yes";
  const noText = t("discovery.no") || "No";

  const availabilityLabel =
    land.availability === "available"
      ? t("discovery.available") || "Available"
      : land.availability === "reserved"
      ? t("land.statusReserved") || "Reserved"
      : t("land.statusLeased") || "Leased Out";

  const seasonalText = land.pricePerSeason
    ? `₹${land.pricePerSeason.toLocaleString("en-IN")} / acre / season`
    : notProvided;

  const specifications = [
    {
      label: t("land.detail.acreage") || "Acreage",
      value: `${land.acreage} ${t("land.acresUnit") || "Acres"}`,
    },
    {
      label: t("land.detail.soilType") || "Soil Type",
      value: land.soilTypeName || notProvided,
    },
    {
      label: t("land.detail.irrigation") || "Irrigation",
      value: land.irrigation || notProvided,
    },
    {
      label: t("land.detail.waterSource") || "Water Source",
      value: land.waterSource || notProvided,
    },
    {
      label: t("land.detail.suitableCrops") || "Suitable Crops",
      value:
        land.suitableCrops && land.suitableCrops.length > 0
          ? land.suitableCrops.join(", ")
          : notProvided,
    },
    {
      label: t("land.detail.roadAccess") || "Road Access",
      value: land.roadAccess || notProvided,
    },
    {
      label: t("land.detail.fenced") || "Boundary Fencing",
      value: land.fenced ? yesText : noText,
    },
    {
      label: t("land.detail.seasonalRent") || "Indicative Seasonal Rent",
      value: seasonalText,
    },
    {
      label: t("land.detail.leaseTerms") || "Lease Terms",
      value: land.leaseTerms || notProvided,
    },
  ];

  const descriptionText =
    land.description ||
    [
      land.soilTypeName,
      land.irrigation,
      land.leaseTerms,
    ]
      .filter(Boolean)
      .join(" • ");

  return (
    <ListingDetailsLayout
      backHref="/dashboard/farm"
      backLabel={t("land.backToList") || "Back to Farm Land"}
      title={land.title}
      categoryLabel={land.soilTypeName}
      images={land.images || (land.image ? [land.image] : [])}
      fallbackIcon={<Trees size={42} />}
      priceDisplay={`₹${land.pricePerAcrePerYear.toLocaleString("en-IN")}`}
      priceUnit={`${t("discovery.acreUnit") || "acre"} / ${t("land.yearUnit") || "yr"}`}
      priceNote={
        t("land.detail.indicativePriceDisclaimer") ||
        "Indicative annual lease rate — confirm exact lease terms directly with the landowner"
      }
      availabilityLabel={availabilityLabel}
      isAvailable={land.availability === "available"}
      isSample={land.isSample}
      locationText={formatListingLocation(land)}
      providerName={land.ownerName}
      providerLabel={t("land.detail.landownerLabel") || "Landowner"}
      lastUpdated={land.lastUpdated}
      specifications={specifications}
      description={descriptionText}
      safetyNotice={
        t("land.detail.safetyNotice") ||
        "RaituSevak360 helps farmers discover agricultural land and contact landowners directly. Verify land records, survey boundaries, irrigation rights, and written lease terms directly before finalizing any agreement."
      }
      contactPhone={land.ownerPhone}
      whatsappPhone={land.whatsappPhone || land.ownerPhone}
      consentGranted={land.contactConsent !== false}
    />
  );
}
