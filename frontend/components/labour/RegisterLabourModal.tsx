"use client";

import React, { useState, useEffect } from "react";
import { X, Plus, AlertCircle, ShieldCheck } from "lucide-react";
import {
  LabourWorker,
  LabourWorkType,
  LabourWageUnit,
  WorkerAvailability,
} from "@/types/labour";
import { useCartStore } from "@/store/cart-store";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import { SUPPORTED_STATES, DISTRICTS_BY_STATE, MANDALS_BY_DISTRICT } from "@/lib/locations";
import { normalizeIndianPhone } from "@/lib/contact";

interface RegisterLabourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (worker: LabourWorker) => void;
  existingProfile?: LabourWorker | null;
}

const ALL_WORK_TYPES: { id: LabourWorkType; label: string }[] = [
  { id: "harvesting", label: "Harvesting" },
  { id: "sowing", label: "Sowing & Nursery" },
  { id: "weeding", label: "Weeding" },
  { id: "spraying", label: "Spraying" },
  { id: "general", label: "General Farm Work" },
];

const AVAILABLE_SKILLS = [
  "Sickle Harvesting",
  "Paddy Threshing",
  "Nursery Sowing",
  "Line Transplanting",
  "Power Sprayer",
  "Hand Weeding",
  "Cotton Picking",
  "Chilli Harvesting",
  "Drip Maintenance",
];

export default function RegisterLabourModal({
  isOpen,
  onClose,
  onSuccess,
  existingProfile,
}: RegisterLabourModalProps) {
  const { t } = useTranslation();
  const currentUser = useAuthStore((state) => state.user);
  const setMyWorkerProfile = useCartStore((state) => state.setMyWorkerProfile);

  const [name, setName] = useState("");
  const [workerType, setWorkerType] = useState<"individual" | "crew">("individual");
  const [crewSize, setCrewSize] = useState<number>(4);
  const [selectedWorkTypes, setSelectedWorkTypes] = useState<LabourWorkType[]>([
    "harvesting",
  ]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState("");
  const [experienceYears, setExperienceYears] = useState<string>("3");
  const [stateName, setStateName] = useState("Telangana");
  const [district, setDistrict] = useState("Warangal");
  const [mandal, setMandal] = useState("Narsampet");
  const [village, setVillage] = useState("");
  const [dailyRate, setDailyRate] = useState<string>("500");
  const [wageUnit, setWageUnit] = useState<LabourWageUnit>("per_day");
  const [availability, setAvailability] = useState<WorkerAvailability>("available");
  const [phone, setPhone] = useState("");
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [bio, setBio] = useState("");
  const [contactConsent, setContactConsent] = useState(false);
  const [isAdultConfirmed, setIsAdultConfirmed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOpen) return;

    if (existingProfile) {
      const isGroup =
        existingProfile.workerType === "crew" ||
        Boolean(existingProfile.crewSize && existingProfile.crewSize > 1);
      setName(existingProfile.name || "");
      setWorkerType(isGroup ? "crew" : "individual");
      setCrewSize(existingProfile.crewSize || 4);
      setSelectedWorkTypes(
        existingProfile.workTypes.filter((w) => w !== "all") || ["harvesting"]
      );
      setSelectedSkills(existingProfile.skills || []);
      setExperienceYears(
        existingProfile.experienceYears !== undefined
          ? String(existingProfile.experienceYears)
          : ""
      );
      setStateName(existingProfile.state || "Telangana");
      setDistrict(existingProfile.district || "Warangal");
      setMandal(existingProfile.mandal || "Narsampet");
      setVillage(existingProfile.village || "");
      setDailyRate(String(existingProfile.dailyRate || 500));
      setWageUnit(existingProfile.wageUnit || "per_day");
      setAvailability(existingProfile.availability || "available");
      setPhone(existingProfile.phone || "");
      setWhatsappPhone(existingProfile.whatsappPhone || "");
      setBio(existingProfile.bio || "");
      setContactConsent(Boolean(existingProfile.contactConsent));
      setIsAdultConfirmed(Boolean(existingProfile.isAdultConfirmed ?? true));
    } else {
      setName(currentUser?.name || "");
      setWorkerType("individual");
      setCrewSize(4);
      setSelectedWorkTypes(["harvesting"]);
      setSelectedSkills(["Sickle Harvesting"]);
      setExperienceYears("");
      setStateName("Telangana");
      setDistrict("Warangal");
      setMandal("Narsampet");
      setVillage("");
      setDailyRate("500");
      setWageUnit("per_day");
      setAvailability("available");
      setPhone("");
      setWhatsappPhone("");
      setBio("");
      setContactConsent(false);
      setIsAdultConfirmed(false);
    }
    setErrors({});
  }, [existingProfile, currentUser, isOpen]);

  if (!isOpen) return null;

  const districts = DISTRICTS_BY_STATE[stateName] || DISTRICTS_BY_STATE.Telangana;
  const mandals = MANDALS_BY_DISTRICT[district] || [];

  const toggleWorkType = (type: LabourWorkType) => {
    setSelectedWorkTypes((prev) => {
      if (prev.includes(type)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== type);
      }
      return [...prev, type];
    });
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleAddCustomSkill = () => {
    const clean = customSkill.trim();
    if (clean && !selectedSkills.includes(clean)) {
      setSelectedSkills((prev) => [...prev, clean]);
      setCustomSkill("");
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = t("labour.errName") || "Worker or crew name is required";
    }
    if (workerType === "crew" && (!crewSize || crewSize < 2)) {
      nextErrors.crewSize = t("labour.errCrewSize") || "Crew size must be at least 2 workers";
    }
    if (!district.trim() || !mandal.trim()) {
      nextErrors.location = t("labour.errLocation") || "District and Mandal are required";
    }
    const rateNum = Number(dailyRate);
    if (!rateNum || rateNum <= 0) {
      nextErrors.dailyRate = t("labour.errWage") || "Enter a valid expected wage";
    }
    if (!isAdultConfirmed) {
      nextErrors.adult =
        t("labour.errAdultConfirm") ||
        "You must confirm all registered workers are adults (18+ years).";
    }
    if (!contactConsent) {
      nextErrors.contactConsent =
        t("labour.errContactConsent") ||
        "Explicit consent is required before showing contact details.";
    }
    const validMobile = normalizeIndianPhone(phone);
    if (!validMobile) {
      nextErrors.phone =
        t("labour.errPhone") || "Enter a valid 10-digit Indian mobile number";
    }
    if (whatsappPhone.trim() && !normalizeIndianPhone(whatsappPhone)) {
      nextErrors.whatsappPhone =
        t("labour.errWhatsapp") || "Enter a valid 10-digit WhatsApp number";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Authorization check when editing an existing listing
    if (
      existingProfile?.ownerUserId &&
      currentUser?.id &&
      existingProfile.ownerUserId !== currentUser.id
    ) {
      setErrors({
        general:
          t("labour.errUnauthorizedEdit") ||
          "You are not authorized to edit another provider's listing.",
      });
      return;
    }

    const cleanName = name.trim();
    const initials =
      cleanName
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "FL";

    const cleanMobile = normalizeIndianPhone(phone)!;
    const cleanWa = whatsappPhone.trim()
      ? normalizeIndianPhone(whatsappPhone) || undefined
      : undefined;

    const locationParts = [village.trim(), mandal.trim(), district.trim(), stateName]
      .filter(Boolean)
      .join(", ");

    const workerRecord: LabourWorker = {
      id: existingProfile?.id || `wrk-user-${Date.now()}`,
      name: cleanName,
      avatar: initials,
      workerType,
      crewSize: workerType === "crew" ? Number(crewSize) : 1,
      workTypes: selectedWorkTypes,
      specialization:
        selectedWorkTypes.length > 0
          ? selectedWorkTypes.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(", ")
          : "Farm Labour",
      skills: selectedSkills.length > 0 ? selectedSkills : ["General Farm Work"],
      experienceYears: experienceYears.trim()
        ? Math.max(0, Number(experienceYears))
        : undefined,
      dailyRate: Number(dailyRate),
      wageUnit,
      location: locationParts,
      village: village.trim() || undefined,
      mandal: mandal.trim(),
      district: district.trim(),
      state: stateName,
      preferredLocations: [village.trim(), mandal.trim(), district.trim()].filter(Boolean),
      availability,
      languages: existingProfile?.languages || ["Telugu"],
      isActive: existingProfile?.isActive !== undefined ? existingProfile.isActive : true,
      bio: bio.trim() || "Agricultural work services available across local mandals.",
      phone: cleanMobile,
      whatsappPhone: cleanWa,
      contactConsent,
      photoConsent: false,
      isAdultConfirmed,
      lastUpdated: new Date().toISOString().slice(0, 10),
      ownerUserId: existingProfile?.ownerUserId || currentUser?.id,
      isMyProfile: true,
      isSample: false,
    };

    setMyWorkerProfile(workerRecord);
    onSuccess(workerRecord);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-100 pb-3.5">
          <div>
            <h2 className="text-base font-bold text-gray-900">
              {existingProfile
                ? t("labour.editProfileTitle") || "Edit Labour Listing"
                : t("labour.registerTitle") || "Register as Farm Labour"}
            </h2>
            <p className="text-xs text-gray-500">
              {t("labour.registerSubtitle") ||
                "Publish your agricultural skills so farmers can contact you directly"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-700 cursor-pointer"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3.5">
          {errors.general && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle size={14} />
              <span>{errors.general}</span>
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              {t("labour.form.nameLabel") || "Worker or Crew Name *"}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Srinivasulu / Venkat Harvest Crew"
              className="h-11 w-full rounded-xl border border-gray-200 px-3.5 text-xs sm:text-sm text-gray-900 focus:border-[#24833A] focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-[11px] text-red-600">{errors.name}</p>}
          </div>

          {/* Individual vs Crew */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setWorkerType("individual")}
              className={`rounded-xl border py-2.5 text-xs font-bold transition cursor-pointer ${
                workerType === "individual"
                  ? "border-[#24833A] bg-[#E4F0DD] text-[#174D25]"
                  : "border-gray-200 bg-white text-gray-600"
              }`}
            >
              {t("labour.individualLabel") || "Individual Worker"}
            </button>
            <button
              type="button"
              onClick={() => setWorkerType("crew")}
              className={`rounded-xl border py-2.5 text-xs font-bold transition cursor-pointer ${
                workerType === "crew"
                  ? "border-[#24833A] bg-[#E4F0DD] text-[#174D25]"
                  : "border-gray-200 bg-white text-gray-600"
              }`}
            >
              {t("labour.groupCrewLabel") || "Crew / Group"}
            </button>
          </div>

          {workerType === "crew" && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t("labour.form.crewSizeLabel") || "Number of Workers (Crew Size) *"}
              </label>
              <input
                type="number"
                min={2}
                max={100}
                value={crewSize}
                onChange={(e) => setCrewSize(Number(e.target.value))}
                className="h-11 w-full rounded-xl border border-gray-200 px-3.5 text-xs sm:text-sm text-gray-900 focus:border-[#24833A] focus:outline-none"
              />
              {errors.crewSize && (
                <p className="mt-1 text-[11px] text-red-600">{errors.crewSize}</p>
              )}
            </div>
          )}

          {/* Work Types */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              {t("labour.form.workTypesLabel") || "Agricultural Work Categories *"}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ALL_WORK_TYPES.map((wt) => {
                const selected = selectedWorkTypes.includes(wt.id);
                return (
                  <button
                    key={wt.id}
                    type="button"
                    onClick={() => toggleWorkType(wt.id)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                      selected
                        ? "bg-[#24833A] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {wt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Agricultural Skills */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              {t("labour.form.skillsLabel") || "Skills"}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_SKILLS.map((sk) => {
                const selected = selectedSkills.includes(sk);
                return (
                  <button
                    key={sk}
                    type="button"
                    onClick={() => toggleSkill(sk)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                      selected
                        ? "border-[#24833A] bg-[#E4F0DD] text-[#174D25]"
                        : "border-gray-200 bg-white text-gray-600"
                    }`}
                  >
                    {sk}
                  </button>
                );
              })}
            </div>
            <div className="mt-2 flex gap-1.5">
              <input
                type="text"
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                placeholder={t("labour.form.addCustomSkill") || "Add another skill..."}
                className="flex-1 h-9 rounded-xl border border-gray-200 px-3 text-xs focus:border-[#24833A] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddCustomSkill}
                className="inline-flex items-center gap-1 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-bold text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <Plus size={12} />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Experience & Availability */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t("labour.form.experienceLabel") || "Experience (Years)"}
              </label>
              <input
                type="number"
                min={0}
                max={60}
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                placeholder="e.g. 5"
                className="h-11 w-full rounded-xl border border-gray-200 px-3 text-xs sm:text-sm focus:border-[#24833A] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t("labour.form.availabilityLabel") || "Availability *"}
              </label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value as WorkerAvailability)}
                className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs sm:text-sm focus:border-[#24833A] focus:outline-none"
              >
                <option value="available">{t("discovery.available") || "Available"}</option>
                <option value="unavailable">{t("discovery.unavailable") || "Unavailable"}</option>
              </select>
            </div>
          </div>

          {/* Location: State, District, Mandal, Village */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t("discovery.selectState") || "State *"}
              </label>
              <select
                value={stateName}
                onChange={(e) => {
                  const nextState = e.target.value;
                  setStateName(nextState);
                  const nextDist = (DISTRICTS_BY_STATE[nextState] || [])[0] || "";
                  setDistrict(nextDist);
                  setMandal((MANDALS_BY_DISTRICT[nextDist] || [])[0] || "");
                }}
                className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs font-semibold focus:border-[#24833A] focus:outline-none"
              >
                {SUPPORTED_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t("discovery.selectDistrict") || "District *"}
              </label>
              <select
                value={district}
                onChange={(e) => {
                  const nextDist = e.target.value;
                  setDistrict(nextDist);
                  setMandal((MANDALS_BY_DISTRICT[nextDist] || [])[0] || "");
                }}
                className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs font-semibold focus:border-[#24833A] focus:outline-none"
              >
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t("discovery.selectMandal") || "Mandal *"}
              </label>
              {mandals.length > 0 ? (
                <select
                  value={mandal}
                  onChange={(e) => setMandal(e.target.value)}
                  className="h-10 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs font-semibold focus:border-[#24833A] focus:outline-none"
                >
                  {mandals.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={mandal}
                  onChange={(e) => setMandal(e.target.value)}
                  className="h-10 w-full rounded-xl border border-gray-200 px-3 text-xs focus:border-[#24833A] focus:outline-none"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t("discovery.villagePlaceholder") || "Village (optional)"}
              </label>
              <input
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                placeholder="Village name"
                className="h-10 w-full rounded-xl border border-gray-200 px-3 text-xs focus:border-[#24833A] focus:outline-none"
              />
            </div>
          </div>
          {errors.location && <p className="text-[11px] text-red-600">{errors.location}</p>}

          {/* Expected Wage & Wage Unit */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {workerType === "crew"
                  ? t("labour.form.wagePerWorkerLabel") || "Expected Wage / Worker (₹) *"
                  : t("labour.form.wageLabel") || "Expected Wage (₹) *"}
              </label>
              <input
                type="number"
                min={50}
                value={dailyRate}
                onChange={(e) => setDailyRate(e.target.value)}
                className="h-11 w-full rounded-xl border border-gray-200 px-3 text-xs sm:text-sm focus:border-[#24833A] focus:outline-none"
              />
              {errors.dailyRate && (
                <p className="mt-1 text-[11px] text-red-600">{errors.dailyRate}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t("labour.form.wageUnitLabel") || "Wage Unit *"}
              </label>
              <select
                value={wageUnit}
                onChange={(e) => setWageUnit(e.target.value as LabourWageUnit)}
                className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-xs sm:text-sm focus:border-[#24833A] focus:outline-none"
              >
                <option value="per_day">{t("labour.unitPerDay") || "Per Day"}</option>
                <option value="per_hour">{t("labour.unitPerHour") || "Per Hour"}</option>
                <option value="per_acre">{t("labour.unitPerAcre") || "Per Acre"}</option>
              </select>
            </div>
          </div>

          {/* Contact Phone & Optional WhatsApp */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t("labour.form.phoneLabel") || "Contact Mobile (+91) *"}
              </label>
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="10-digit mobile"
                className="h-11 w-full rounded-xl border border-gray-200 px-3 text-xs sm:text-sm focus:border-[#24833A] focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-[11px] text-red-600">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t("labour.form.whatsappLabel") || "WhatsApp Number (Optional)"}
              </label>
              <input
                type="tel"
                maxLength={10}
                value={whatsappPhone}
                onChange={(e) => setWhatsappPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="10-digit WhatsApp"
                className="h-11 w-full rounded-xl border border-gray-200 px-3 text-xs sm:text-sm focus:border-[#24833A] focus:outline-none"
              />
              {errors.whatsappPhone && (
                <p className="mt-1 text-[11px] text-red-600">{errors.whatsappPhone}</p>
              )}
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              {t("labour.form.bioLabel") || "Short Work Description"}
            </label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Describe the type of agricultural work, preferred mandals, and timing..."
              className="w-full rounded-xl border border-gray-200 p-3 text-xs sm:text-sm focus:border-[#24833A] focus:outline-none"
            />
          </div>

          {/* Explicit Adult Confirmation + Contact Sharing Consent */}
          <div className="rounded-2xl border border-emerald-200 bg-[#F4FBF5] p-3.5 flex flex-col gap-2.5 text-xs">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={isAdultConfirmed}
                onChange={(e) => setIsAdultConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#24833A]"
              />
              <span className="text-gray-800 font-medium">
                {t("labour.form.adultConfirmText") ||
                  "I confirm that I (and all listed crew members) are adults aged 18 years or above."}
              </span>
            </label>
            {errors.adult && <p className="text-[11px] text-red-600">{errors.adult}</p>}

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={contactConsent}
                onChange={(e) => setContactConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#24833A]"
              />
              <span className="text-gray-800 font-medium">
                {t("labour.form.contactConsentText") ||
                  "I consent to share my contact number publicly with farmers on RaituSevak360 for agricultural work inquiries."}
              </span>
            </label>
            {errors.contactConsent && (
              <p className="text-[11px] text-red-600">{errors.contactConsent}</p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
            >
              {t("common.cancel") || "Cancel"}
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] cursor-pointer"
            >
              <ShieldCheck size={14} />
              <span>
                {existingProfile
                  ? t("labour.saveChangesBtn") || "Save Listing"
                  : t("labour.publishListingBtn") || "Publish Listing"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
