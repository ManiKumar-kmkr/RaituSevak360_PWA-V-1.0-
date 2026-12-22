"use client";

import React, { useState, useEffect } from "react";
import { Tractor, Wrench, Search, X, RefreshCw, Info } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { EquipmentItem, EquipmentCategory } from "@/types/marketplace";
import marketplaceService from "@/services/marketplace";
import MachineryCard from "@/components/machinery/MachineryCard";
import LocationFilterBar from "@/components/discovery/LocationFilterBar";
import { LocationFilterCriteria, GeoCoordinates } from "@/lib/locations";
import { useSellerStore } from "@/store/seller-store";
import { useDirectoryPersistence } from "@/hooks/useDirectoryPersistence";

export default function MachineryPage() {
  const { t } = useTranslation();
  const sellerEquipment = useSellerStore((state) => state.equipment);

  const [equipmentList, setEquipmentList] = useState<EquipmentItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<EquipmentCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState<LocationFilterCriteria>({
    state: "all",
    district: "all",
    mandal: "all",
    village: "",
  });
  const [userCoords, setUserCoords] = useState<GeoCoordinates | null>(null);
  const [gpsStatus, setGpsStatus] = useState<
    "idle" | "loading" | "granted" | "denied" | "unsupported"
  >("idle");
  const [isLoading, setIsLoading] = useState(true);

  useDirectoryPersistence(
    "/dashboard/machinery",
    { activeCategory, searchQuery, locationFilter },
    (saved) => {
      if (saved.activeCategory) setActiveCategory(saved.activeCategory);
      if (typeof saved.searchQuery === "string") setSearchQuery(saved.searchQuery);
      if (saved.locationFilter) setLocationFilter(saved.locationFilter);
    },
    !isLoading
  );

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await marketplaceService.getEquipment(
          activeCategory,
          searchQuery,
          locationFilter,
          userCoords
        );
        if (isMounted) setEquipmentList(data);
      } catch (err) {
        console.error("Failed to load equipment listings", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, [activeCategory, searchQuery, locationFilter, userCoords, sellerEquipment]);

  const handleRequestGps = () => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setGpsStatus("unsupported");
      return;
    }
    setGpsStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setGpsStatus("granted");
      },
      () => {
        setGpsStatus("denied");
      },
      { timeout: 6000, maximumAge: 300000 }
    );
  };

  const categories: { id: EquipmentCategory; label: string }[] = [
    { id: "all", label: t("equipment.categories.all") || "All Equipment" },
    { id: "tractor", label: t("equipment.categories.tractor") || "Tractors" },
    { id: "harvester", label: t("equipment.categories.harvester") || "Harvesters" },
    { id: "sprayer", label: t("equipment.categories.sprayer") || "Drone Sprayers" },
    { id: "implement", label: t("equipment.categories.implement") || "Implements" },
    { id: "other", label: t("equipment.categories.other") || "Other" },
  ];

  const handleResetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setLocationFilter({ state: "all", district: "all", mandal: "all", village: "" });
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl bg-white p-5 border border-gray-200 shadow-2xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F0DD] text-[#24833A] shadow-xs">
            <Tractor size={26} strokeWidth={2.4} />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              {t("equipment.title") || "Farm Equipment Directory"}
            </h1>
            <p className="text-xs text-gray-500 font-medium">
              {t("equipment.subtitle") ||
                "Discover tractors, harvesters, drone sprayers and implements and contact owners directly"}
            </p>
          </div>
        </div>
      </div>

      {/* Informational Custom Hiring Centers (CHC) Note */}
      <div className="rounded-2xl border border-gray-200/90 bg-gradient-to-r from-amber-50/60 via-white to-emerald-50/30 p-4 shadow-2xs">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
            <Wrench size={18} />
          </div>
          <div>
            <h2 className="text-xs font-bold text-gray-900">
              {t("equipment.chcInfoTitle") ||
                "About Government Custom Hiring Centers (CHC)"}
            </h2>
            <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">
              {t("equipment.chcInfoDesc") ||
                "Government-supported CHCs operate through state agricultural departments and local cooperatives. Independent listings below are provider-supplied and are not automatically government-certified or subsidized."}
            </p>
          </div>
        </div>
      </div>

      {/* Search & Category Filters */}
      <div className="flex flex-col gap-3">
        <div className="relative w-full">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              t("equipment.searchPlaceholder") ||
              "Search tractor, harvester, drone sprayer, district or mandal..."
            }
            className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-10 text-xs sm:text-sm font-medium text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#24833A] focus:ring-2 focus:ring-[#24833A]/20 shadow-2xs transition"
            aria-label={t("equipment.searchPlaceholder") || "Search equipment"}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:text-gray-700 cursor-pointer"
              aria-label="Clear search"
            >
              <X size={12} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 sm:px-4 text-xs font-bold whitespace-nowrap transition active:scale-95 cursor-pointer ${
                  isActive
                    ? "bg-[#24833A] text-white shadow-2xs"
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Realistic Location Filter Bar */}
      <LocationFilterBar
        value={locationFilter}
        onChange={setLocationFilter}
        userCoords={userCoords}
        onRequestGps={handleRequestGps}
        gpsStatus={gpsStatus}
      />

      {/* Indicative Pricing Disclaimer */}
      <div className="flex items-start gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-[11px] text-gray-600">
        <Info size={14} className="text-[#24833A] shrink-0 mt-0.5" />
        <span>
          {t("equipment.directContactNote") ||
            "All prices shown are indicative provider rates. Call or WhatsApp the equipment owner directly to confirm availability, exact charges, and field timing."}
        </span>
      </div>

      {/* Equipment Cards Grid */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent" />
          <p className="mt-3 text-xs font-semibold text-gray-500">
            {t("equipment.loading") || "Loading farm equipment listings..."}
          </p>
        </div>
      ) : equipmentList.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-2xs">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Tractor size={28} />
          </div>
          <h2 className="text-sm font-bold text-gray-900">
            {t("equipment.emptyTitle") || "No equipment listings found"}
          </h2>
          <p className="text-xs text-gray-500 max-w-xs">
            {t("equipment.emptyDesc") ||
              "Try adjusting your category, search keyword, or location filters."}
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] transition active:scale-95 cursor-pointer"
          >
            <RefreshCw size={13} />
            <span>{t("equipment.resetFilters") || "Reset Filters"}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {equipmentList.map((eq) => (
            <MachineryCard key={eq.id} equipment={eq} />
          ))}
        </div>
      )}
    </div>
  );
}
