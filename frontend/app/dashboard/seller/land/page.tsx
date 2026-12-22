"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Trees,
  Plus,
  Edit3,
  Trash2,
  Eye,
  CheckCircle2,
  MapPin,
  Droplets,
  Phone,
} from "lucide-react";

import { useCartStore } from "@/store/cart-store";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import { LandPlot } from "@/types/land";
import { formatListingLocation } from "@/lib/locations";
import { formatIndianPhone } from "@/lib/contact";
import SafeListingImage from "@/components/discovery/SafeListingImage";
import ListLandModal from "@/components/land/ListLandModal";

export default function SellerFarmLandPage() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const myLandListings = useCartStore((state) => state.myLandListings || []);
  const updateMyLandListing = useCartStore((state) => state.updateMyLandListing);
  const removeMyLandListing = useCartStore((state) => state.removeMyLandListing);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLand, setEditingLand] = useState<LandPlot | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<LandPlot | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("action") === "add") {
        setEditingLand(null);
        setIsModalOpen(true);
      }
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Strict owner isolation
  const ownLands = myLandListings.filter((land) => {
    if (land.isSample) return false;
    if (user?.id && land.ownerUserId) return land.ownerUserId === user.id;
    return true;
  });

  const handleToggleAvailability = (land: LandPlot) => {
    const nextAvailability: LandPlot["availability"] =
      land.availability === "available" ? "reserved" : "available";
    updateMyLandListing({
      ...land,
      availability: nextAvailability,
      isActive: nextAvailability === "available",
      lastUpdated: new Date().toISOString().split("T")[0],
    });
    showToast(
      nextAvailability === "available"
        ? t("seller.landPage.markedAvailable") || "Land listing marked available"
        : t("seller.landPage.markedUnavailable") || "Land listing marked unavailable"
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 pb-32 md:pb-24">
      {toastMessage && (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-[#174D25] shadow-xs">
          <CheckCircle2 size={16} className="shrink-0 text-[#24833A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-3xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF7EE] text-[#24833A]">
            <Trees size={24} />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-gray-900">
              {t("seller.landPage.title") || "Farm Land Management"}
            </h1>
            <p className="text-xs text-gray-500">
              {t("seller.landPage.subtitle") ||
                "Publish agricultural plots for lease so farmers can discover them and call directly."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingLand(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#1e6e30] active:scale-95 transition cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>{t("seller.landPage.addBtn") || "Post Farm Land"}</span>
        </button>
      </div>

      {/* Own Land Listings */}
      {ownLands.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 sm:p-12 text-center shadow-2xs flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7EE] text-[#24833A]">
            <Trees size={28} />
          </div>
          <h2 className="text-base font-bold text-gray-900">
            {t("seller.landPage.emptyTitle") || "No Farm Land Listings Yet"}
          </h2>
          <p className="max-w-md text-xs text-gray-500 leading-relaxed">
            {t("seller.landPage.emptyDesc") ||
              "Add plot acreage, soil type, water availability, and your contact number so farmers looking for farmland can reach you directly."}
          </p>
          <button
            type="button"
            onClick={() => {
              setEditingLand(null);
              setIsModalOpen(true);
            }}
            className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] transition cursor-pointer"
          >
            <Plus size={15} />
            <span>{t("seller.landPage.addBtn") || "Post Farm Land"}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ownLands.map((land) => {
            const isAvailable = land.availability === "available";
            const imgSrc = land.image || land.images?.[0] || "/images/listings/farmland.svg";
            const phoneDisplay = formatIndianPhone(land.ownerPhone);

            return (
              <div
                key={land.id}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs gap-3.5"
              >
                <div className="flex gap-3.5">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-[#F4FBF5]">
                    <SafeListingImage
                      src={imgSrc}
                      alt={land.title}
                      fallbackIcon={<Trees size={24} />}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-[#174D25]">
                        {land.acreage} {t("land.acresUnit") || "Acres"}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          isAvailable
                            ? "bg-[#EAF7EE] text-[#174D25]"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isAvailable ? "bg-[#24833A]" : "bg-gray-400"
                          }`}
                        />
                        {isAvailable
                          ? t("discovery.available") || "Available"
                          : t("discovery.unavailable") || "Unavailable"}
                      </span>
                    </div>

                    <h2 className="text-sm font-bold text-gray-900 line-clamp-2">
                      {land.title}
                    </h2>

                    <p className="text-[11px] font-medium text-gray-500">
                      {land.soilTypeName}
                    </p>

                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="text-base font-extrabold text-[#174D25]">
                        ₹{land.pricePerAcrePerYear.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[11px] font-medium text-gray-500">
                        / acre / yr
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1 border-t border-gray-100 pt-2.5 text-xs text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#24833A] shrink-0" />
                    <span className="truncate">{formatListingLocation(land)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Droplets size={13} className="text-gray-400 shrink-0" />
                    <span className="truncate">{land.waterSource || land.irrigation}</span>
                  </div>
                  {phoneDisplay && (
                    <div className="flex items-center gap-1.5">
                      <Phone size={13} className="text-gray-400 shrink-0" />
                      <span>{phoneDisplay}</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  <Link
                    href={`/dashboard/farm/${land.id}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#24833A]/30 bg-[#F4FBF5] px-2.5 py-2 text-xs font-bold text-[#174D25] hover:bg-[#E4F0DD] transition"
                  >
                    <Eye size={13} />
                    <span>{t("discovery.viewDetails") || "View Details"}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingLand(land);
                      setIsModalOpen(true);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                  >
                    <Edit3 size={13} />
                    <span>{t("common.edit") || "Edit"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleAvailability(land)}
                    className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-[11px] font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                  >
                    {isAvailable
                      ? t("seller.markUnavailable") || "Mark Unavailable"
                      : t("seller.markAvailable") || "Mark Available"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(land)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/70 px-2.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition cursor-pointer"
                  >
                    <Trash2 size={13} />
                    <span>{t("common.remove") || "Remove"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List / Edit Farmland Modal */}
      <ListLandModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingLand(null);
        }}
        existingListing={editingLand}
        onSuccess={() => {
          setIsModalOpen(false);
          showToast(
            editingLand
              ? t("seller.landPage.updatedToast") || "Farmland listing updated"
              : t("seller.landPage.addedToast") || "Farmland published to Farm Land directory"
          );
          setEditingLand(null);
        }}
      />

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setDeleteTarget(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-gray-200 bg-white p-5 shadow-2xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h2 className="text-base font-bold text-gray-900">
                {t("seller.confirmRemoveTitle") || "Remove Listing?"}
              </h2>
              <p className="mt-1 text-xs text-gray-600 leading-relaxed">
                Are you sure you want to remove{" "}
                <span className="font-bold text-gray-900">{deleteTarget.title}</span>?
              </p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
              >
                {t("common.cancel") || "Cancel"}
              </button>
              <button
                type="button"
                onClick={() => {
                  removeMyLandListing(deleteTarget.id);
                  setDeleteTarget(null);
                  showToast(t("seller.landPage.removedToast") || "Farmland listing removed");
                }}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                {t("common.remove") || "Remove"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
