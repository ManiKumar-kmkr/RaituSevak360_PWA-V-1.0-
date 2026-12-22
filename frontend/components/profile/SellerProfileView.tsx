"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  Phone,
  Mail,
  ArrowLeftRight,
  ChevronRight,
  Store,
  Layers,
  MapPin,
  Globe,
  HelpCircle,
  BookOpen,
  LogOut,
  CheckCircle2,
} from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { useSellerStore } from "@/store/seller-store";
import { useCartStore } from "@/store/cart-store";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/Button";
import { SUPPORTED_STATES, DISTRICTS_BY_STATE } from "@/lib/locations";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" },
];

interface SellerProfileViewProps {
  onOpenSwitchModal: () => void;
  onLogout: () => void;
}

export default function SellerProfileView({
  onOpenSwitchModal,
  onLogout,
}: SellerProfileViewProps) {
  const { t, language, setLanguage } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const sellerProducts = useSellerStore((state) => state.products || []);
  const sellerEquipment = useSellerStore((state) => state.equipment || []);
  const myLandListings = useCartStore((state) => state.myLandListings || []);
  const onboardingData = useSellerStore((state) => state.onboardingData);
  const updateOnboardingStep = useSellerStore(
    (state) => state.updateOnboardingStep
  );

  const [avatarFailed, setAvatarFailed] = useState(false);
  const [isEditingLocation, setIsEditingLocation] = useState(false);
  const [stateInput, setStateInput] = useState(
    onboardingData?.state || "Telangana"
  );
  const [districtInput, setDistrictInput] = useState(
    onboardingData?.district || "Warangal"
  );
  const [mandalInput, setMandalInput] = useState(onboardingData?.mandal || "");
  const [villageInput, setVillageInput] = useState(
    onboardingData?.village || ""
  );
  const [locationSaved, setLocationSaved] = useState(false);

  const displayName =
    user?.name ||
    onboardingData?.ownerName ||
    `${t("dashboard.defaultUser")} ${user?.mobile?.slice(-4) || ""}`.trim();
  const displayMobile = user?.mobile ? `+91 ${user.mobile}` : "";
  const displayEmail = user?.email || onboardingData?.email || "";
  const sellerRoleLabel = t("roles.seller.title") || "Seller / Vendor";

  const ownedProductsCount = sellerProducts.filter(
    (p) => !p.isSample && (!user?.id || p.ownerUserId === user.id)
  ).length;
  const ownedEquipmentCount = sellerEquipment.filter(
    (e) => !e.isSample && (!user?.id || e.ownerUserId === user.id)
  ).length;
  const ownedLandCount = myLandListings.filter(
    (l) => !l.isSample && (!user?.id || !l.ownerUserId || l.ownerUserId === user.id)
  ).length;
  const totalOwnedListings =
    ownedProductsCount + ownedEquipmentCount + ownedLandCount;

  const locationSummary =
    [
      onboardingData?.village,
      onboardingData?.mandal,
      onboardingData?.district,
      onboardingData?.state,
    ]
      .map((s) => (s || "").trim())
      .filter(Boolean)
      .join(", ") || t("profile.seller.setLocationPrompt") || "Set shop or service location";

  const districtOptions = DISTRICTS_BY_STATE[stateInput || "Telangana"] || [];

  const handleSaveLocation = (e: React.FormEvent) => {
    e.preventDefault();
    updateOnboardingStep({
      state: stateInput,
      district: districtInput,
      mandal: mandalInput.trim(),
      village: villageInput.trim(),
    });
    setLocationSaved(true);
    setTimeout(() => {
      setLocationSaved(false);
      setIsEditingLocation(false);
    }, 1200);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 pb-36 md:pb-24">
      {/* Section A: Clean Profile Header Card */}
      <section
        aria-label={t("profile.title") || "My Profile"}
        className="rounded-3xl border border-[#24833A]/20 bg-white p-5 shadow-2xs"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3.5 min-w-0 flex-1">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E4F0DD] text-[#24833A] ring-2 ring-[#24833A]/15">
              {user?.avatarUrl && !avatarFailed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.avatarUrl}
                  alt={displayName}
                  onError={() => setAvatarFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User size={30} strokeWidth={2.2} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold text-gray-900 truncate">
                  {displayName}
                </h1>
                <span className="inline-flex items-center rounded-full bg-[#E4F0DD] px-2.5 py-0.5 text-[11px] font-bold text-[#174D25]">
                  {sellerRoleLabel}
                </span>
              </div>

              {displayMobile && (
                <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-gray-600">
                  <Phone size={13} className="text-[#24833A] shrink-0" />
                  <span className="truncate">{displayMobile}</span>
                </p>
              )}

              {displayEmail && (
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-500">
                  <Mail size={13} className="text-gray-400 shrink-0" />
                  <span className="truncate">{displayEmail}</span>
                </p>
              )}
            </div>
          </div>

          <button
            id="seller-profile-switch-role"
            type="button"
            onClick={onOpenSwitchModal}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#1e6e30] active:scale-[0.99] cursor-pointer shrink-0"
          >
            <ArrowLeftRight size={14} strokeWidth={2.3} />
            <span>{t("dashboard.switchToFarmer") || "Switch to Farmer"}</span>
          </button>
        </div>
      </section>

      {/* Section B: Seller Account Rows */}
      <section aria-label={t("profile.farmer.myAccount") || "My Account"}>
        <h2 className="px-1 pb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
          {t("profile.farmer.myAccount") || "My Account"}
        </h2>

        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white divide-y divide-gray-100 shadow-2xs">
          {/* 1. Business Profile */}
          <Link
            id="seller-profile-row-business"
            href="/dashboard/seller/onboarding"
            className="flex items-center justify-between gap-3 p-4 hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF7EE] text-[#24833A]">
                <Store size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900">
                  {t("seller.businessProfile") || "Business Profile"}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {onboardingData?.businessName
                    ? onboardingData.businessName
                    : t("seller.shortDesc.businessProfile") ||
                      "Shop & contact details."}
                </p>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-400 shrink-0" />
          </Link>

          {/* 2. My Listings */}
          <Link
            id="seller-profile-row-listings"
            href="/dashboard/seller/listings"
            className="flex items-center justify-between gap-3 p-4 hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF7E0] text-[#B45309]">
                <Layers size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900">
                  {t("seller.myListings") || "My Listings"}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {totalOwnedListings > 0
                    ? `${totalOwnedListings} ${t("seller.listingsPublishedLabel") || "active/saved listings"}`
                    : t("seller.shortDesc.myListings") || "View all your listings."}
                </p>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-400 shrink-0" />
          </Link>

          {/* 3. Location */}
          <div>
            <button
              id="seller-profile-row-location"
              type="button"
              onClick={() => setIsEditingLocation((prev) => !prev)}
              className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-gray-50 transition cursor-pointer"
              aria-expanded={isEditingLocation}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF7EE] text-[#24833A]">
                  <MapPin size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900">
                    {t("profile.seller.locationTitle") || "Location"}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {locationSummary}
                  </p>
                </div>
              </div>
              <ChevronRight
                size={18}
                className={`text-gray-400 shrink-0 transition-transform ${
                  isEditingLocation ? "rotate-90" : ""
                }`}
              />
            </button>

            {isEditingLocation && (
              <form
                onSubmit={handleSaveLocation}
                className="border-t border-gray-100 bg-[#F9FCF9] px-4 py-4 flex flex-col gap-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      State
                    </label>
                    <select
                      value={stateInput}
                      onChange={(e) => {
                        const nextState = e.target.value;
                        setStateInput(nextState);
                        const districts = DISTRICTS_BY_STATE[nextState] || [];
                        setDistrictInput(districts[0] || "");
                      }}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-[#24833A]"
                    >
                      {SUPPORTED_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      District
                    </label>
                    <select
                      value={districtInput}
                      onChange={(e) => setDistrictInput(e.target.value)}
                      className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-[#24833A]"
                    >
                      {districtOptions.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Mandal
                    </label>
                    <input
                      type="text"
                      value={mandalInput}
                      onChange={(e) => setMandalInput(e.target.value)}
                      placeholder="Enter mandal"
                      className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-[#24833A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Village / Town
                    </label>
                    <input
                      type="text"
                      value={villageInput}
                      onChange={(e) => setVillageInput(e.target.value)}
                      placeholder="Enter village or town"
                      className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 outline-none focus:border-[#24833A]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  {locationSaved ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#24833A]">
                      <CheckCircle2 size={14} />
                      {t("profile.seller.locationSaved") || "Location updated"}
                    </span>
                  ) : (
                    <span />
                  )}
                  <button
                    type="submit"
                    className="rounded-xl bg-[#24833A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1e6e30] transition cursor-pointer"
                  >
                    {t("common.save") || "Save"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Section C: App Language */}
      <section aria-label={t("profile.language") || "App Language"}>
        <h2 className="px-1 pb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
          {t("profile.language") || "App Language"}
        </h2>
        <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-2xs">
          <div className="flex items-center gap-2 mb-3">
            <Globe size={16} className="text-[#24833A]" />
            <span className="text-xs font-semibold text-gray-700">
              {t("language.chooseTitle") || "Choose Your Language"}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`rounded-xl py-2.5 px-3 text-center text-xs font-bold transition active:scale-95 cursor-pointer ${
                    active
                      ? "bg-[#24833A] text-white shadow-xs"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section D: Help & Support and How to Use */}
      <section aria-label={t("profile.farmer.helpAndSupport") || "Help & Support"}>
        <h2 className="px-1 pb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
          {t("profile.farmer.helpAndSupport") || "Help & Support"}
        </h2>
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white divide-y divide-gray-100 shadow-2xs">
          <Link
            href="/dashboard/help"
            className="flex items-center justify-between gap-3 p-4 hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF7EE] text-[#24833A]">
                <HelpCircle size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900">
                  {t("profile.farmer.helpAndSupport") || "Help & Support"}
                </p>
                <p className="text-xs text-gray-500">
                  {t("profile.farmer.helpDesc") || "Direct-contact guide and tips"}
                </p>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-400 shrink-0" />
          </Link>

          <Link
            href="/dashboard/help#how-to-use"
            className="flex items-center justify-between gap-3 p-4 hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF7E0] text-[#B45309]">
                <BookOpen size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900">
                  {t("profile.farmer.howToUse") || "How to Use"}
                </p>
                <p className="text-xs text-gray-500">
                  {t("profile.farmer.howToUseDesc") ||
                    "4 simple steps to connect directly"}
                </p>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-400 shrink-0" />
          </Link>
        </div>
      </section>

      {/* Section E: Logout */}
      <div className="pt-1">
        <Button
          id="seller-profile-logout"
          variant="danger"
          fullWidth
          onClick={onLogout}
          leftIcon={<LogOut size={16} />}
        >
          {t("common.logout") || "Log Out"}
        </Button>
      </div>
    </div>
  );
}
