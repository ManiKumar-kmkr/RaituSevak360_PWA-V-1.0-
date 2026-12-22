"use client";

import React from "react";
import { MapPin, User, Calendar, ShieldAlert } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import ContactActions from "./ContactActions";
import SafeListingImage, { isRenderableListingSrc } from "./SafeListingImage";

export interface SpecificationRow {
  label: string;
  value: string;
}

interface ListingDetailsLayoutProps {
  backHref?: string;
  backLabel?: string;
  title: string;
  categoryLabel: string;
  images?: string[];
  isIllustrativeImage?: boolean;
  fallbackIcon: React.ReactNode;
  priceDisplay: string;
  priceUnit?: string;
  priceNote?: string;
  availabilityLabel: string;
  isAvailable: boolean;
  isSample?: boolean;
  locationText: string;
  providerName: string;
  providerLabel: string;
  lastUpdated?: string;
  specifications: SpecificationRow[];
  description: string;
  safetyNotice?: string;
  contactPhone?: string | null;
  whatsappPhone?: string | null;
  consentGranted?: boolean;
}

export default function ListingDetailsLayout({
  title,
  categoryLabel,
  images = [],
  isIllustrativeImage = false,
  fallbackIcon,
  priceDisplay,
  priceUnit,
  priceNote,
  availabilityLabel,
  isAvailable,
  isSample = false,
  locationText,
  providerName,
  providerLabel,
  lastUpdated,
  specifications,
  description,
  safetyNotice,
  contactPhone,
  whatsappPhone,
  consentGranted = true,
}: ListingDetailsLayoutProps) {
  const { t } = useTranslation();
  const validImages = images.filter((src) => isRenderableListingSrc(src));
  const [selectedImageIdx, setSelectedImageIdx] = React.useState(0);
  const activeImage = validImages[selectedImageIdx];

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 pb-32 md:pb-24">
      {/* Hero Photo & Core Header */}
      <div className="rounded-3xl border border-gray-200 bg-white p-4 sm:p-6 shadow-2xs flex flex-col gap-4">
        <div className="relative flex h-56 sm:h-72 w-full items-center justify-center overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-[#F4FBF5] to-[#E4F0DD]/50">
          <SafeListingImage
            src={activeImage}
            alt={title}
            fallbackIcon={fallbackIcon}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
            isIllustrative={isIllustrativeImage}
            illustrativeLabel={
              t("discovery.illustrativeImage") || "Illustrative Image"
            }
          />

          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold shadow-xs">
            <span
              className={`h-2 w-2 rounded-full ${
                isAvailable ? "bg-[#24833A]" : "bg-amber-500"
              }`}
            />
            <span className={isAvailable ? "text-[#174D25]" : "text-amber-800"}>
              {availabilityLabel}
            </span>
          </div>

          {isSample && (
            <span className="absolute top-3 right-3 rounded-full border border-amber-200 bg-amber-50/95 px-3 py-1 text-[11px] font-bold text-amber-900 shadow-2xs">
              {t("discovery.sampleListingBadge") || "Sample Listing"}
            </span>
          )}
        </div>

        {/* Thumbnail Gallery if multiple images */}
        {validImages.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {validImages.map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedImageIdx(idx)}
                className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                  selectedImageIdx === idx
                    ? "border-[#24833A]"
                    : "border-gray-200 opacity-70 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${title} ${idx + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-bold text-[#174D25] uppercase tracking-wide">
            {categoryLabel}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-tight">
          {title}
        </h1>

        {/* Indicative Price / Wage */}
        <div className="rounded-2xl bg-[#F4FBF5] border border-[#24833A]/20 p-4">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-2xl sm:text-3xl font-black text-[#174D25]">
              {priceDisplay}
            </span>
            {priceUnit && (
              <span className="text-xs sm:text-sm font-semibold text-gray-600">
                {priceUnit}
              </span>
            )}
          </div>
          {priceNote && (
            <p className="mt-1 text-xs text-gray-600 font-medium">{priceNote}</p>
          )}
        </div>

        {/* Provider & Location Meta */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="flex items-start gap-2.5 rounded-2xl bg-gray-50 p-3.5 border border-gray-100">
            <User size={16} className="text-[#24833A] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block">
                {providerLabel}
              </span>
              <span className="text-xs sm:text-sm font-bold text-gray-900 break-words">
                {providerName}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl bg-gray-50 p-3.5 border border-gray-100">
            <MapPin size={16} className="text-[#24833A] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide block">
                {t("discovery.locationLabel") || "Location"}
              </span>
              <span className="text-xs sm:text-sm font-bold text-gray-900 break-words">
                {locationText}
              </span>
            </div>
          </div>
        </div>

        {lastUpdated && (
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Calendar size={13} className="text-gray-400" />
            <span>
              {t("discovery.lastUpdatedLabel") || "Last Updated"}: {lastUpdated}
            </span>
          </div>
        )}
      </div>

      {/* Direct Contact Section (Placed in clear scrollable flow to never overlap bottom bar or Voice Assistant) */}
      <div className="rounded-3xl border border-[#24833A]/25 bg-white p-4 sm:p-5 shadow-2xs flex flex-col gap-3">
        <div>
          <h2 className="text-sm font-bold text-[#174D25]">
            {t("discovery.directContactHeading") || "Contact Provider Directly"}
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {t("discovery.directContactSubtext") ||
              "Discuss availability, exact price, and field arrangements directly with the provider."}
          </p>
        </div>

        <ContactActions
          variant="details"
          listingTitle={title}
          contactPhone={contactPhone}
          whatsappPhone={whatsappPhone}
          consentGranted={consentGranted}
          isSample={isSample}
        />
      </div>

      {/* Specifications Grid */}
      {specifications.length > 0 && (
        <div className="rounded-3xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-3">
            {t("discovery.specificationsHeading") || "Specifications & Details"}
          </h2>
          <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {specifications.map((spec, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-gray-100 bg-gray-50/70 px-3.5 py-2.5 flex flex-col gap-0.5"
              >
                <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                  {spec.label}
                </span>
                <span className="text-xs sm:text-sm font-bold text-gray-900">
                  {spec.value || t("discovery.notProvided") || "Not Provided"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Description */}
      <div className="rounded-3xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-3">
          {t("discovery.descriptionHeading") || "Description"}
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">
          {description || t("discovery.notProvided") || "Not Provided"}
        </p>
      </div>

      {/* Legal / Transparency Notice */}
      {safetyNotice && (
        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 flex items-start gap-2.5 text-xs text-amber-950 leading-relaxed">
          <ShieldAlert size={16} className="shrink-0 mt-0.5 text-amber-700" />
          <span>{safetyNotice}</span>
        </div>
      )}
    </div>
  );
}
