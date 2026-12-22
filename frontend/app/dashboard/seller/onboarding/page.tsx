"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ImagePlus,
  Trash2,
  Info,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

import { useSellerStore } from "@/store/seller-store";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import {
  BusinessCategory,
  SellerOnboardingData,
  SellerType,
} from "@/types/seller";
import {
  SUPPORTED_STATES,
  DISTRICTS_BY_STATE,
  MANDALS_BY_DISTRICT,
  formatListingLocation,
} from "@/lib/locations";
import { normalizeIndianPhone } from "@/lib/contact";

const SELLER_TYPES: SellerType[] = [
  "Individual",
  "Agricultural Shop",
  "Equipment Owner",
  "Landowner",
  "Other",
];

const SERVICE_OPTIONS: BusinessCategory[] = [
  "Seeds & Fertilizers",
  "Farm Equipment",
  "Pesticides",
  "Organic Products",
];

export default function SellerBusinessProfilePage() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const onboardingData = useSellerStore((state) => state.onboardingData);
  const updateOnboardingStep = useSellerStore((state) => state.updateOnboardingStep);
  const completeRegistration = useSellerStore((state) => state.completeRegistration);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [sellerType, setSellerType] = useState<SellerType>("Agricultural Shop");
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [email, setEmail] = useState("");

  const [stateName, setStateName] = useState("Telangana");
  const [district, setDistrict] = useState("Warangal");
  const [mandal, setMandal] = useState("");
  const [village, setVillage] = useState("");
  const [businessCategories, setBusinessCategories] = useState<BusinessCategory[]>([
    "Seeds & Fertilizers",
  ]);
  const [shopPhotoDataUrl, setShopPhotoDataUrl] = useState("");
  const [publicContactConsent, setPublicContactConsent] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  // Prefill accurately from store and authenticated user (never invent fake data)
  useEffect(() => {
    setSellerType(onboardingData?.sellerType || "Agricultural Shop");
    setBusinessName(onboardingData?.businessName || user?.name || "");
    setOwnerName(onboardingData?.ownerName || user?.name || "");
    setMobile(onboardingData?.mobile || user?.mobile || "");
    setWhatsappPhone(onboardingData?.whatsappPhone || "");
    setEmail(onboardingData?.email || user?.email || "");
    setStateName(onboardingData?.state || "Telangana");
    setDistrict(onboardingData?.district || "Warangal");
    setMandal(onboardingData?.mandal || "");
    setVillage(onboardingData?.village || "");
    setBusinessCategories(
      onboardingData?.businessCategories?.length
        ? onboardingData.businessCategories
        : ["Seeds & Fertilizers"]
    );
    setShopPhotoDataUrl(onboardingData?.kycDocuments?.shopPhotoDataUrl || "");
    setPublicContactConsent(onboardingData?.publicContactConsent !== false);
  }, [onboardingData, user]);

  const toggleService = (cat: BusinessCategory) => {
    setBusinessCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        photo: t("seller.productsPage.imageLimitError") || "Photo must be under 2 MB",
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setShopPhotoDataUrl(reader.result);
        setErrors((prev) => ({ ...prev, photo: "" }));
      }
    };
    reader.readAsDataURL(file);
  };

  const validateStep1 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!businessName.trim()) {
      nextErrors.businessName =
        t("seller.profileSetup.errBusinessName") || "Name or shop name is required";
    }
    const cleanPhone = normalizeIndianPhone(mobile);
    if (!cleanPhone) {
      nextErrors.mobile =
        t("seller.productsPage.errPhone") || "Enter a valid 10-digit Indian mobile number";
    }
    if (whatsappPhone.trim() && !normalizeIndianPhone(whatsappPhone)) {
      nextErrors.whatsappPhone =
        t("seller.productsPage.errWhatsapp") || "Enter a valid 10-digit WhatsApp number";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!district.trim() || !mandal.trim()) {
      nextErrors.location =
        t("seller.productsPage.errLocation") || "District and mandal are required";
    }
    if (businessCategories.length === 0) {
      nextErrors.categories =
        t("seller.profileSetup.errCategory") || "Select at least one service category";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSaveProfile = () => {
    if (!validateStep1() || !validateStep2()) return;

    const cleanMobile = normalizeIndianPhone(mobile) || mobile.trim();
    const cleanWhatsapp = normalizeIndianPhone(whatsappPhone) || cleanMobile;
    const storeAddress = formatListingLocation({
      village: village.trim() || undefined,
      mandal: mandal.trim(),
      district: district.trim(),
      state: stateName,
    });

    const updatedPayload: SellerOnboardingData = {
      ...onboardingData,
      sellerType,
      businessName: businessName.trim(),
      ownerName: (ownerName.trim() || businessName.trim()),
      mobile: cleanMobile,
      whatsappPhone: cleanWhatsapp,
      isMobileVerified: false,
      email: email.trim(),
      state: stateName,
      district: district.trim(),
      mandal: mandal.trim(),
      village: village.trim(),
      storeAddress,
      businessCategories,
      kycDocuments: {
        ...onboardingData?.kycDocuments,
        aadhaarUploaded: false,
        gstUploaded: false,
        shopPhotoUploaded: Boolean(shopPhotoDataUrl),
        shopPhotoDataUrl: shopPhotoDataUrl || undefined,
      },
      publicContactConsent,
      termsAccepted: true,
    };

    updateOnboardingStep(updatedPayload);
    completeRegistration();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 4000);
  };

  const availableDistricts = DISTRICTS_BY_STATE[stateName] || [];
  const availableMandals = MANDALS_BY_DISTRICT[district] || [];

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 pb-32 md:pb-24">
      {/* Header */}
      <div className="rounded-3xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF7EE] text-[#24833A]">
          <Building2 size={24} />
        </div>
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-gray-900">
            {t("seller.profileSetup.title") || "Business Profile"}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {t("seller.profileSetup.subtitle") ||
              "Set up your contact details and location so farmers know who they are calling."}
          </p>
        </div>
      </div>

      {/* Honest Verification Notice */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-950">
        <Info size={16} className="shrink-0 mt-0.5 text-amber-700" />
        <div>
          <span className="font-bold">
            {t("seller.profileSetup.verificationStatusLabel") ||
              "Verification Status: Not Verified"}
          </span>
          <p className="text-amber-900/90 mt-0.5 leading-relaxed">
            {t("seller.profileSetup.verificationNotice") ||
              "Formal business KYC verification is not currently available. Your profile helps farmers view your shop or service details and contact you directly."}
          </p>
        </div>
      </div>

      {savedNotice && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-[#174D25]">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="shrink-0 text-[#24833A]" />
            <span>
              {t("seller.profileSetup.savedMessage") ||
                "Business profile saved! Your details will prefill new listings."}
            </span>
          </div>
          <Link
            href="/dashboard/seller/listings"
            className="rounded-lg bg-[#24833A] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#1e6e30]"
          >
            {t("seller.listingsPage.title") || "My Listings"}
          </Link>
        </div>
      )}

      {/* 3-Step Indicator */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-gray-200 bg-white p-2">
        {[
          { num: 1 as const, label: t("seller.profileSetup.step1") || "1. Basic Details" },
          { num: 2 as const, label: t("seller.profileSetup.step2") || "2. Location & Services" },
          { num: 3 as const, label: t("seller.profileSetup.step3") || "3. Review & Save" },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => setStep(item.num)}
            className={`rounded-xl px-2 py-2.5 text-center text-[11px] sm:text-xs font-bold transition cursor-pointer ${
              step === item.num
                ? "bg-[#24833A] text-white"
                : step > item.num
                ? "bg-[#EAF7EE] text-[#174D25]"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Form Card */}
      <div className="rounded-3xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col gap-4">
        {step === 1 && (
          <>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                {t("seller.profileSetup.sellerTypeLabel") || "Account / Seller Type"}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SELLER_TYPES.map((typeOption) => (
                  <button
                    key={typeOption}
                    type="button"
                    onClick={() => setSellerType(typeOption)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                      sellerType === typeOption
                        ? "border-[#24833A] bg-[#EAF7EE] text-[#174D25]"
                        : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {typeOption}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="bp-business" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.profileSetup.businessNameLabel") || "Shop / Provider Name"} *
                </label>
                <input
                  id="bp-business"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Sri Sai Agro Centre"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                />
                {errors.businessName && (
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-rose-600">
                    <AlertCircle size={12} />
                    <span>{errors.businessName}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="bp-owner" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.profileSetup.ownerNameLabel") || "Contact Person Name"}
                </label>
                <input
                  id="bp-owner"
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Your full name"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="bp-mobile" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.productsPage.mobileLabel") || "Contact Mobile Number"} *
                </label>
                <input
                  id="bp-mobile"
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                />
                {errors.mobile && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">
                    {errors.mobile}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="bp-whatsapp" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.productsPage.whatsappLabel") || "WhatsApp Number (optional)"}
                </label>
                <input
                  id="bp-whatsapp"
                  type="tel"
                  value={whatsappPhone}
                  onChange={(e) => setWhatsappPhone(e.target.value)}
                  placeholder="Leave blank if same as mobile"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                />
                {errors.whatsappPhone && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">
                    {errors.whatsappPhone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="bp-email" className="block text-xs font-bold text-gray-700 mb-1">
                {t("seller.profileSetup.emailLabel") || "Email Address (optional)"}
              </label>
              <input
                id="bp-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
            </div>

            <div className="flex justify-end pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => {
                  if (validateStep1()) setStep(2);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] cursor-pointer"
              >
                <span>{t("common.next") || "Next"}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="bp-state" className="block text-xs font-bold text-gray-700 mb-1">
                  State *
                </label>
                <select
                  id="bp-state"
                  value={stateName}
                  onChange={(e) => {
                    const nextState = e.target.value;
                    setStateName(nextState);
                    const dists = DISTRICTS_BY_STATE[nextState] || [];
                    if (dists.length > 0) setDistrict(dists[0]);
                  }}
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                >
                  {SUPPORTED_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bp-district" className="block text-xs font-bold text-gray-700 mb-1">
                  District *
                </label>
                <input
                  id="bp-district"
                  list="bp-district-options"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                />
                <datalist id="bp-district-options">
                  {availableDistricts.map((d) => (
                    <option key={d} value={d} />
                  ))}
                </datalist>
              </div>

              <div>
                <label htmlFor="bp-mandal" className="block text-xs font-bold text-gray-700 mb-1">
                  Mandal *
                </label>
                <input
                  id="bp-mandal"
                  list="bp-mandal-options"
                  value={mandal}
                  onChange={(e) => setMandal(e.target.value)}
                  placeholder="Enter your mandal"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                />
                <datalist id="bp-mandal-options">
                  {availableMandals.map((m) => (
                    <option key={m} value={m} />
                  ))}
                </datalist>
              </div>

              <div>
                <label htmlFor="bp-village" className="block text-xs font-bold text-gray-700 mb-1">
                  Village / Town
                </label>
                <input
                  id="bp-village"
                  type="text"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder="Optional village or market area"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                />
              </div>
            </div>
            {errors.location && (
              <p className="text-[11px] font-semibold text-rose-600">{errors.location}</p>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                {t("seller.profileSetup.servicesLabel") || "What Do You Offer?"} *
              </label>
              <div className="grid grid-cols-2 gap-2">
                {SERVICE_OPTIONS.map((cat) => {
                  const selected = businessCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleService(cat)}
                      className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition cursor-pointer ${
                        selected
                          ? "border-[#24833A] bg-[#EAF7EE] text-[#174D25]"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    >
                      {cat === "Farm Equipment"
                        ? t("seller.equipmentRental") || "Equipment Rental"
                        : cat}
                    </button>
                  );
                })}
              </div>
              {errors.categories && (
                <p className="mt-1 text-[11px] font-semibold text-rose-600">
                  {errors.categories}
                </p>
              )}
            </div>

            {/* Optional Shop Photo */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                {t("seller.profileSetup.shopPhotoLabel") || "Shop / Service Photo (optional)"}
              </label>
              <div className="flex items-center gap-3">
                {shopPhotoDataUrl ? (
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shopPhotoDataUrl}
                      alt="Shop preview"
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setShopPhotoDataUrl("")}
                      aria-label="Remove shop photo"
                      className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-white cursor-pointer"
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                ) : null}

                <label className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#24833A]/50 bg-[#F4FBF5] px-3.5 py-2 text-xs font-bold text-[#174D25] hover:bg-[#E4F0DD] cursor-pointer">
                  <ImagePlus size={15} />
                  <span>{shopPhotoDataUrl ? "Change Photo" : "Upload Shop Photo"}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
              {errors.photo && (
                <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors.photo}</p>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>{t("common.back") || "Back"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (validateStep2()) setStep(3);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] cursor-pointer"
              >
                <span>{t("common.next") || "Next"}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-gray-900">
                  {t("seller.profileSetup.reviewHeading") || "Review Your Profile"}
                </h2>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                  {t("seller.profileSetup.notVerifiedBadge") || "Not Verified"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div>
                  <span className="text-gray-400 block text-[11px]">Seller Type</span>
                  <span className="font-bold text-gray-900">{sellerType}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px]">Shop / Provider Name</span>
                  <span className="font-bold text-gray-900">{businessName || "-"}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px]">Contact Mobile</span>
                  <span className="font-bold text-gray-900">{mobile || "-"}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px]">Location</span>
                  <span className="font-bold text-gray-900 inline-flex items-center gap-1">
                    <MapPin size={12} className="text-[#24833A]" />
                    {formatListingLocation({
                      village,
                      mandal,
                      district,
                      state: stateName,
                    })}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-gray-400 block text-[11px]">Services Offered</span>
                <span className="text-xs font-bold text-gray-900">
                  {businessCategories.join(", ")}
                </span>
              </div>
            </div>

            <label className="flex items-start gap-2.5 rounded-xl border border-[#24833A]/20 bg-[#F4FBF5] p-3.5 text-xs text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={publicContactConsent}
                onChange={(e) => setPublicContactConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#24833A]"
              />
              <span>
                {t("seller.contactConsentLabel") ||
                  "Allow farmers on RaituSevak360 to view my authorized contact mobile and WhatsApp numbers on listings I publish."}
              </span>
            </label>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>{t("common.back") || "Back"}</span>
              </button>
              <button
                type="button"
                onClick={handleSaveProfile}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] cursor-pointer"
              >
                <CheckCircle2 size={15} />
                <span>{t("seller.profileSetup.saveBtn") || "Save Business Profile"}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
