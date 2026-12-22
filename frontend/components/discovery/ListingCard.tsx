"use client";

import React from "react";
import Link from "next/link";
import { MapPin, User } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import ContactActions from "./ContactActions";
import SafeListingImage from "./SafeListingImage";

export interface ListingCardProps {
  title: string;
  categoryLabel: string;
  providerName: string;
  district?: string;
  mandal?: string;
  village?: string;
  priceDisplay: string;
  priceUnit?: string;
  secondaryPriceLine?: string;
  availabilityLabel: string;
  isAvailable: boolean;
  shortDescription?: string;
  imageUrl?: string;
  isIllustrative?: boolean;
  fallbackIcon: React.ReactNode;
  detailsHref: string;
  contactPhone?: string | null;
  consentGranted?: boolean;
  isSample?: boolean;
  metaLine?: string;
}

export default function ListingCard({
  title,
  categoryLabel,
  providerName,
  district,
  mandal,
  village,
  priceDisplay,
  priceUnit,
  secondaryPriceLine,
  availabilityLabel,
  isAvailable,
  shortDescription,
  imageUrl,
  isIllustrative = false,
  fallbackIcon,
  detailsHref,
  contactPhone,
  consentGranted = true,
  isSample = false,
  metaLine,
}: ListingCardProps) {
  const { t } = useTranslation();

  const locationParts = [village, mandal, district]
    .map((p) => (p || "").trim())
    .filter(Boolean);
  const locationText =
    locationParts.filter((v, idx, arr) => arr.indexOf(v) === idx).join(", ") ||
    t("discovery.notProvided") ||
    "Not Provided";

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs transition hover:border-[#24833A]/50 hover:shadow-sm">
      <div>
        {/* Image / Visual Header */}
        <Link href={detailsHref} className="block group">
          <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gradient-to-br from-[#F4FBF5] to-[#E4F0DD]/50">
            <SafeListingImage
              src={imageUrl}
              alt={title}
              fallbackIcon={fallbackIcon}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              isIllustrative={isIllustrative}
              illustrativeLabel={
                t("discovery.illustrativeImage") || "Illustrative"
              }
            />

            {/* Availability Pill */}
            <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold shadow-2xs">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isAvailable ? "bg-[#24833A]" : "bg-amber-500"
                }`}
              />
              <span className={isAvailable ? "text-[#174D25]" : "text-amber-800"}>
                {availabilityLabel}
              </span>
            </div>

            {/* Explicit Sample Badge when Sample Listing */}
            {isSample && (
              <div className="absolute top-2.5 right-2.5 rounded-full border border-amber-200 bg-amber-50/95 px-2.5 py-0.5 text-[10px] font-bold text-amber-900 shadow-2xs">
                {t("discovery.sampleListingBadge") || "Sample Listing"}
              </div>
            )}
          </div>
        </Link>

        {/* Category & Optional Meta */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#174D25]">
            {categoryLabel}
          </span>
          {metaLine && (
            <span className="text-[11px] font-semibold text-gray-500">
              {metaLine}
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={detailsHref} className="block mt-2">
          <h3 className="text-sm sm:text-base font-bold text-gray-900 leading-snug line-clamp-2 hover:text-[#24833A] transition">
            {title}
          </h3>
        </Link>

        {/* Provider / Seller */}
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-600">
          <User size={13} className="text-[#24833A] shrink-0" />
          <span className="font-semibold truncate">{providerName}</span>
        </div>

        {/* Location: District, Mandal, Village */}
        <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
          <MapPin size={13} className="text-[#24833A] shrink-0" />
          <span className="truncate">{locationText}</span>
        </div>

        {/* Short Description */}
        {shortDescription && (
          <p className="mt-2 text-xs text-gray-600 line-clamp-2 leading-relaxed">
            {shortDescription}
          </p>
        )}
      </div>

      {/* Bottom: Price / Wage + Exactly Two Action Buttons (View Details & Call Now) */}
      <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col gap-3">
        <div>
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-base sm:text-lg font-extrabold text-[#174D25]">
              {priceDisplay}
            </span>
            {priceUnit && (
              <span className="text-[11px] font-medium text-gray-500">
                {priceUnit}
              </span>
            )}
          </div>
          {secondaryPriceLine && (
            <p className="text-[11px] font-medium text-gray-500 mt-0.5">
              {secondaryPriceLine}
            </p>
          )}
        </div>

        <ContactActions
          variant="card"
          detailsHref={detailsHref}
          listingTitle={title}
          contactPhone={contactPhone}
          consentGranted={consentGranted}
          isSample={isSample}
        />
      </div>
    </article>
  );
}
