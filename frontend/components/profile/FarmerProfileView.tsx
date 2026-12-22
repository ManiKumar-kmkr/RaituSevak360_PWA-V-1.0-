"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  Phone,
  Mail,
  ArrowLeftRight,
  ChevronRight,
  UsersRound,
  Trees,
  Globe,
  HelpCircle,
  BookOpen,
  LogOut,
  CheckCircle2,
  UserCog,
} from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/Button";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" },
];

interface FarmerProfileViewProps {
  onOpenSwitchModal: () => void;
  onLogout: () => void;
}

export default function FarmerProfileView({
  onOpenSwitchModal,
  onLogout,
}: FarmerProfileViewProps) {
  const { t, language, setLanguage } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);

  const [isEditingPersonalInfo, setIsEditingPersonalInfo] = useState(false);
  const [nameInput, setNameInput] = useState(user?.name || "");
  const [emailInput, setEmailInput] = useState(user?.email || "");
  const [savedNotice, setSavedNotice] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const displayName =
    user?.name ||
    `${t("dashboard.defaultUser")} ${user?.mobile?.slice(-4) || ""}`.trim();
  const displayMobile = user?.mobile ? `+91 ${user.mobile}` : "";
  const displayEmail = user?.email || "";
  const farmerRoleLabel = t("roles.farmer.title") || "Farmer";

  const handleTogglePersonalInfo = () => {
    if (!isEditingPersonalInfo) {
      setNameInput(user?.name || "");
      setEmailInput(user?.email || "");
      setSavedNotice(false);
    }
    setIsEditingPersonalInfo((prev) => !prev);
  };

  const handleSavePersonalInfo = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    if (!trimmedName) return;
    updateUser({
      name: trimmedName,
      email: emailInput.trim() || user?.email || "",
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 pb-36 md:pb-24">
      {/* Section A: Clean Balanced Profile Header Card */}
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
                  {farmerRoleLabel}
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
            id="farmer-profile-switch-role"
            type="button"
            onClick={onOpenSwitchModal}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#1e6e30] active:scale-[0.99] cursor-pointer shrink-0"
          >
            <ArrowLeftRight size={14} strokeWidth={2.3} />
            <span>{t("dashboard.switchToSeller") || "Switch to Seller / Vendor"}</span>
          </button>
        </div>
      </section>

      {/* Section B: My Account */}
      <section aria-label={t("profile.farmer.myAccount") || "My Account"}>
        <h2 className="px-1 pb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
          {t("profile.farmer.myAccount") || "My Account"}
        </h2>

        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white divide-y divide-gray-100 shadow-2xs">
          {/* 1. Personal Information */}
          <div>
            <button
              id="profile-row-personal-info"
              type="button"
              onClick={handleTogglePersonalInfo}
              aria-expanded={isEditingPersonalInfo}
              className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-gray-50/80 transition cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF7EE] text-[#24833A]">
                  <UserCog size={20} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-gray-900">
                    {t("profile.farmer.personalInfo") || "Personal Information"}
                  </h3>
                  <p className="text-xs text-gray-500 truncate">
                    {t("profile.farmer.personalInfoDesc") || "Update your name or email"}
                  </p>
                </div>
              </div>
              <ChevronRight
                size={18}
                className={`shrink-0 text-gray-400 transition-transform ${
                  isEditingPersonalInfo ? "rotate-90 text-[#24833A]" : ""
                }`}
              />
            </button>

            {isEditingPersonalInfo && (
              <form
                onSubmit={handleSavePersonalInfo}
                className="border-t border-gray-100 bg-[#F9FCF9] px-4 py-4 flex flex-col gap-3"
              >
                <div>
                  <label
                    htmlFor="farmer-edit-name"
                    className="block text-xs font-bold text-gray-700 mb-1"
                  >
                    {t("profile.fullName") || "Full Name"}
                  </label>
                  <input
                    id="farmer-edit-name"
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    required
                    className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs sm:text-sm text-gray-900 focus:border-[#24833A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="farmer-edit-email"
                    className="block text-xs font-bold text-gray-700 mb-1"
                  >
                    {t("profile.emailAddress") || "Email Address"}
                  </label>
                  <input
                    id="farmer-edit-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder={t("profile.notProvided") || "Not provided"}
                    className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs sm:text-sm text-gray-900 focus:border-[#24833A] focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  {savedNotice ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#24833A]">
                      <CheckCircle2 size={14} />
                      <span>{t("profile.farmer.savedMessage") || "Saved"}</span>
                    </span>
                  ) : (
                    <span />
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsEditingPersonalInfo(false)}
                      className="rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 cursor-pointer"
                    >
                      {t("common.cancel") || "Cancel"}
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#24833A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1e6e30] cursor-pointer"
                    >
                      {t("common.save") || "Save"}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* 2. My Labour Profile */}
          <Link
            id="profile-link-provider-labour"
            href="/dashboard/labour?tab=provider"
            className="flex items-center justify-between gap-3 p-4 hover:bg-gray-50/80 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF7E0] text-[#B45309]">
                <UsersRound size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-gray-900">
                  {t("profile.farmer.myLabourProfile") || "My Labour Profile"}
                </h3>
                <p className="text-xs text-gray-500 truncate">
                  {t("profile.farmer.myLabourProfileDesc") ||
                    "Manage your worker or crew listing"}
                </p>
              </div>
            </div>
            <ChevronRight size={18} className="shrink-0 text-gray-400" />
          </Link>

          {/* 3. My Land Listings */}
          <Link
            id="profile-link-provider-land"
            href="/dashboard/farm?tab=provider"
            className="flex items-center justify-between gap-3 p-4 hover:bg-gray-50/80 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF7EE] text-[#24833A]">
                <Trees size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-gray-900">
                  {t("profile.farmer.myLandListings") || "My Land Listings"}
                </h3>
                <p className="text-xs text-gray-500 truncate">
                  {t("profile.farmer.myLandListingsDesc") ||
                    "Manage your agricultural land listings"}
                </p>
              </div>
            </div>
            <ChevronRight size={18} className="shrink-0 text-gray-400" />
          </Link>
        </div>
      </section>

      {/* Section D: App Language */}
      <section aria-label={t("profile.language") || "App Language"}>
        <h2 className="px-1 pb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
          {t("profile.language") || "App Language"}
        </h2>

        <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-2xs">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-gray-600">
            <Globe size={16} className="text-[#24833A]" />
            <span>{t("settings.appLanguage") || "App Language"}</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`min-h-[44px] rounded-xl px-2.5 py-2.5 text-center text-xs sm:text-sm font-bold transition active:scale-95 cursor-pointer ${
                  language === lang.code
                    ? "bg-[#24833A] text-white shadow-xs"
                    : "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section E: Help & Support */}
      <section aria-label={t("profile.farmer.helpAndSupport") || "Help & Support"}>
        <h2 className="px-1 pb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
          {t("profile.farmer.helpAndSupport") || "Help & Support"}
        </h2>

        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white divide-y divide-gray-100 shadow-2xs">
          <Link
            id="profile-link-help-support"
            href="/dashboard/help"
            className="flex items-center justify-between gap-3 p-4 hover:bg-gray-50/80 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF7EE] text-[#24833A]">
                <HelpCircle size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-gray-900">
                  {t("profile.farmer.helpAndSupport") || "Help & Support"}
                </h3>
                <p className="text-xs text-gray-500 truncate">
                  {t("profile.farmer.helpSupportRowDesc") ||
                    "Guidance for using RaituSevak360"}
                </p>
              </div>
            </div>
            <ChevronRight size={18} className="shrink-0 text-gray-400" />
          </Link>

          <Link
            id="profile-link-how-to-use"
            href="/dashboard/help#how-to-use"
            className="flex items-center justify-between gap-3 p-4 hover:bg-gray-50/80 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF7E0] text-[#B45309]">
                <BookOpen size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-gray-900">
                  {t("profile.farmer.howToUse") || "How to Use"}
                </h3>
                <p className="text-xs text-gray-500 truncate">
                  {t("profile.farmer.howToUseDesc") ||
                    "4 simple steps to find services and call owners"}
                </p>
              </div>
            </div>
            <ChevronRight size={18} className="shrink-0 text-gray-400" />
          </Link>
        </div>
      </section>

      {/* Section F: Full-Width Logout Button (Ample clearance above floating Voice Assistant) */}
      <div className="pt-1 pb-6">
        <Button
          id="btn-profile-logout"
          variant="secondary"
          size="lg"
          fullWidth
          onClick={onLogout}
          leftIcon={<LogOut size={18} />}
          className="min-h-[48px] border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          {t("common.logout")}
        </Button>
      </div>
    </div>
  );
}
