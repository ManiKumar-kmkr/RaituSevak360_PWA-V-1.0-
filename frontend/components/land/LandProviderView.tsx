"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Trees,
  Plus,
  MapPin,
  Trash2,
  Eye,
  Edit,
  Power,
  Droplets,
  Calendar,
  Phone,
} from "lucide-react";
import { LandPlot } from "@/types/land";
import { useCartStore } from "@/store/cart-store";
import { useAuthStore } from "@/store/auth-store";
import { formatIndianPhone } from "@/lib/contact";
import { useTranslation } from "@/hooks/useTranslation";
import ListLandModal from "./ListLandModal";
import LandThumbnail from "./LandThumbnail";

interface LandProviderViewProps {
  onSwitchToRent: () => void;
}

export default function LandProviderView({
  onSwitchToRent,
}: LandProviderViewProps) {
  const { t } = useTranslation();
  const currentUser = useAuthStore((state) => state.user);
  const myLandListings = useCartStore((state) => state.myLandListings || []);
  const removeMyLandListing = useCartStore((state) => state.removeMyLandListing);
  const toggleMyLandListingActive = useCartStore((state) => state.toggleMyLandListingActive);
  const updateMyLandListingAvailability = useCartStore((state) => state.updateMyLandListingAvailability);

  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [editingLand, setEditingLand] = useState<LandPlot | null>(null);

  const isAuthorizedOwner = (land: LandPlot) => {
    if (!land.ownerUserId) return true;
    return currentUser?.id === land.ownerUserId;
  };

  const handleOpenEdit = (land: LandPlot) => {
    if (!isAuthorizedOwner(land)) return;
    setEditingLand(land);
    setIsListModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsListModalOpen(false);
    setEditingLand(null);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-white p-5 border border-gray-200 shadow-2xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#174D25] shadow-xs">
            <Trees size={26} strokeWidth={2.4} />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              {t("land.provider.heading") || "Landowner Listings"}
            </h2>
            <p className="text-xs text-gray-500 font-medium">
              {t("land.provider.subheading") ||
                "List your agricultural plots and manage availability for direct farmer inquiries"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingLand(null);
            setIsListModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#24833A] px-4.5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#1e6e30] active:scale-95 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>{t("land.provider.listButton") || "List Land for Lease"}</span>
        </button>
      </div>

      {myLandListings.length === 0 ? (
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-2xs">
          <div className="text-center py-6 flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E4F0DD] text-[#24833A] mb-3">
              <Trees size={32} />
            </div>
            <h3 className="text-base font-bold text-gray-900">
              {t("land.provider.emptyTitle") || "No Farmland Listed Yet"}
            </h3>
            <p className="mt-1 max-w-sm text-xs text-gray-500 leading-relaxed">
              {t("land.provider.emptyDesc") ||
                "Share your agricultural plot specifications, indicative lease terms, and contact details so local cultivators can call you directly."}
            </p>
            <button
              type="button"
              onClick={() => {
                setEditingLand(null);
                setIsListModalOpen(true);
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] active:scale-95 cursor-pointer"
            >
              <Plus size={15} />
              <span>{t("land.provider.createFirst") || "Create Land Listing"}</span>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-gray-100 pt-5">
            <div className="rounded-2xl bg-[#F7F9F6] p-4 border border-gray-100">
              <div className="flex items-center gap-2 text-[#24833A] font-bold text-xs mb-1">
                <Phone size={16} />
                <span>Direct Contact</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Interested farmers reach you directly by phone call or WhatsApp with your consent.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7F9F6] p-4 border border-gray-100">
              <div className="flex items-center gap-2 text-[#24833A] font-bold text-xs mb-1">
                <Calendar size={16} />
                <span>Clear Terms Upfront</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                List acreage, soil type, water sources, and indicative lease terms openly.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7F9F6] p-4 border border-gray-100">
              <div className="flex items-center gap-2 text-[#24833A] font-bold text-xs mb-1">
                <Trees size={16} />
                <span>Instant Control</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Mark your plot as reserved or leased, or pause visibility whenever needed.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs font-bold text-gray-500 px-1">
            <span>Your Farmland Listings ({myLandListings.length})</span>
            <button
              type="button"
              onClick={onSwitchToRent}
              className="inline-flex items-center gap-1 text-[#24833A] hover:underline cursor-pointer"
            >
              <Eye size={13} />
              <span>{t("land.provider.viewCatalog") || "View in Land Directory"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {myLandListings.map((land) => {
              const isActive = land.isActive !== false;
              const canManage = isAuthorizedOwner(land);
              const formattedPhone = formatIndianPhone(land.ownerPhone);

              return (
                <div
                  key={land.id}
                  className={`overflow-hidden rounded-3xl border bg-white shadow-2xs transition flex flex-col justify-between ${
                    isActive
                      ? "border-gray-200 hover:border-[#24833A]/40"
                      : "border-gray-200 opacity-80 bg-gray-50/50"
                  }`}
                >
                  <div className="p-3 pb-0">
                    <LandThumbnail
                      soilType={land.soilType}
                      title={land.title}
                      className="h-32 w-full"
                    />
                  </div>

                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                            <MapPin size={13} className="text-[#24833A]" />
                            <span>
                              {land.mandal}, {land.district}
                            </span>
                          </div>
                          <Link
                            href={`/dashboard/farm/${land.id}`}
                            className="block text-sm font-bold text-gray-900 mt-1 line-clamp-1 hover:text-[#24833A]"
                          >
                            {land.title}
                          </Link>
                        </div>

                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-[#24833A] flex-shrink-0">
                          Your Listing
                        </span>
                      </div>

                      <div className="mt-2 flex items-center gap-2 flex-wrap text-xs">
                        {isActive ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#24833A]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#24833A]" />
                            <span>Visible in Directory</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                            <span>Hidden</span>
                          </span>
                        )}

                        {land.contactConsent && formattedPhone ? (
                          <span className="text-[10px] font-semibold text-gray-600">
                            Contact: {formattedPhone}
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold text-amber-700">
                            Contact hidden
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between rounded-xl bg-gray-50 p-2.5 text-xs border border-gray-100">
                        <div>
                          <span className="text-[10px] text-gray-400 block font-medium">
                            Acreage
                          </span>
                          <span className="font-extrabold text-gray-900">
                            {land.acreage} Acres
                          </span>
                        </div>

                        <div>
                          <span className="text-[10px] text-gray-400 block font-medium">
                            Soil
                          </span>
                          <span className="font-bold text-gray-800">
                            {land.soilTypeName.split(" ")[0]}
                          </span>
                        </div>

                        <div>
                          <span className="text-[10px] text-gray-400 block font-medium">
                            Annual Rent
                          </span>
                          <span className="font-extrabold text-[#174D25]">
                            ₹{land.pricePerAcrePerYear.toLocaleString("en-IN")}/ac
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center gap-1 text-[11px] text-gray-600 truncate">
                        <Droplets size={12} className="text-[#24833A] flex-shrink-0" />
                        <span className="truncate">{land.irrigation}</span>
                      </div>
                    </div>

                    {canManage && (
                      <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-1 text-xs">
                          <span className="text-[10px] font-medium text-gray-400">
                            Availability:
                          </span>

                          <div className="flex items-center gap-1">
                            {(["available", "reserved", "leased"] as const).map((status) => (
                              <button
                                key={status}
                                type="button"
                                onClick={() => updateMyLandListingAvailability(land.id, status)}
                                className={`rounded-lg px-2 py-0.5 text-[10px] font-bold capitalize transition cursor-pointer ${
                                  land.availability === status
                                    ? "bg-[#24833A] text-white"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                              >
                                {status}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => toggleMyLandListingActive(land.id)}
                              className={`inline-flex items-center gap-1 text-xs font-bold cursor-pointer ${
                                isActive
                                  ? "text-amber-700 hover:text-amber-800"
                                  : "text-emerald-700 hover:text-emerald-800"
                              }`}
                            >
                              <Power size={12} />
                              <span>{isActive ? "Hide" : "Show"}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleOpenEdit(land)}
                              className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 hover:text-gray-900 cursor-pointer"
                            >
                              <Edit size={12} />
                              <span>Edit</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeMyLandListing(land.id)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-700 cursor-pointer p-1"
                            title="Remove Listing"
                          >
                            <Trash2 size={13} />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <ListLandModal
        isOpen={isListModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleCloseModal}
        existingListing={editingLand}
      />
    </div>
  );
}
