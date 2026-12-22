"use client";

import React, { useState, useEffect } from "react";
import { X, Trees, CheckCircle2, AlertCircle, ImagePlus, Trash2 } from "lucide-react";
import { LandPlot, SoilType } from "@/types/land";
import { useCartStore } from "@/store/cart-store";
import { useAuthStore } from "@/store/auth-store";
import { normalizeIndianPhone } from "@/lib/contact";
import { SUPPORTED_STATES } from "@/lib/locations";

interface ListLandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (land: LandPlot) => void;
  existingListing?: LandPlot | null;
}

const CROPS_OPTIONS = [
  "Paddy",
  "Cotton",
  "Chilli",
  "Maize",
  "Groundnut",
  "Sugarcane",
  "Vegetables",
  "Pulses",
  "Millets",
  "Turmeric",
];

const SOIL_OPTIONS: { id: SoilType; label: string }[] = [
  { id: "black_cotton", label: "Black Cotton Soil (Regur)" },
  { id: "red_loam", label: "Red Sandy Loam Soil" },
  { id: "alluvial", label: "Alluvial Basin Soil" },
  { id: "sandy_loam", label: "Sandy Loam Soil" },
  { id: "clay", label: "Heavy Clay Soil" },
];

export default function ListLandModal({
  isOpen,
  onClose,
  onSuccess,
  existingListing,
}: ListLandModalProps) {
  const user = useAuthStore((state) => state.user);
  const addMyLandListing = useCartStore((state) => state.addMyLandListing);
  const updateMyLandListing = useCartStore((state) => state.updateMyLandListing);

  const [title, setTitle] = useState("");
  const [acreage, setAcreage] = useState<number>(4.5);
  const [soilType, setSoilType] = useState<SoilType>("black_cotton");
  const [irrigation, setIrrigation] = useState("");
  const [waterAvailability, setWaterAvailability] = useState(
    "Dedicated Borewell with 3-phase pump"
  );
  const [suitableCrops, setSuitableCrops] = useState<string[]>([
    "Paddy",
    "Cotton",
  ]);
  const [pricePerAcrePerYear, setPricePerAcrePerYear] = useState<number>(30000);
  const [rentalPeriod, setRentalPeriod] = useState("1 Year renewable lease");
  const [availability, setAvailability] = useState<
    "available" | "reserved" | "leased"
  >("available");
  const [roadAccess, setRoadAccess] = useState(
    "Direct Tractor Road with Bund Track"
  );
  const [fenced, setFenced] = useState(true);
  const [stateName, setStateName] = useState("Telangana");
  const [district, setDistrict] = useState("Warangal");
  const [mandal, setMandal] = useState("Kazipet");
  const [village, setVillage] = useState("");
  const [description, setDescription] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [contactConsent, setContactConsent] = useState(true);
  const [imageUrl, setImageUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (existingListing) {
      setTitle(existingListing.title || "");
      setAcreage(existingListing.acreage || 4.5);
      setSoilType(existingListing.soilType || "black_cotton");
      setIrrigation(existingListing.irrigation || "");
      setWaterAvailability(
        existingListing.waterSource || "Dedicated Borewell with 3-phase pump"
      );
      setSuitableCrops(existingListing.suitableCrops || ["Paddy", "Cotton"]);
      setPricePerAcrePerYear(existingListing.pricePerAcrePerYear || 30000);
      setRentalPeriod(existingListing.leaseTerms || "1 Year renewable lease");
      setAvailability(existingListing.availability || "available");
      setRoadAccess(existingListing.roadAccess || "Direct Tractor Road");
      setFenced(existingListing.fenced ?? true);
      setStateName(existingListing.state || "Telangana");
      setDistrict(existingListing.district || "");
      setMandal(existingListing.mandal || "");
      setVillage(existingListing.village || existingListing.location || "");
      setDescription(existingListing.description || existingListing.leaseTerms || "");
      setOwnerName(existingListing.ownerName || user?.name || "");
      setOwnerPhone(existingListing.ownerPhone || user?.mobile || "");
      setWhatsappPhone(existingListing.whatsappPhone || existingListing.ownerPhone || "");
      setContactConsent(existingListing.contactConsent !== false);
      setImageUrl(existingListing.image || existingListing.images?.[0] || "");
    } else {
      setTitle("");
      setAcreage(4.5);
      setSoilType("black_cotton");
      setIrrigation("Borewell + Canal Rights");
      setWaterAvailability("Dedicated Borewell with 3-phase pump");
      setSuitableCrops(["Paddy", "Cotton", "Chilli"]);
      setPricePerAcrePerYear(30000);
      setRentalPeriod("1 Year renewable lease");
      setAvailability("available");
      setRoadAccess("Direct Tractor Road Access");
      setFenced(true);
      setStateName("Telangana");
      setDistrict("");
      setMandal("");
      setVillage("");
      setDescription("");
      setOwnerName(user?.name || "");
      setOwnerPhone(user?.mobile || "");
      setWhatsappPhone("");
      setContactConsent(true);
      setImageUrl("");
    }
    setErrors({});
  }, [existingListing, user, isOpen]);

  if (!isOpen) return null;

  const toggleCrop = (crop: string) => {
    setSuitableCrops((prev) =>
      prev.includes(crop) ? prev.filter((c) => c !== crop) : [...prev, crop]
    );
  };

  const getSoilTypeName = (type: SoilType) => {
    const found = SOIL_OPTIONS.find((s) => s.id === type);
    return found ? found.label : "Agricultural Soil";
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: "Photo must be under 2 MB" }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageUrl(reader.result);
        setErrors((prev) => ({ ...prev, image: "" }));
      }
    };
    reader.readAsDataURL(file);
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = "Land title is required";
    }
    if (!district.trim() || !mandal.trim()) {
      newErrors.location = "District and mandal are required";
    }
    if (acreage <= 0 || isNaN(acreage)) {
      newErrors.acreage = "Acreage must be greater than 0";
    }
    if (!soilType) {
      newErrors.soilType = "Please select a valid soil type";
    }
    if (pricePerAcrePerYear <= 0 || isNaN(pricePerAcrePerYear)) {
      newErrors.pricePerAcrePerYear = "Annual rental price must be greater than ₹0";
    }
    if (!rentalPeriod.trim()) {
      newErrors.rentalPeriod = "Rental period / lease terms are required";
    }
    if (!ownerName.trim()) {
      newErrors.ownerName = "Landowner name is required";
    }

    const normalizedPhone = normalizeIndianPhone(ownerPhone);
    if (contactConsent && !normalizedPhone) {
      newErrors.ownerPhone =
        "Enter a valid 10-digit mobile number or uncheck contact sharing consent";
    } else if (ownerPhone.trim() && !normalizedPhone) {
      newErrors.ownerPhone = "Enter a valid 10-digit Indian mobile number";
    }

    if (whatsappPhone.trim() && !normalizeIndianPhone(whatsappPhone)) {
      newErrors.whatsappPhone = "Enter a valid 10-digit WhatsApp mobile number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    const landId = existingListing?.id || `lnd-user-${Date.now()}`;
    const validPhone = normalizeIndianPhone(ownerPhone) || undefined;
    const validWhatsapp = normalizeIndianPhone(whatsappPhone) || validPhone;
    const cleanLocation = [village.trim(), mandal.trim(), district.trim(), stateName]
      .filter(Boolean)
      .join(", ");

    const plotData: LandPlot = {
      id: landId,
      title: title.trim(),
      location: cleanLocation,
      village: village.trim() || undefined,
      mandal: mandal.trim(),
      district: district.trim(),
      state: stateName,
      acreage: Number(acreage),
      soilType,
      soilTypeName: getSoilTypeName(soilType),
      irrigation: irrigation.trim() || "Borewell / Canal irrigation",
      suitableCrops:
        suitableCrops.length > 0 ? suitableCrops : ["Paddy", "Vegetables"],
      pricePerAcrePerYear: Number(pricePerAcrePerYear),
      pricePerSeason: Math.round(Number(pricePerAcrePerYear) / 2),
      roadAccess: roadAccess.trim() || "Agricultural approach road",
      leaseTerms: rentalPeriod.trim(),
      waterSource: waterAvailability.trim() || "Borewell supply",
      fenced,
      description:
        description.trim() ||
        `${acreage} Acres ${getSoilTypeName(soilType)} plot in ${mandal.trim()}, ${district.trim()}.`,
      isActive:
        existingListing?.isActive !== undefined ? existingListing.isActive : true,
      ownerName: ownerName.trim(),
      ownerPhone: contactConsent ? validPhone : undefined,
      whatsappPhone: contactConsent ? validWhatsapp : undefined,
      contactConsent,
      image: imageUrl || "/images/listings/farmland.svg",
      images: imageUrl ? [imageUrl] : undefined,
      availability,
      lastUpdated: new Date().toISOString().split("T")[0],
      ownerUserId: existingListing?.ownerUserId || user?.id,
      isMyListing: true,
      isSample: false,
    };

    if (existingListing) {
      updateMyLandListing(plotData);
    } else {
      addMyLandListing(plotData);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess(plotData);
    }, 200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs animate-in fade-in duration-150 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="list-land-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xl animate-in zoom-in-95 duration-150 my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-100 pb-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-[#174D25]">
              <Trees size={24} />
            </div>
            <div>
              <h2 id="list-land-title" className="text-base font-bold text-gray-900">
                {existingListing ? "Edit Farmland Listing" : "List Farmland for Lease"}
              </h2>
              <p className="text-xs text-gray-500">
                Publish plot details for direct farmer calls and WhatsApp inquiries
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition cursor-pointer"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-4 flex flex-col gap-3.5 max-h-[65vh] overflow-y-auto pr-1"
        >
          <div>
            <label
              htmlFor="land-title-input"
              className="block text-xs font-bold text-gray-700 mb-1"
            >
              Farmland Title / Name *
            </label>
            <input
              id="land-title-input"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: "" }));
              }}
              placeholder="e.g. Irrigated Black Cotton Plot near Canal"
              className={`h-10 w-full rounded-xl border bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:outline-none ${
                errors.title ? "border-rose-500" : "border-gray-200 focus:border-[#24833A]"
              }`}
            />
            {errors.title && (
              <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-rose-600">
                <AlertCircle size={12} />
                <span>{errors.title}</span>
              </p>
            )}
          </div>

          {/* State, District, Mandal, Village */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="land-state-select"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                State *
              </label>
              <select
                id="land-state-select"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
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
              <label
                htmlFor="land-district-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                District *
              </label>
              <input
                id="land-district-input"
                type="text"
                value={district}
                onChange={(e) => {
                  setDistrict(e.target.value);
                  if (errors.location) setErrors((prev) => ({ ...prev, location: "" }));
                }}
                placeholder="e.g. Warangal"
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="land-mandal-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Mandal *
              </label>
              <input
                id="land-mandal-input"
                type="text"
                value={mandal}
                onChange={(e) => {
                  setMandal(e.target.value);
                  if (errors.location) setErrors((prev) => ({ ...prev, location: "" }));
                }}
                placeholder="e.g. Kazipet"
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="land-loc-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Village (optional)
              </label>
              <input
                id="land-loc-input"
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                placeholder="e.g. Madikonda"
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
            </div>
          </div>
          {errors.location && (
            <p className="flex items-center gap-1 text-[11px] font-semibold text-rose-600">
              <AlertCircle size={12} />
              <span>{errors.location}</span>
            </p>
          )}

          {/* Acreage & Soil Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="land-acre-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Total Acreage (Acres) *
              </label>
              <input
                id="land-acre-input"
                type="number"
                step="0.5"
                min="0.5"
                max="500"
                value={acreage}
                onChange={(e) => {
                  setAcreage(Number(e.target.value));
                  if (errors.acreage) setErrors((prev) => ({ ...prev, acreage: "" }));
                }}
                className={`h-10 w-full rounded-xl border bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:outline-none font-bold ${
                  errors.acreage ? "border-rose-500" : "border-gray-200 focus:border-[#24833A]"
                }`}
              />
            </div>

            <div>
              <label
                htmlFor="land-soil-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Soil Classification *
              </label>
              <select
                id="land-soil-input"
                value={soilType}
                onChange={(e) => setSoilType(e.target.value as SoilType)}
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              >
                {SOIL_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Irrigation & Water Source */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="land-irrig-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Irrigation Source
              </label>
              <input
                id="land-irrig-input"
                type="text"
                value={irrigation}
                onChange={(e) => setIrrigation(e.target.value)}
                placeholder="e.g. Borewell + Canal"
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="land-water-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Water Availability
              </label>
              <input
                id="land-water-input"
                type="text"
                value={waterAvailability}
                onChange={(e) => setWaterAvailability(e.target.value)}
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
            </div>
          </div>

          {/* Suitable Crops Chips */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Suitable Crops
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CROPS_OPTIONS.map((crop) => {
                const selected = suitableCrops.includes(crop);
                return (
                  <button
                    key={crop}
                    type="button"
                    onClick={() => toggleCrop(crop)}
                    className={`rounded-xl px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer active:scale-95 ${
                      selected
                        ? "bg-[#24833A] text-white shadow-2xs"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {selected ? "✓ " : "+ "}
                    {crop}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Indicative Annual Price & Lease Terms */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="land-price-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Indicative Annual Rent (₹/acre/year) *
              </label>
              <input
                id="land-price-input"
                type="number"
                step="500"
                min="1000"
                value={pricePerAcrePerYear}
                onChange={(e) => setPricePerAcrePerYear(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-bold text-[#174D25] focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="land-period-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Lease Terms *
              </label>
              <input
                id="land-period-input"
                type="text"
                value={rentalPeriod}
                onChange={(e) => setRentalPeriod(e.target.value)}
                placeholder="e.g. 1 Year renewable lease"
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
            </div>
          </div>

          {/* Availability */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Plot Availability *
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["available", "reserved", "leased"] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setAvailability(status)}
                  className={`rounded-xl p-2 text-center text-xs font-bold border capitalize transition cursor-pointer ${
                    availability === status
                      ? "bg-emerald-50 border-[#24833A] text-[#174D25] shadow-2xs"
                      : "bg-gray-50 border-gray-200 text-gray-600"
                  }`}
                >
                  {status === "leased" ? "Leased Out" : status}
                </button>
              ))}
            </div>
          </div>

          {/* Road Access & Fencing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div>
              <label
                htmlFor="land-road-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Road Access
              </label>
              <input
                id="land-road-input"
                type="text"
                value={roadAccess}
                onChange={(e) => setRoadAccess(e.target.value)}
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 pt-4 cursor-pointer">
              <input
                type="checkbox"
                checked={fenced}
                onChange={(e) => setFenced(e.target.checked)}
                className="h-4 w-4 accent-[#24833A]"
              />
              <span>Boundary Fenced</span>
            </label>
          </div>

          {/* Owner Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="land-owner-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Landowner Name *
              </label>
              <input
                id="land-owner-input"
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
              {errors.ownerName && (
                <p className="mt-1 text-[11px] font-semibold text-rose-600">
                  {errors.ownerName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="land-phone-input"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Contact Mobile (10-digit)
              </label>
              <input
                id="land-phone-input"
                type="tel"
                value={ownerPhone}
                onChange={(e) => setOwnerPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
              />
              {errors.ownerPhone && (
                <p className="mt-1 text-[11px] font-semibold text-rose-600">
                  {errors.ownerPhone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="land-whatsapp-input"
              className="block text-xs font-bold text-gray-700 mb-1"
            >
              WhatsApp Number (optional)
            </label>
            <input
              id="land-whatsapp-input"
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

          {/* Optional Farmland Photo Upload */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Farmland Photo (optional)
            </label>
            <div className="flex items-center gap-3">
              {imageUrl ? (
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl}
                    alt="Farmland preview"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setImageUrl("")}
                    aria-label="Remove land photo"
                    className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
                  >
                    <Trash2 size={11} />
                  </button>
                </div>
              ) : null}
              <label className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[#24833A]/50 bg-[#F4FBF5] px-3.5 py-2 text-xs font-semibold text-[#174D25] hover:bg-[#E4F0DD] cursor-pointer">
                <ImagePlus size={15} />
                <span>{imageUrl ? "Change Photo" : "Upload Plot Photo"}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>
            {errors.image && (
              <p className="mt-1 text-[11px] font-semibold text-rose-600">
                {errors.image}
              </p>
            )}
          </div>

          <label className="flex items-start gap-2.5 rounded-xl border border-[#24833A]/20 bg-[#F4FBF5] p-3 text-xs text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={contactConsent}
              onChange={(e) => setContactConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#24833A]"
            />
            <span>
              I authorize RaituSevak360 to display my contact number for direct farmer phone calls and WhatsApp inquiries about this plot.
            </span>
          </label>

          {/* Form Actions */}
          <div className="mt-2 flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#1e6e30] active:scale-95 cursor-pointer disabled:bg-gray-300"
            >
              <CheckCircle2 size={15} />
              <span>
                {isSubmitting
                  ? "Saving..."
                  : existingListing
                  ? "Update Listing"
                  : "Publish Land Listing"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
