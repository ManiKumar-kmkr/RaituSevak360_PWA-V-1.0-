"use client";

import React from "react";
import { useParams } from "next/navigation";
import { Wheat } from "lucide-react";

import { useSellerStore } from "@/store/seller-store";
import { useTranslation } from "@/hooks/useTranslation";
import { DEV_SAMPLES_ENABLED } from "@/services/marketplace";
import { resolveListingImage } from "@/lib/listing-images";
import { formatListingLocation } from "@/lib/locations";
import ListingDetailsLayout from "@/components/discovery/ListingDetailsLayout";

export default function FarmerProduceDetailPage() {
  const params = useParams<{ id: string }>();
  const { t } = useTranslation();
  const buyLeads = useSellerStore((state) => state.buyLeads || []);

  const item = buyLeads.find((lead) => lead.id === params.id);

  if (!item || (item.isSample && !DEV_SAMPLES_ENABLED)) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 pb-24">
        <div className="rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-2xs">
          <h1 className="text-base font-bold text-gray-900">
            {t("seller.producePage.notFoundTitle") || "Produce Listing Not Found"}
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            {t("seller.producePage.notFoundDesc") ||
              "This farmer produce listing may no longer be available."}
          </p>
        </div>
      </div>
    );
  }

  const notProvided = t("discovery.notProvided") || "Not Provided";
  const imgResolved = resolveListingImage(
    item.fieldImageUrl,
    "produce",
    item.category,
    item.crop
  );
  const imgSrc = imgResolved.src || "/images/listings/paddy.svg";
  const isAvailable = (item.availability || "available") === "available";
  const locationText = formatListingLocation({
    village: item.village,
    mandal: item.mandal,
    district: item.district,
    state: item.state,
    location: item.farmerLocation,
  });

  const specifications = [
    {
      label: t("seller.producePage.cropLabel") || "Crop Name",
      value: item.crop,
    },
    {
      label: t("seller.producePage.varietyLabel") || "Variety",
      value: item.variety || notProvided,
    },
    {
      label: t("seller.producePage.availableQty") || "Available Quantity",
      value: `${item.quantity} ${item.unit}`,
    },
    {
      label: t("seller.producePage.harvestLabel") || "Harvest Date",
      value: item.harvestDate || notProvided,
    },
    {
      label: t("discovery.categoryLabel") || "Category",
      value: item.category || notProvided,
    },
    {
      label: t("seller.producePage.deliveryLabel") || "Collection / Pickup Note",
      value: item.deliveryMode || notProvided,
    },
  ];

  return (
    <ListingDetailsLayout
      backHref="/dashboard/seller/leads"
      backLabel={t("seller.producePage.backToList") || "Back to Farmer Produce"}
      title={item.variety && !item.crop.includes(item.variety) ? `${item.crop} (${item.variety})` : item.crop}
      categoryLabel={item.category}
      images={[imgSrc]}
      isIllustrativeImage={imgResolved.isIllustrative}
      fallbackIcon={<Wheat size={40} />}
      priceDisplay={`₹${item.expectedPricePerUnit.toLocaleString("en-IN")}`}
      priceUnit={`/ ${item.unit}`}
      priceNote={
        t("seller.producePage.indicativePriceDisclaimer") ||
          "Farmer's indicative expected price — confirm grade and moisture directly by calling"
      }
      availabilityLabel={
        isAvailable
          ? t("discovery.available") || "Available"
          : t("discovery.unavailable") || "Unavailable"
      }
      isAvailable={isAvailable}
      isSample={item.isSample}
      locationText={locationText}
      providerName={item.farmerName}
      providerLabel={t("seller.producePage.farmerLabel") || "Farmer"}
      lastUpdated={item.postedTime}
      specifications={specifications}
      description={
        item.description ||
        `${item.crop} (${item.quantity} ${item.unit}) offered in ${locationText}.`
      }
      safetyNotice={
        t("seller.producePage.safetyNotice") ||
        "RaituSevak360 helps buyers and agricultural sellers connect directly with farmers. Inspect produce quality, weight, and payment terms directly outside the platform."
      }
      contactPhone={item.farmerPhone}
      whatsappPhone={item.whatsappPhone || item.farmerPhone}
      consentGranted={true}
    />
  );
}
