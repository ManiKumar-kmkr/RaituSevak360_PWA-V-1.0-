"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Tractor,
  Plus,
  Search,
  Edit3,
  Trash2,
  Eye,
  CheckCircle2,
  AlertCircle,
  X,
  ImagePlus,
  MapPin,
  Phone,
  UserCheck,
} from "lucide-react";

import { useSellerStore } from "@/store/seller-store";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import { SellerEquipment, EquipmentCategory } from "@/types/seller";
import {
  SUPPORTED_STATES,
  DISTRICTS_BY_STATE,
  MANDALS_BY_DISTRICT,
  formatListingLocation,
} from "@/lib/locations";
import { normalizeIndianPhone, formatIndianPhone } from "@/lib/contact";
import { resolveListingImage } from "@/lib/listing-images";
import SafeListingImage from "@/components/discovery/SafeListingImage";

const EQUIPMENT_CATEGORIES: { value: EquipmentCategory; label: string; presetImg: string }[] = [
  { value: "Tractors", label: "Tractors", presetImg: "/images/listings/tractor.svg" },
  { value: "Harvesters", label: "Harvesters", presetImg: "/images/listings/harvester.svg" },
  { value: "Rotavators", label: "Rotavators", presetImg: "/images/listings/rotavator.svg" },
  { value: "Cultivators", label: "Cultivators", presetImg: "/images/listings/rotavator.svg" },
  { value: "Sprayers", label: "Sprayers", presetImg: "/images/listings/drone-sprayer.svg" },
  { value: "Other", label: "Other Implements", presetImg: "/images/listings/sprayer-tools.svg" },
];

const CONDITION_OPTIONS = ["Excellent", "Good", "Working Condition"];

export default function SellerEquipmentPage() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const equipment = useSellerStore((state) => state.equipment || []);
  const onboardingData = useSellerStore((state) => state.onboardingData);
  const addEquipment = useSellerStore((state) => state.addEquipment);
  const updateEquipment = useSellerStore((state) => state.updateEquipment);
  const toggleEquipmentStatus = useSellerStore((state) => state.toggleEquipmentStatus);
  const deleteEquipment = useSellerStore((state) => state.deleteEquipment);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState<SellerEquipment | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SellerEquipment | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState<EquipmentCategory>("Tractors");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [hpCapacity, setHpCapacity] = useState("");
  const [condition, setCondition] = useState("Good");
  const [pricePerHour, setPricePerHour] = useState("");
  const [dailyRate, setDailyRate] = useState("");
  const [operatorIncluded, setOperatorIncluded] = useState(true);
  const [fuelIncluded, setFuelIncluded] = useState(false);
  const [transportIncluded, setTransportIncluded] = useState(false);
  const [fuelAndTransportNote, setFuelAndTransportNote] = useState("");
  const [description, setDescription] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [stateName, setStateName] = useState("Telangana");
  const [district, setDistrict] = useState("Warangal");
  const [mandal, setMandal] = useState("");
  const [village, setVillage] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [imageUrl, setImageUrl] = useState("/images/listings/tractor.svg");
  const [contactConsent, setContactConsent] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const resetForm = (existing?: SellerEquipment | null) => {
    if (existing) {
      setName(existing.name);
      setCategory(existing.category);
      setBrand(existing.brand || "");
      setModel(existing.model || existing.specifications?.model || "");
      setHpCapacity(existing.specifications?.hp || existing.specifications?.capacity || "");
      setCondition(existing.condition || "Good");
      setPricePerHour(String(existing.pricePerHour || ""));
      setDailyRate(String(existing.dailyRate || ""));
      setOperatorIncluded(existing.operatorIncluded !== false);
      setFuelIncluded(Boolean(existing.fuelIncluded));
      setTransportIncluded(Boolean(existing.transportIncluded));
      setFuelAndTransportNote(existing.fuelAndTransportNote || "");
      setDescription(existing.description || "");
      setOwnerName(existing.ownerName || onboardingData?.businessName || user?.name || "");
      setStateName(existing.state || onboardingData?.state || "Telangana");
      setDistrict(existing.district || onboardingData?.district || "Warangal");
      setMandal(existing.mandal || onboardingData?.mandal || "");
      setVillage(existing.village || onboardingData?.village || "");
      setContactPhone(existing.contactPhone || onboardingData?.mobile || user?.mobile || "");
      setWhatsappPhone(existing.whatsappPhone || onboardingData?.whatsappPhone || "");
      setIsAvailable(existing.isAvailable !== false && existing.status !== "inactive");
      setImageUrl(existing.imageUrl || "/images/listings/tractor.svg");
      setContactConsent(true);
    } else {
      setName("");
      setCategory("Tractors");
      setBrand("");
      setModel("");
      setHpCapacity("");
      setCondition("Good");
      setPricePerHour("");
      setDailyRate("");
      setOperatorIncluded(true);
      setFuelIncluded(false);
      setTransportIncluded(false);
      setFuelAndTransportNote("");
      setDescription("");
      setOwnerName(onboardingData?.businessName || user?.name || "");
      setStateName(onboardingData?.state || "Telangana");
      setDistrict(onboardingData?.district || "Warangal");
      setMandal(onboardingData?.mandal || "");
      setVillage(onboardingData?.village || "");
      setContactPhone(onboardingData?.mobile || user?.mobile || "");
      setWhatsappPhone(onboardingData?.whatsappPhone || "");
      setIsAvailable(true);
      setImageUrl("/images/listings/tractor.svg");
      setContactConsent(true);
    }
    setErrors({});
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("action") === "add") {
        setEditingEquipment(null);
        resetForm(null);
        setIsModalOpen(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Owner isolation
  const ownEquipment = equipment.filter((e) => {
    if (e.isSample) return false;
    if (user?.id && e.ownerUserId) return e.ownerUserId === user.id;
    return true;
  });

  const filteredEquipment = ownEquipment.filter((e) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q) ||
      (e.brand || "").toLowerCase().includes(q) ||
      formatListingLocation(e).toLowerCase().includes(q);
    const activeState = e.isAvailable !== false && e.status !== "inactive";
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && activeState) ||
      (statusFilter === "inactive" && !activeState);
    return matchesQuery && matchesStatus;
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        image: t("seller.productsPage.imageLimitError") || "Photo must be under 2 MB",
      }));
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

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) {
      nextErrors.name = t("seller.equipmentPage.errName") || "Equipment name is required";
    }
    const hr = Number(pricePerHour);
    const dr = Number(dailyRate);
    if ((!pricePerHour || isNaN(hr) || hr <= 0) && (!dailyRate || isNaN(dr) || dr <= 0)) {
      nextErrors.rate =
        t("seller.equipmentPage.errRate") || "Enter a valid hourly or daily rental rate";
    }
    if (!ownerName.trim()) {
      nextErrors.ownerName =
        t("seller.equipmentPage.errOwner") || "Owner or provider name is required";
    }
    if (!district.trim() || !mandal.trim()) {
      nextErrors.location =
        t("seller.productsPage.errLocation") || "District and mandal are required";
    }
    const cleanMobile = normalizeIndianPhone(contactPhone);
    if (contactConsent && !cleanMobile) {
      nextErrors.contactPhone =
        t("seller.productsPage.errPhone") || "Enter a valid 10-digit Indian mobile number";
    } else if (contactPhone.trim() && !cleanMobile) {
      nextErrors.contactPhone =
        t("seller.productsPage.errPhone") || "Enter a valid 10-digit Indian mobile number";
    }
    if (whatsappPhone.trim() && !normalizeIndianPhone(whatsappPhone)) {
      nextErrors.whatsappPhone =
        t("seller.productsPage.errWhatsapp") || "Enter a valid 10-digit WhatsApp number";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const hr = Number(pricePerHour) || Math.round((Number(dailyRate) || 800) / 8);
    const dr = Number(dailyRate) || hr * 8;
    const cleanPhone = normalizeIndianPhone(contactPhone) || undefined;
    const cleanWhatsapp = normalizeIndianPhone(whatsappPhone) || cleanPhone;
    const locString = formatListingLocation({
      village: village.trim() || undefined,
      mandal: mandal.trim(),
      district: district.trim(),
      state: stateName,
    });

    const payload = {
      name: name.trim(),
      category,
      brand: brand.trim() || undefined,
      model: model.trim() || undefined,
      condition,
      ownerName: ownerName.trim(),
      verified: false,
      state: stateName,
      district: district.trim(),
      mandal: mandal.trim(),
      village: village.trim() || undefined,
      location: locString,
      pricePerHour: hr,
      dailyRate: dr,
      securityDeposit: 0,
      operatorIncluded,
      fuelIncluded,
      transportIncluded,
      fuelAndTransportNote: fuelAndTransportNote.trim() || undefined,
      contactPhone: contactConsent ? cleanPhone : undefined,
      whatsappPhone: contactConsent ? cleanWhatsapp : undefined,
      description:
        description.trim() ||
        `${name.trim()} available for agricultural field operations in ${locString}.`,
      imageUrl:
        imageUrl ||
        EQUIPMENT_CATEGORIES.find((c) => c.value === category)?.presetImg ||
        "/images/listings/tractor.svg",
      specifications: {
        hp: hpCapacity.trim() || undefined,
        model: model.trim() || undefined,
        fuel: fuelIncluded ? "Fuel included" : "Farmer/Renter arranges fuel",
      },
      isAvailable,
      status: (isAvailable ? "active" : "inactive") as "active" | "inactive",
      rating: 0,
      reviewCount: 0,
      reviews: [],
      availabilityCalendar: [],
      ownerUserId: editingEquipment?.ownerUserId || user?.id,
      isSample: false,
    };

    if (editingEquipment) {
      updateEquipment(editingEquipment.id, payload);
      showToast(t("seller.equipmentPage.updatedToast") || "Equipment listing updated");
    } else {
      addEquipment(payload);
      showToast(t("seller.equipmentPage.addedToast") || "Equipment published for farmers");
    }

    setIsModalOpen(false);
    setEditingEquipment(null);
  };

  const availableDistricts = DISTRICTS_BY_STATE[stateName] || [];
  const availableMandals = MANDALS_BY_DISTRICT[district] || [];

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
            <Tractor size={24} />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-gray-900">
              {t("seller.equipmentPage.title") || "Equipment Rental"}
            </h1>
            <p className="text-xs text-gray-500">
              {t("seller.equipmentPage.subtitle") ||
                "List tractors, harvesters, and implements so farmers can call you directly for hire."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingEquipment(null);
            resetForm(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#1e6e30] active:scale-95 transition cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>{t("seller.equipmentPage.addBtn") || "Add Equipment Rental"}</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              t("seller.equipmentPage.searchPlaceholder") ||
              "Search tractor, harvester, brand, or mandal..."
            }
            className="h-11 w-full rounded-2xl border border-gray-200 bg-white pl-10 pr-4 text-xs sm:text-sm text-gray-800 focus:border-[#24833A] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 rounded-2xl border border-gray-200 bg-white p-1">
          {(["all", "active", "inactive"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold capitalize transition cursor-pointer ${
                statusFilter === status
                  ? "bg-[#24833A] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {status === "all"
                ? t("common.all") || "All"
                : status === "active"
                ? t("discovery.available") || "Available"
                : t("discovery.unavailable") || "Unavailable"}
            </button>
          ))}
        </div>
      </div>

      {/* Equipment List */}
      {filteredEquipment.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 sm:p-12 text-center shadow-2xs flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7EE] text-[#24833A]">
            <Tractor size={28} />
          </div>
          <h2 className="text-base font-bold text-gray-900">
            {ownEquipment.length === 0
              ? t("seller.equipmentPage.emptyTitle") || "No Equipment Listed Yet"
              : t("seller.equipmentPage.noMatchTitle") || "No Matching Equipment"}
          </h2>
          <p className="max-w-md text-xs text-gray-500 leading-relaxed">
            {t("seller.equipmentPage.emptyDesc") ||
              "Add tractors, harvesters, rotavators, or sprayers with hourly or daily rates and your contact number."}
          </p>
          <button
            type="button"
            onClick={() => {
              setEditingEquipment(null);
              resetForm(null);
              setIsModalOpen(true);
            }}
            className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] transition cursor-pointer"
          >
            <Plus size={15} />
            <span>{t("seller.equipmentPage.addBtn") || "Add Equipment Rental"}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEquipment.map((item) => {
            const active = item.isAvailable !== false && item.status !== "inactive";
            const imgResolved = resolveListingImage(
              item.imageUrl,
              "equipment",
              item.category,
              item.name
            );
            const imgSrc = imgResolved.src || "/images/listings/tractor.svg";
            const phoneDisplay = formatIndianPhone(item.contactPhone);

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs gap-3.5"
              >
                <div className="flex gap-3.5">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-[#F4FBF5]">
                    <SafeListingImage
                      src={imgSrc}
                      alt={item.name}
                      fallbackIcon={<Tractor size={24} />}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-[#174D25]">
                        {item.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          active
                            ? "bg-[#EAF7EE] text-[#174D25]"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            active ? "bg-[#24833A]" : "bg-gray-400"
                          }`}
                        />
                        {active
                          ? t("discovery.available") || "Available"
                          : t("discovery.unavailable") || "Unavailable"}
                      </span>
                    </div>

                    <h2 className="text-sm font-bold text-gray-900 line-clamp-2">
                      {item.name}
                    </h2>

                    {(item.brand || item.model) && (
                      <p className="text-[11px] font-medium text-gray-500">
                        {[item.brand, item.model].filter(Boolean).join(" • ")}
                      </p>
                    )}

                    <div className="flex flex-wrap items-baseline gap-2 mt-0.5">
                      <span className="text-base font-extrabold text-[#174D25]">
                        ₹{item.pricePerHour.toLocaleString("en-IN")} / hr
                      </span>
                      {item.dailyRate && (
                        <span className="text-[11px] font-semibold text-gray-500">
                          • ₹{item.dailyRate.toLocaleString("en-IN")} / day
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1 border-t border-gray-100 pt-2.5 text-xs text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <UserCheck size={13} className="text-[#24833A] shrink-0" />
                    <span className="truncate font-medium">
                      {item.operatorIncluded !== false
                        ? t("seller.equipmentPage.operatorIncluded") || "Operator / Driver included"
                        : t("seller.equipmentPage.operatorSelf") || "Without operator"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-gray-400 shrink-0" />
                    <span className="truncate">{formatListingLocation(item)}</span>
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
                    href={`/dashboard/machinery/${item.id}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#24833A]/30 bg-[#F4FBF5] px-2.5 py-2 text-xs font-bold text-[#174D25] hover:bg-[#E4F0DD] transition"
                  >
                    <Eye size={13} />
                    <span>{t("discovery.viewDetails") || "View Details"}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingEquipment(item);
                      resetForm(item);
                      setIsModalOpen(true);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                  >
                    <Edit3 size={13} />
                    <span>{t("common.edit") || "Edit"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      toggleEquipmentStatus(item.id);
                      showToast(active ? "Marked unavailable" : "Marked available");
                    }}
                    className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-[11px] font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                  >
                    {active
                      ? t("seller.markUnavailable") || "Mark Unavailable"
                      : t("seller.markAvailable") || "Mark Available"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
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

      {/* Add / Edit Equipment Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs overflow-y-auto"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="seller-equipment-modal-title"
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xl my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF7EE] text-[#24833A]">
                  <Tractor size={20} />
                </div>
                <div>
                  <h2 id="seller-equipment-modal-title" className="text-base font-bold text-gray-900">
                    {editingEquipment
                      ? t("seller.equipmentPage.editTitle") || "Edit Equipment Rental"
                      : t("seller.equipmentPage.addTitle") || "Add Equipment Rental"}
                  </h2>
                  <p className="text-xs text-gray-500">
                    {t("seller.equipmentPage.modalSubtitle") ||
                      "Published equipment appears in Farmer Machinery directory for direct phone calls"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-400 hover:bg-gray-100 cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              noValidate
              className="mt-4 flex flex-col gap-3.5 max-h-[68vh] overflow-y-auto pr-1"
            >
              <div>
                <label htmlFor="eq-name" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.equipmentPage.nameLabel") || "Equipment Name"} *
                </label>
                <input
                  id="eq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mahindra 575 DI XP Plus Tractor (47 HP)"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-rose-600">
                    <AlertCircle size={12} />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="eq-cat" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.categoryLabel") || "Category"} *
                  </label>
                  <select
                    id="eq-cat"
                    value={category}
                    onChange={(e) => {
                      const nextCat = e.target.value as EquipmentCategory;
                      setCategory(nextCat);
                      if (imageUrl.startsWith("/images/listings/")) {
                        const preset = EQUIPMENT_CATEGORIES.find((c) => c.value === nextCat);
                        if (preset) setImageUrl(preset.presetImg);
                      }
                    }}
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  >
                    {EQUIPMENT_CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="eq-cond" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.equipmentPage.conditionLabel") || "Condition"}
                  </label>
                  <select
                    id="eq-cond"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  >
                    {CONDITION_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="eq-brand" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.brandLabel") || "Brand"}
                  </label>
                  <input
                    id="eq-brand"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Mahindra"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="eq-model" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.equipmentPage.modelLabel") || "Model / Year"}
                  </label>
                  <input
                    id="eq-model"
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder="e.g. 575 DI (2024)"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="eq-hp" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.equipmentPage.hpLabel") || "HP / Capacity"}
                  </label>
                  <input
                    id="eq-hp"
                    type="text"
                    value={hpCapacity}
                    onChange={(e) => setHpCapacity(e.target.value)}
                    placeholder="e.g. 47 HP"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                </div>
              </div>

              {/* Photo Upload + Category Presets */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {t("seller.equipmentPage.photoLabel") || "Equipment Photograph"}
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-[#F4FBF5]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imageUrl} alt="Equipment preview" className="h-full w-full object-cover" />
                  </div>
                  <label className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#24833A]/50 bg-[#F4FBF5] px-3 py-2 text-xs font-bold text-[#174D25] hover:bg-[#E4F0DD] cursor-pointer">
                    <ImagePlus size={14} />
                    <span>{t("seller.uploadPhoto") || "Upload Photo"}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                {errors.image && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors.image}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="eq-hr" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.equipmentPage.hourlyRateLabel") || "Hourly Price (₹ / hr)"}
                  </label>
                  <input
                    id="eq-hr"
                    type="number"
                    min={0}
                    value={pricePerHour}
                    onChange={(e) => setPricePerHour(e.target.value)}
                    placeholder="e.g. 650"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="eq-day" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.equipmentPage.dailyRateLabel") || "Daily Price (₹ / day)"}
                  </label>
                  <input
                    id="eq-day"
                    type="number"
                    min={0}
                    value={dailyRate}
                    onChange={(e) => setDailyRate(e.target.value)}
                    placeholder="e.g. 4800"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                </div>
              </div>
              {errors.rate && (
                <p className="text-[11px] font-semibold text-rose-600">{errors.rate}</p>
              )}

              {/* Operator, Fuel, Transport */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl border border-gray-200 bg-gray-50 p-3 text-xs font-semibold text-gray-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={operatorIncluded}
                    onChange={(e) => setOperatorIncluded(e.target.checked)}
                    className="h-4 w-4 accent-[#24833A]"
                  />
                  <span>Operator Included</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={fuelIncluded}
                    onChange={(e) => setFuelIncluded(e.target.checked)}
                    className="h-4 w-4 accent-[#24833A]"
                  />
                  <span>Fuel Included</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={transportIncluded}
                    onChange={(e) => setTransportIncluded(e.target.checked)}
                    className="h-4 w-4 accent-[#24833A]"
                  />
                  <span>Transport Included</span>
                </label>
              </div>

              <div>
                <label htmlFor="eq-fuel-note" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.equipmentPage.fuelNoteLabel") || "Fuel & Transport Arrangement"}
                </label>
                <input
                  id="eq-fuel-note"
                  type="text"
                  value={fuelAndTransportNote}
                  onChange={(e) => setFuelAndTransportNote(e.target.value)}
                  placeholder="e.g. Diesel arranged by farmer, tractor reaches within 15 km"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="eq-owner" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.equipmentPage.ownerLabel") || "Owner / Provider Name"} *
                </label>
                <input
                  id="eq-owner"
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

              {/* Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="eq-state" className="block text-xs font-bold text-gray-700 mb-1">
                    State *
                  </label>
                  <select
                    id="eq-state"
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
                  <label htmlFor="eq-district" className="block text-xs font-bold text-gray-700 mb-1">
                    District *
                  </label>
                  <input
                    id="eq-district"
                    list="eq-district-options"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                  <datalist id="eq-district-options">
                    {availableDistricts.map((d) => (
                      <option key={d} value={d} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label htmlFor="eq-mandal" className="block text-xs font-bold text-gray-700 mb-1">
                    Mandal *
                  </label>
                  <input
                    id="eq-mandal"
                    list="eq-mandal-options"
                    value={mandal}
                    onChange={(e) => setMandal(e.target.value)}
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                  <datalist id="eq-mandal-options">
                    {availableMandals.map((m) => (
                      <option key={m} value={m} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label htmlFor="eq-village" className="block text-xs font-bold text-gray-700 mb-1">
                    Village / Town
                  </label>
                  <input
                    id="eq-village"
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                </div>
              </div>
              {errors.location && (
                <p className="text-[11px] font-semibold text-rose-600">{errors.location}</p>
              )}

              {/* Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="eq-mobile" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.mobileLabel") || "Contact Mobile Number"} *
                  </label>
                  <input
                    id="eq-mobile"
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="10-digit Indian mobile"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                  {errors.contactPhone && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">
                      {errors.contactPhone}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="eq-wa" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.whatsappLabel") || "WhatsApp Number (optional)"}
                  </label>
                  <input
                    id="eq-wa"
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
                <label htmlFor="eq-desc" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.equipmentPage.descLabel") || "Suitable Farm Work & Notes"}
                </label>
                <textarea
                  id="eq-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share suitable crops, implements available, or operating radius..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-2.5 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none resize-none"
                />
              </div>

              {/* Availability */}
              <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5">
                <span className="text-xs font-bold text-gray-800">
                  {t("seller.productsPage.availabilityLabel") || "Availability Status"}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAvailable(true)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                      isAvailable ? "bg-[#24833A] text-white" : "bg-white text-gray-600 border border-gray-200"
                    }`}
                  >
                    {t("discovery.available") || "Available"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAvailable(false)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                      !isAvailable ? "bg-gray-700 text-white" : "bg-white text-gray-600 border border-gray-200"
                    }`}
                  >
                    {t("discovery.unavailable") || "Unavailable"}
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-2.5 rounded-xl border border-[#24833A]/20 bg-[#F4FBF5] p-3 text-xs text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={contactConsent}
                  onChange={(e) => setContactConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#24833A]"
                />
                <span>
                  {t("seller.contactConsentLabel") ||
                    "Show my contact number to farmers on RaituSevak360 for direct calls and WhatsApp inquiries."}
                </span>
              </label>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  {t("common.cancel") || "Cancel"}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] transition cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>
                    {editingEquipment
                      ? t("seller.equipmentPage.saveBtn") || "Update Equipment"
                      : t("seller.equipmentPage.publishBtn") || "Publish Equipment"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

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
                <span className="font-bold text-gray-900">{deleteTarget.name}</span>?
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
                  deleteEquipment(deleteTarget.id);
                  setDeleteTarget(null);
                  showToast(t("seller.equipmentPage.removedToast") || "Equipment removed");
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
