"use client";

import React, { useState } from "react";
import { UsersRound, Plus, Edit, Power, Eye, AlertCircle } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import WorkerAvatar from "./WorkerAvatar";
import RegisterLabourModal from "./RegisterLabourModal";

interface LabourProviderViewProps {
  onSwitchToDiscover: () => void;
}

export default function LabourProviderView({
  onSwitchToDiscover,
}: LabourProviderViewProps) {
  const { t } = useTranslation();
  const currentUser = useAuthStore((state) => state.user);
  const myWorkerProfile = useCartStore((state) => state.myWorkerProfile);
  const updateMyWorkerAvailability = useCartStore(
    (state) => state.updateMyWorkerAvailability
  );
  const toggleMyWorkerActive = useCartStore((state) => state.toggleMyWorkerActive);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  // Enforce listing ownership: only owner (or unowned dev fixture) can manage this listing
  const isOwner =
    !myWorkerProfile?.ownerUserId ||
    !currentUser?.id ||
    myWorkerProfile.ownerUserId === currentUser.id;

  const ownedProfile = isOwner ? myWorkerProfile : null;

  if (!ownedProfile) {
    return (
      <div className="flex flex-col gap-4">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A]">
                <UsersRound size={26} strokeWidth={2.3} />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-gray-900">
                  {t("labour.offerServicesHeading") || "Offer Farm Labour Services"}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {t("labour.offerServicesDesc") ||
                    "Register as an adult agricultural worker or crew leader so local farmers can call or WhatsApp you directly."}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsRegisterModalOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#24833A] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] active:scale-95 transition cursor-pointer shrink-0"
            >
              <Plus size={15} />
              <span>{t("labour.registerBtn") || "Register as Labour"}</span>
            </button>
          </div>
        </div>

        <RegisterLabourModal
          isOpen={isRegisterModalOpen}
          onClose={() => setIsRegisterModalOpen(false)}
          onSuccess={() => setIsRegisterModalOpen(false)}
        />
      </div>
    );
  }

  const isAvailable = ownedProfile.availability === "available";
  const isActive = ownedProfile.isActive !== false;
  const isCrew =
    ownedProfile.workerType === "crew" ||
    Boolean(ownedProfile.crewSize && ownedProfile.crewSize > 1);
  const unitSuffix =
    ownedProfile.wageUnit === "per_hour"
      ? t("discovery.hourUnit") || "hr"
      : ownedProfile.wageUnit === "per_acre"
      ? t("discovery.acreUnit") || "acre"
      : t("discovery.dayUnit") || "day";

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-gray-100 pb-4">
          <div className="flex items-start gap-3.5">
            <WorkerAvatar
              name={ownedProfile.name}
              avatarText={ownedProfile.avatar}
              photoUrl={ownedProfile.photoUrl}
              photoConsent={ownedProfile.photoConsent}
              crewSize={isCrew ? ownedProfile.crewSize : undefined}
              size="lg"
            />
            <div>
              <h2 className="text-base sm:text-lg font-bold text-gray-900">
                {ownedProfile.name}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">{ownedProfile.specialization}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    isAvailable
                      ? "bg-emerald-50 text-[#174D25] border border-emerald-200"
                      : "bg-amber-50 text-amber-800 border border-amber-200"
                  }`}
                >
                  {isAvailable
                    ? t("discovery.available") || "Available"
                    : t("discovery.unavailable") || "Unavailable"}
                </span>

                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? "bg-[#F4FBF5] text-[#24833A]"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {isActive
                    ? t("labour.listingVisible") || "Visible in Directory"
                    : t("labour.listingHidden") || "Hidden from Directory"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                updateMyWorkerAvailability(isAvailable ? "unavailable" : "available")
              }
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
                isAvailable
                  ? "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                  : "bg-emerald-50 text-[#174D25] border border-emerald-200 hover:bg-emerald-100"
              }`}
            >
              <Power size={13} />
              <span>
                {isAvailable
                  ? t("labour.markUnavailable") || "Mark Unavailable"
                  : t("labour.markAvailable") || "Mark Available"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => toggleMyWorkerActive()}
              className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
            >
              {isActive
                ? t("labour.hideListing") || "Hide Listing"
                : t("labour.showListing") || "Show Listing"}
            </button>

            <button
              type="button"
              onClick={() => setIsRegisterModalOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl bg-[#24833A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1e6e30] cursor-pointer"
            >
              <Edit size={13} />
              <span>{t("labour.editListing") || "Edit"}</span>
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-2xl bg-gray-50 p-3 border border-gray-100">
            <span className="text-[10px] font-semibold text-gray-400 uppercase block">
              {t("labour.expectedWageLabel") || "Expected Wage"}
            </span>
            <span className="text-sm font-extrabold text-[#174D25]">
              ₹{ownedProfile.dailyRate.toLocaleString("en-IN")} / {unitSuffix}
              {isCrew ? ` (${t("labour.perWorkerPrefix") || "per worker"})` : ""}
            </span>
          </div>

          <div className="rounded-2xl bg-gray-50 p-3 border border-gray-100">
            <span className="text-[10px] font-semibold text-gray-400 uppercase block">
              {t("discovery.locationLabel") || "Location"}
            </span>
            <span className="text-xs font-bold text-gray-800">
              {[ownedProfile.village, ownedProfile.mandal, ownedProfile.district]
                .filter(Boolean)
                .join(", ")}
            </span>
          </div>

          <div className="rounded-2xl bg-gray-50 p-3 border border-gray-100 col-span-2 sm:col-span-1">
            <span className="text-[10px] font-semibold text-gray-400 uppercase block">
              {t("labour.contactSharingStatus") || "Contact Sharing"}
            </span>
            <span className="text-xs font-bold text-gray-800">
              {ownedProfile.contactConsent
                ? t("labour.consentShared") || "Authorized & Visible"
                : t("labour.consentNotShared") || "Not Shared"}
            </span>
          </div>
        </div>

        {!ownedProfile.contactConsent && (
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900">
            <AlertCircle size={14} className="shrink-0" />
            <span>
              {t("labour.enableConsentPrompt") ||
                "Enable contact sharing in Edit Listing so farmers can call or WhatsApp you."}
            </span>
          </div>
        )}

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onSwitchToDiscover}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#24833A]/30 bg-[#F4FBF5] px-4 py-2 text-xs font-bold text-[#174D25] hover:bg-[#E4F0DD] cursor-pointer"
          >
            <Eye size={14} />
            <span>{t("labour.viewDirectoryBtn") || "Browse Workers Directory"}</span>
          </button>
        </div>
      </div>

      <RegisterLabourModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onSuccess={() => setIsRegisterModalOpen(false)}
        existingProfile={ownedProfile}
      />
    </div>
  );
}
