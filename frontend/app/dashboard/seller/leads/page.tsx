"use client";

import React, { useState } from "react";
import { Wheat, Search, Info } from "lucide-react";

import { useSellerStore } from "@/store/seller-store";
import { useTranslation } from "@/hooks/useTranslation";
import { DEV_SAMPLES_ENABLED } from "@/services/marketplace";
import { resolveListingImage } from "@/lib/listing-images";
import { formatListingLocation } from "@/lib/locations";
import ListingCard from "@/components/discovery/ListingCard";

const CROP_CATEGORIES = ["All", "Grains", "Vegetables", "Fruits"];

export default function SellerFarmerProducePage() {
  const { t } = useTranslation();
  const buyLeads = useSellerStore((state) => state.buyLeads || []);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter out sample listings automatically in production mode
  const visibleProduce = buyLeads.filter((item) => {
    if (item.isSample && !DEV_SAMPLES_ENABLED) {
      return false;
    }
    const matchesCat =
      selectedCategory === "All" || item.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      item.crop.toLowerCase().includes(q) ||
      (item.variety || "").toLowerCase().includes(q) ||
      item.farmerName.toLowerCase().includes(q) ||
      formatListingLocation({
        village: item.village,
        mandal: item.mandal,
        district: item.district,
        state: item.state,
        location: item.farmerLocation,
      })
        .toLowerCase()
        .includes(q);
    return matchesCat && matchesQuery;
  });

  const sampleCount = visibleProduce.filter((i) => i.isSample).length;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 pb-32 md:pb-24">
      {/* Header */}
      <div className="rounded-3xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF7EE] text-[#24833A]">
          <Wheat size={24} />
        </div>
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-gray-900">
            {t("seller.producePage.title") || "Farmer Produce"}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {t("seller.producePage.subtitle") ||
              "Discover harvested crops offered by farmers and contact them directly by phone or WhatsApp."}
          </p>
        </div>
      </div>

      {/* Honest Integration Status Notice */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-950">
        <Info size={16} className="shrink-0 mt-0.5 text-amber-700" />
        <div className="flex flex-col gap-0.5">
          <span className="font-bold">
            {t("seller.producePage.integrationNoteTitle") ||
              "Farmer Produce Publishing Not Connected Yet"}
          </span>
          <span className="text-amber-900/90 leading-relaxed">
            {sampleCount > 0
              ? t("seller.producePage.sampleNotice") ||
                "Live produce publishing from Farmer crop records is not yet connected to the backend. Development sample listings below have calling disabled until real farmer produce records are published."
              : t("seller.producePage.noLiveNotice") ||
                "No farmer-published produce listings are available yet. Farmer produce publishing requires backend produce listing support."}
          </span>
        </div>
      </div>

      {/* Search & Category Pills */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              t("seller.producePage.searchPlaceholder") ||
              "Search crop, variety, farmer name, or district..."
            }
            className="h-11 w-full rounded-2xl border border-gray-200 bg-white pl-10 pr-4 text-xs sm:text-sm text-gray-800 focus:border-[#24833A] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CROP_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#24833A] text-white"
                  : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Produce Cards */}
      {visibleProduce.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-10 text-center flex flex-col items-center gap-2">
          <Wheat size={32} className="text-gray-400" />
          <h2 className="text-sm font-bold text-gray-900">
            {t("seller.producePage.emptyTitle") || "No Farmer Produce Listings Found"}
          </h2>
          <p className="text-xs text-gray-500 max-w-md">
            {t("seller.producePage.emptyDesc") ||
              "When farmers publish available harvest produce through an active backend connection, listings will appear here."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleProduce.map((item) => {
            const imgResolved = resolveListingImage(
              item.fieldImageUrl,
              "produce",
              item.category,
              item.crop
            );
            const imgSrc = imgResolved.src || "/images/listings/paddy.svg";
            const isAvailable = (item.availability || "available") === "available";
            const harvestText = item.harvestDate
              ? `${t("seller.producePage.harvestLabel") || "Harvest"}: ${item.harvestDate}`
              : undefined;
            const qtyText = `${item.quantity} ${item.unit}`;

            return (
              <ListingCard
                key={item.id}
                title={item.variety && !item.crop.includes(item.variety) ? `${item.crop} (${item.variety})` : item.crop}
                categoryLabel={item.category}
                providerName={item.farmerName}
                district={item.district || item.farmerLocation}
                mandal={item.mandal}
                village={item.village}
                priceDisplay={`₹${item.expectedPricePerUnit.toLocaleString("en-IN")}`}
                priceUnit={`/ ${item.unit}`}
                secondaryPriceLine={`${t("seller.producePage.availableQty") || "Available"}: ${qtyText}`}
                availabilityLabel={
                  isAvailable
                    ? t("discovery.available") || "Available"
                    : t("discovery.unavailable") || "Unavailable"
                }
                isAvailable={isAvailable}
                shortDescription={item.description}
                imageUrl={imgSrc}
                isIllustrative={imgResolved.isIllustrative}
                fallbackIcon={<Wheat size={28} />}
                detailsHref={`/dashboard/seller/leads/${item.id}`}
                contactPhone={item.farmerPhone}
                consentGranted={true}
                isSample={item.isSample}
                metaLine={harvestText}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
