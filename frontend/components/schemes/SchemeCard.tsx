"use client";

import React from "react";
import {
  Landmark,
  Calendar,
  ChevronRight,
  Building,
  ExternalLink,
  AlertTriangle,
  Archive,
  ShieldCheck,
} from "lucide-react";
import { GovernmentScheme } from "@/types/government-scheme";
import { useTranslation } from "@/hooks/useTranslation";

interface SchemeCardProps {
  scheme: GovernmentScheme;
  onViewDetails: (scheme: GovernmentScheme) => void;
}

export default function SchemeCard({ scheme, onViewDetails }: SchemeCardProps) {
  const { t, language } = useTranslation();
  const isTe = language === "te" && Boolean(scheme.localizedTe);
  const localized = isTe ? scheme.localizedTe! : null;

  const isCentral = scheme.governmentLevel === "central";
  const status = scheme.status;

  const displayName = localized?.name || scheme.name;
  const displayMinistry = localized?.ministry || scheme.ministry;
  const displayDesc = localized?.shortDescription || scheme.shortDescription;
  const displayBenefitHeadline = localized?.benefitHeadline || scheme.benefit.headline;
  const displayBenefitAmount = localized?.amountOrSubsidy || scheme.benefit.amountOrSubsidy;
  const displayDeadline = localized?.applicationDeadline || scheme.importantDates.applicationDeadline;
  const hasValidOfficialWebsite =
    Boolean(scheme.officialWebsite) && scheme.officialWebsite.startsWith("https://");

  return (
    <div
      className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs transition-all duration-200 hover:border-[#24833A]/40 hover:shadow-xs"
      data-testid={`scheme-card-${scheme.id}`}
    >
      <div>
        {/* Top Level & Status Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                isCentral
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "bg-emerald-50 text-[#174D25] border border-emerald-200"
              }`}
            >
              {isCentral ? <Building size={11} /> : <Landmark size={11} />}
              <span>
                {isCentral
                  ? t("schemes.centralScheme") || "Central Scheme"
                  : scheme.stateName
                  ? `${localized?.locationState || scheme.stateName} ${
                      t("schemes.stateTagSuffix") || "State"
                    }`
                  : t("schemes.stateScheme") || "State Scheme"}
              </span>
            </span>

            {status === "active" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#24833A] border border-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-[#24833A]" />
                <span>{t("schemes.activeScheme") || "Active"}</span>
              </span>
            ) : status === "closed" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-700 border border-gray-300">
                <Archive size={10} />
                <span>{t("schemes.closedScheme") || "Closed"}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-200">
                <AlertTriangle size={10} />
                <span>{t("schemes.unverifiedScheme") || "Unverified"}</span>
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gray-400">
            <ShieldCheck size={11} className="text-[#24833A]" />
            <span>{scheme.categories[0]}</span>
          </span>
        </div>

        {/* Ministry Sub-header */}
        <p className="mt-2.5 text-[11px] font-semibold text-gray-500 uppercase tracking-wider line-clamp-1">
          {displayMinistry}
        </p>

        {/* Scheme Name */}
        <h2
          className="mt-1 text-base sm:text-lg font-bold text-gray-900 leading-snug hover:text-[#174D25] transition cursor-pointer"
          onClick={() => onViewDetails(scheme)}
        >
          {displayName}
        </h2>

        {/* Short Description */}
        <p className="mt-1.5 text-xs text-gray-600 line-clamp-2 leading-relaxed">
          {displayDesc}
        </p>

        {/* Financial Benefit Summary Box */}
        <div className="mt-3.5 rounded-xl bg-[#F4F9F2] p-3 border border-[#24833A]/15">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#174D25] uppercase tracking-wide">
              {t("schemes.financialBenefit") || "Benefits"}
            </span>
            <span className="text-xs font-black text-[#174D25] bg-white px-2 py-0.5 rounded-lg border border-[#24833A]/20">
              {displayBenefitAmount}
            </span>
          </div>
          <p className="mt-1 text-[11px] font-medium text-gray-700 leading-tight">
            {displayBenefitHeadline}
          </p>
        </div>

        {/* Important Date / Verified Date */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500">
          <div className="flex items-center gap-1.5 min-w-0">
            <Calendar size={13} className="text-gray-400 shrink-0" />
            <span className="truncate">{displayDeadline}</span>
          </div>
          <span className="text-[10px] font-semibold text-gray-400 shrink-0">
            {t("schemes.lastVerified") || "Last Verified"}: {scheme.lastVerified}
          </span>
        </div>
      </div>

      {/* Card Action Footer: Retain ONLY Two Main Actions (View Details & Official Website) */}
      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => onViewDetails(scheme)}
          className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-[#E4F0DD] px-3 py-2 text-xs font-bold text-[#174D25] hover:bg-[#d6e9cd] active:scale-95 transition cursor-pointer shadow-2xs"
          aria-label={`${t("schemes.viewDetails") || "View Details"} - ${displayName}`}
        >
          <span>{t("schemes.viewDetails") || "View Details"}</span>
          <ChevronRight size={14} />
        </button>

        {hasValidOfficialWebsite ? (
          <a
            href={scheme.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#24833A] px-3 py-2 text-xs font-bold text-white hover:bg-[#1e6e30] active:scale-95 transition shadow-2xs"
            aria-label={`${t("schemes.officialWebsite") || "Official Website"} - ${displayName}`}
          >
            <span>{t("schemes.officialWebsite") || "Official Website"}</span>
            <ExternalLink size={13} />
          </a>
        ) : (
          <span className="flex-1 inline-flex items-center justify-center rounded-xl bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-400">
            {t("schemes.officialWebsiteUnavailable") || "Website Unavailable"}
          </span>
        )}
      </div>
    </div>
  );
}
