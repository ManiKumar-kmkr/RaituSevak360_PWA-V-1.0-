"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Trees,
  MapPin,
  Search,
  X,
  RotateCcw,
  Plus,
} from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { LandPlot, SoilType } from "@/types/land";
import { landService } from "@/services/land";
import { useCartStore } from "@/store/cart-store";
import { LocationFilterCriteria, GeoCoordinates } from "@/lib/locations";
import LocationFilterBar from "@/components/discovery/LocationFilterBar";
import LandCard from "@/components/land/LandCard";
import LandProviderView from "@/components/land/LandProviderView";
import ListLandModal from "@/components/land/ListLandModal";
import { useDirectoryPersistence } from "@/hooks/useDirectoryPersistence";

function FarmContent() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const initialTab =
    tabParam === "provider"
      ? "provider"
      : tabParam === "myplots"
      ? "myplots"
      : "rent";

  const [activeTab, setActiveTab] = useState<"rent" | "provider" | "myplots">(
    initialTab
  );
  const [landPlots, setLandPlots] = useState<LandPlot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSoilType, setSelectedSoilType] = useState<SoilType>("all");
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
  const [isListModalOpen, setIsListModalOpen] = useState(false);

  const myLandListings = useCartStore((state) => state.myLandListings || []);

  useDirectoryPersistence(
    "/dashboard/farm",
    { searchQuery, selectedSoilType, locationFilter },
    (saved) => {
      if (typeof saved.searchQuery === "string") setSearchQuery(saved.searchQuery);
      if (saved.selectedSoilType) setSelectedSoilType(saved.selectedSoilType);
      if (saved.locationFilter) setLocationFilter(saved.locationFilter);
    },
    !isLoading
  );

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    landService
      .getLandListings({
        soilType: selectedSoilType,
        search: searchQuery,
        location: locationFilter,
        userCoords,
        userListings: myLandListings,
      })
      .then((data) => {
        if (isMounted) {
          setLandPlots(data);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedSoilType, searchQuery, locationFilter, userCoords, myLandListings]);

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

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedSoilType("all");
    setLocationFilter({ state: "all", district: "all", mandal: "all", village: "" });
  };

  const SOIL_TYPE_TABS: { id: SoilType; label: string }[] = [
    { id: "all", label: t("land.soils.all") || "All Soils" },
    { id: "black_cotton", label: t("land.soils.black_cotton") || "Black Cotton" },
    { id: "red_loam", label: t("land.soils.red_loam") || "Red Loam" },
    { id: "alluvial", label: t("land.soils.alluvial") || "Alluvial" },
    { id: "sandy_loam", label: t("land.soils.sandy_loam") || "Sandy Loam" },
    { id: "clay", label: t("land.soils.clay") || "Heavy Clay" },
  ];

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 pb-24">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-3xl bg-white p-5 border border-gray-200 shadow-2xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A] shadow-xs">
            <Trees size={26} strokeWidth={2.4} />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              {t("land.title") || "Farm Land"}
            </h1>
            <p className="text-xs text-gray-500 font-medium">
              {t("land.subtitle") ||
                "Discover agricultural land plots and contact landowners directly"}
            </p>
          </div>
        </div>

        {/* View Switch: Browse Land / List Your Land / My Farm Plots */}
        <div className="flex items-center rounded-2xl bg-gray-100 p-1 self-start sm:self-auto border border-gray-200/60 overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => setActiveTab("rent")}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition flex-shrink-0 cursor-pointer ${
              activeTab === "rent"
                ? "bg-white text-gray-900 shadow-2xs"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            {t("land.tabBrowse") || "Browse Land"}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("provider")}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition flex-shrink-0 cursor-pointer ${
              activeTab === "provider"
                ? "bg-white text-gray-900 shadow-2xs"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            <span>
              {myLandListings.length > 0
                ? t("land.tabMyListings") || "My Listings"
                : t("land.tabListLand") || "List Your Land"}
            </span>
            {myLandListings.length > 0 && (
              <span className="rounded-full bg-blue-100 px-1.5 py-0.2 text-[10px] font-bold text-blue-800">
                {myLandListings.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("myplots")}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition flex-shrink-0 cursor-pointer ${
              activeTab === "myplots"
                ? "bg-white text-gray-900 shadow-2xs"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            {t("land.tabMyPlots") || "My Farm Plots"}
          </button>
        </div>
      </div>

      {activeTab === "rent" && (
        <>
          {/* Secondary Entry Point to List Your Land */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-2xl border border-blue-200/80 bg-blue-50/70 p-3.5 text-xs text-blue-900">
            <div className="flex items-center gap-2">
              <Trees size={16} className="text-blue-700 flex-shrink-0" />
              <div>
                <span className="font-bold">
                  {t("land.listCalloutTitle") || "Have agricultural land available?"}
                </span>
                <p className="text-[11px] text-blue-800/80">
                  {t("land.listCalloutDesc") ||
                    "Share your land details so nearby farmers can call or message you directly."}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (myLandListings.length > 0) {
                  setActiveTab("provider");
                } else {
                  setIsListModalOpen(true);
                }
              }}
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-white shadow-2xs hover:bg-blue-800 cursor-pointer flex-shrink-0 self-start sm:self-auto"
            >
              <Plus size={13} />
              <span>
                {myLandListings.length > 0
                  ? t("land.tabMyListings") || "My Listings"
                  : t("land.tabListLand") || "List Your Land"}
              </span>
            </button>
          </div>

          {/* Search & Soil Filter Bar */}
          <div className="flex flex-col gap-2.5 rounded-2xl bg-white p-4 border border-gray-200 shadow-2xs">
            <div className="relative flex items-center w-full">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  t("land.searchPlaceholder") ||
                  "Search by location, soil, or crop (e.g. Tenali, black soil, paddy, Warangal)..."
                }
                className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-10 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#24833A] focus:ring-2 focus:ring-[#24833A]/20 transition"
                aria-label={t("land.searchPlaceholder") || "Search land"}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:text-gray-700 cursor-pointer"
                  aria-label="Clear search query"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1">
              {SOIL_TYPE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedSoilType(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition flex-shrink-0 cursor-pointer active:scale-95 ${
                    selectedSoilType === tab.id
                      ? "bg-[#24833A] text-white shadow-xs"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200/70"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* State / District / Mandal / Village Location Filter Bar */}
          <LocationFilterBar
            value={locationFilter}
            onChange={setLocationFilter}
            userCoords={userCoords}
            gpsStatus={gpsStatus}
            onRequestGps={handleRequestGps}
          />

          {/* Discovery Notice */}
          <div className="rounded-2xl border border-[#24833A]/20 bg-[#F4FBF5] px-4 py-2.5 text-xs text-gray-700">
            {t("land.directContactNote") ||
              "Annual and seasonal lease prices shown are indicative provider rates. Call or message landowners directly to verify records and confirm terms."}
          </div>

          {/* Land Cards Grid or Empty State */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center p-12 text-center">
              <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent mb-3" />
              <p className="text-xs text-gray-500 font-medium">
                {t("land.loading") || "Loading agricultural land listings..."}
              </p>
            </div>
          ) : landPlots.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-2xs">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-gray-400 mb-3">
                <Trees size={28} />
              </div>
              <h3 className="text-sm font-bold text-gray-900">
                {t("land.emptyTitle") || "No Land Listings Found"}
              </h3>
              <p className="mt-1 max-w-xs text-xs text-gray-500">
                {t("land.emptyDesc") ||
                  "No agricultural plots matched your search, soil, or location filters."}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>{t("land.resetFilters") || "Reset Filters"}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {landPlots.map((land) => (
                <LandCard key={land.id} land={land} />
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === "provider" && (
        <LandProviderView onSwitchToRent={() => setActiveTab("rent")} />
      )}

      {activeTab === "myplots" && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-[#24833A]/20 bg-[#F4FBF5] p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#174D25] font-bold text-sm">
                <MapPin size={18} className="text-[#24833A]" />
                <span>Plot #1: South Canal Acreage (5.5 Acres)</span>
              </div>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-[#174D25]">
                Sample Plot Record
              </span>
            </div>
            <p className="text-xs text-gray-600 mt-2 leading-relaxed">
              Black cotton soil • Borewell + Drip Irrigation • Crop: Paddy (Kharif)
            </p>
            <div className="mt-3 flex items-center gap-4 text-[11px] text-gray-500 border-t border-[#24833A]/15 pt-2">
              <span>Survey Ref: 42/B</span>
              <span>•</span>
              <span>Soil Record Reference</span>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-900 font-bold text-sm">
                <MapPin size={18} className="text-gray-400" />
                <span>Plot #2: East Highway Orchard (2.0 Acres)</span>
              </div>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                Sample Plot Record
              </span>
            </div>
            <p className="text-xs text-gray-600 mt-2 leading-relaxed">
              Red sandy loam • Sub-surface Drip • Prepared for Chilli Season
            </p>
            <div className="mt-3 flex items-center gap-4 text-[11px] text-gray-500 border-t border-gray-100 pt-2">
              <span>Survey Ref: 43/A</span>
              <span>•</span>
              <span>Seasonal Prep Reference</span>
            </div>
          </div>
        </div>
      )}

      <ListLandModal
        isOpen={isListModalOpen}
        onClose={() => setIsListModalOpen(false)}
        onSuccess={() => {
          setIsListModalOpen(false);
          setActiveTab("provider");
        }}
      />
    </div>
  );
}

export default function FarmPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent" />
        </div>
      }
    >
      <FarmContent />
    </Suspense>
  );
}
