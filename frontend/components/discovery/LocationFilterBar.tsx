"use client";

import React from "react";
import { MapPin, Navigation, RotateCcw } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import {
  SUPPORTED_STATES,
  DISTRICTS_BY_STATE,
  MANDALS_BY_DISTRICT,
  LocationFilterCriteria,
  GeoCoordinates,
} from "@/lib/locations";

interface LocationFilterBarProps {
  value: LocationFilterCriteria;
  onChange: (next: LocationFilterCriteria) => void;
  showVillageInput?: boolean;
  userCoords?: GeoCoordinates | null;
  onRequestGps?: () => void;
  gpsStatus?: "idle" | "loading" | "granted" | "denied" | "unsupported";
}

export default function LocationFilterBar({
  value,
  onChange,
  showVillageInput = true,
  userCoords,
  onRequestGps,
  gpsStatus = "idle",
}: LocationFilterBarProps) {
  const { t } = useTranslation();

  const availableDistricts =
    value.state && value.state !== "all"
      ? DISTRICTS_BY_STATE[value.state] || []
      : Object.values(DISTRICTS_BY_STATE).flat();

  const availableMandals =
    value.district && value.district !== "all"
      ? MANDALS_BY_DISTRICT[value.district] || []
      : [];

  const hasActiveFilter =
    (value.state && value.state !== "all") ||
    (value.district && value.district !== "all") ||
    (value.mandal && value.mandal !== "all") ||
    Boolean(value.village?.trim());

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-3.5 shadow-2xs flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#174D25]">
          <MapPin size={14} className="text-[#24833A]" />
          <span>{t("discovery.locationFilters") || "Location Filters"}</span>
        </div>

        <div className="flex items-center gap-2">
          {onRequestGps && (
            <button
              type="button"
              onClick={onRequestGps}
              disabled={gpsStatus === "loading"}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                userCoords
                  ? "border-[#24833A] bg-[#E4F0DD] text-[#174D25]"
                  : "border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
              title={
                t("discovery.useGpsTooltip") ||
                "Optional: sort nearby listings using your GPS location"
              }
            >
              <Navigation size={11} className="text-[#24833A]" />
              <span>
                {gpsStatus === "loading"
                  ? t("discovery.locating") || "Locating..."
                  : userCoords
                  ? t("discovery.gpsSorted") || "Sorted by GPS"
                  : t("discovery.useGpsOptional") || "Near Me (Optional GPS)"}
              </span>
            </button>
          )}

          {hasActiveFilter && (
            <button
              type="button"
              onClick={() =>
                onChange({ state: "all", district: "all", mandal: "all", village: "" })
              }
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#24833A] hover:underline cursor-pointer"
            >
              <RotateCcw size={11} />
              <span>{t("discovery.resetLocation") || "Reset"}</span>
            </button>
          )}
        </div>
      </div>

      {gpsStatus === "denied" && (
        <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
          {t("discovery.gpsDeniedFallback") ||
            "Location permission not granted. Select State, District, and Mandal manually below."}
        </p>
      )}

      {gpsStatus === "unsupported" && (
        <p className="text-[11px] text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5">
          {t("discovery.gpsUnsupportedFallback") ||
            "GPS is unavailable on this browser. Use State, District, and Mandal filters below."}
        </p>
      )}

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          showVillageInput ? "md:grid-cols-4" : "md:grid-cols-3"
        } gap-2`}
      >
        {/* State */}
        <select
          aria-label={t("discovery.selectState") || "Select State"}
          value={value.state || "all"}
          onChange={(e) =>
            onChange({
              state: e.target.value,
              district: "all",
              mandal: "all",
              village: value.village || "",
            })
          }
          className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-semibold text-gray-800 focus:border-[#24833A] focus:bg-white focus:outline-none"
        >
          <option value="all">{t("discovery.allStates") || "All States"}</option>
          {SUPPORTED_STATES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        {/* District */}
        <select
          aria-label={t("discovery.selectDistrict") || "Select District"}
          value={value.district || "all"}
          onChange={(e) =>
            onChange({
              ...value,
              district: e.target.value,
              mandal: "all",
            })
          }
          className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-semibold text-gray-800 focus:border-[#24833A] focus:bg-white focus:outline-none"
        >
          <option value="all">{t("discovery.allDistricts") || "All Districts"}</option>
          {availableDistricts.map((dist) => (
            <option key={dist} value={dist}>
              {dist}
            </option>
          ))}
        </select>

        {/* Mandal */}
        <select
          aria-label={t("discovery.selectMandal") || "Select Mandal"}
          value={value.mandal || "all"}
          onChange={(e) =>
            onChange({
              ...value,
              mandal: e.target.value,
            })
          }
          className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-semibold text-gray-800 focus:border-[#24833A] focus:bg-white focus:outline-none"
        >
          <option value="all">{t("discovery.allMandals") || "All Mandals"}</option>
          {availableMandals.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        {/* Optional Village */}
        {showVillageInput && (
          <input
            type="text"
            value={value.village || ""}
            onChange={(e) =>
              onChange({
                ...value,
                village: e.target.value,
              })
            }
            placeholder={t("discovery.villagePlaceholder") || "Village (optional)"}
            aria-label={t("discovery.villagePlaceholder") || "Village"}
            className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-semibold text-gray-800 placeholder:text-gray-400 focus:border-[#24833A] focus:bg-white focus:outline-none"
          />
        )}
      </div>
    </div>
  );
}
