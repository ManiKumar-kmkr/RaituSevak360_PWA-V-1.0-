"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  UsersRound,
  Search,
  X,
  CheckCircle2,
  RotateCcw,
  Info,
} from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { LabourWorker, LabourWorkType } from "@/types/labour";
import { labourService } from "@/services/labour";
import { useCartStore } from "@/store/cart-store";
import { useAuthStore } from "@/store/auth-store";
import LabourCard from "@/components/labour/LabourCard";
import LabourProviderView from "@/components/labour/LabourProviderView";
import LocationFilterBar from "@/components/discovery/LocationFilterBar";
import { LocationFilterCriteria, GeoCoordinates } from "@/lib/locations";
import { useDirectoryPersistence } from "@/hooks/useDirectoryPersistence";

function LabourContent() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const initialTab = tabParam === "provider" ? "provider" : "discover";

  const currentUser = useAuthStore((state) => state.user);
  const storedWorkerProfile = useCartStore((state) => state.myWorkerProfile);

  // Only surface the locally saved provider profile if owned by current user (or no ownerUserId)
  const myWorkerProfile =
    storedWorkerProfile &&
    (!storedWorkerProfile.ownerUserId ||
      !currentUser?.id ||
      storedWorkerProfile.ownerUserId === currentUser.id)
      ? storedWorkerProfile
      : null;

  const [activeTab, setActiveTab] = useState<"discover" | "provider">(initialTab);
  const [workers, setWorkers] = useState<LabourWorker[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWorkType, setSelectedWorkType] = useState<LabourWorkType>("all");
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("all");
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

  useDirectoryPersistence(
    "/dashboard/labour",
    { searchQuery, selectedWorkType, availabilityFilter, locationFilter },
    (saved) => {
      if (typeof saved.searchQuery === "string") setSearchQuery(saved.searchQuery);
      if (saved.selectedWorkType) setSelectedWorkType(saved.selectedWorkType);
      if (saved.availabilityFilter) setAvailabilityFilter(saved.availabilityFilter);
      if (saved.locationFilter) setLocationFilter(saved.locationFilter);
    },
    !isLoading
  );

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    labourService
      .getWorkers({
        workType: selectedWorkType,
        search: searchQuery,
        availability: availabilityFilter,
        location: locationFilter,
        userCoords,
        userProfile: myWorkerProfile,
      })
      .then((data) => {
        if (isMounted) {
          setWorkers(data);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [
    selectedWorkType,
    searchQuery,
    availabilityFilter,
    locationFilter,
    userCoords,
    myWorkerProfile,
  ]);

  const handleRequestGps = () => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setGpsStatus("unsupported");
      return;
    }
    setGpsStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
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
    setSelectedWorkType("all");
    setAvailabilityFilter("all");
    setLocationFilter({ state: "all", district: "all", mandal: "all", village: "" });
  };

  const WORK_TYPE_TABS: { id: LabourWorkType; label: string }[] = [
    { id: "all", label: t("labour.skillsFilterAll") || "All Skills" },
    { id: "harvesting", label: t("labour.skillsHarvesting") || "Harvesting" },
    { id: "sowing", label: t("labour.skillsSowing") || "Sowing" },
    { id: "weeding", label: t("labour.skillsWeeding") || "Weeding" },
    { id: "spraying", label: t("labour.skillsSpraying") || "Spraying" },
    { id: "general", label: t("labour.skillsGeneral") || "General" },
  ];

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 pb-24">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-3xl bg-white p-5 border border-gray-200 shadow-2xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A] shadow-xs">
            <UsersRound size={26} strokeWidth={2.4} />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              {t("labour.title") || "Farm Labour"}
            </h1>
            <p className="text-xs text-gray-500 font-medium">
              {t("labour.subtitle") ||
                "Find agricultural workers and crews near your mandal or register your work availability"}
            </p>
          </div>
        </div>

        {/* Clean Single Toggle: Find Workers / Register as Labour */}
        <div className="flex items-center rounded-2xl bg-gray-100 p-1 self-start sm:self-auto border border-gray-200/60">
          <button
            type="button"
            onClick={() => setActiveTab("discover")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
              activeTab === "discover"
                ? "bg-white text-[#174D25] shadow-2xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {t("labour.findWorkersTab") || "Find Workers"}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("provider")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
              activeTab === "provider"
                ? "bg-white text-[#174D25] shadow-2xs"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {myWorkerProfile
              ? t("labour.myProfileTab") || "My Labour Profile"
              : t("labour.registerBtn") || "Register as Labour"}
          </button>
        </div>
      </div>

      {activeTab === "discover" && (
        <>
          {/* Search, Skills & Availability Bar */}
          <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 border border-gray-200 shadow-2xs">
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
                  t("labour.searchPlaceholder") ||
                  "Search workers by skill, district, mandal..."
                }
                className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-10 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#24833A] focus:ring-2 focus:ring-[#24833A]/20 transition"
                aria-label={t("labour.searchPlaceholder") || "Search farm labour"}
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

            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
              <div className="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
                {WORK_TYPE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedWorkType(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition flex-shrink-0 cursor-pointer active:scale-95 ${
                      selectedWorkType === tab.id
                        ? "bg-[#24833A] text-white shadow-xs"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200/70"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setAvailabilityFilter((prev) =>
                    prev === "all" ? "available" : "all"
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold flex-shrink-0 cursor-pointer ${
                  availabilityFilter === "available"
                    ? "border-[#24833A] bg-emerald-50 text-[#174D25]"
                    : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                <CheckCircle2 size={13} />
                <span>{t("labour.availableOnly") || "Available Only"}</span>
              </button>
            </div>
          </div>

          {/* Location Filters */}
          <LocationFilterBar
            value={locationFilter}
            onChange={setLocationFilter}
            userCoords={userCoords}
            onRequestGps={handleRequestGps}
            gpsStatus={gpsStatus}
          />

          {/* Wage & Direct Contact Disclaimer */}
          <div className="flex items-start gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-[11px] text-gray-600">
            <Info size={14} className="text-[#24833A] shrink-0 mt-0.5" />
            <span>
              {t("labour.directContactNote") ||
                "Wages shown are indicative rates. Per-worker wages and total crew wages are listed separately. Confirm availability, work scope, and daily wages directly by Call or WhatsApp."}
            </span>
          </div>

          {/* Worker Cards Grid */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center p-12 text-center">
              <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent mb-3" />
              <p className="text-xs text-gray-500 font-medium">
                {t("labour.loading") || "Loading farm labour listings..."}
              </p>
            </div>
          ) : workers.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-2xs">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-gray-400 mb-3">
                <UsersRound size={28} />
              </div>
              <h2 className="text-sm font-bold text-gray-900">
                {t("labour.emptyTitle") || "No Workers Found"}
              </h2>
              <p className="mt-1 max-w-xs text-xs text-gray-500">
                {t("labour.emptyDesc") ||
                  "No workers matched your skill, availability, or location filters."}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>{t("labour.resetFilters") || "Reset Filters"}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {workers.map((worker) => (
                <LabourCard key={worker.id} worker={worker} />
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === "provider" && (
        <LabourProviderView onSwitchToDiscover={() => setActiveTab("discover")} />
      )}
    </div>
  );
}

export default function LabourPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent" />
        </div>
      }
    >
      <LabourContent />
    </Suspense>
  );
}
