"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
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
  Store,
  Phone,
} from "lucide-react";

import { useSellerStore } from "@/store/seller-store";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import { SellerProduct } from "@/types/seller";
import {
  SUPPORTED_STATES,
  DISTRICTS_BY_STATE,
  MANDALS_BY_DISTRICT,
  formatListingLocation,
} from "@/lib/locations";
import { normalizeIndianPhone, formatIndianPhone } from "@/lib/contact";
import { resolveListingImage } from "@/lib/listing-images";
import SafeListingImage from "@/components/discovery/SafeListingImage";

type ListingProductCategory = SellerProduct["category"];

const PRODUCT_CATEGORIES: { value: ListingProductCategory; label: string }[] = [
  { value: "Seeds", label: "Seeds" },
  { value: "Fertilizers", label: "Fertilizers" },
  { value: "Pesticides", label: "Pesticides" },
  { value: "Farm Tools", label: "Farm Tools" },
  { value: "Other", label: "Other Permitted" },
];

const UNIT_OPTIONS = [
  "bag (25kg)",
  "bag (50kg)",
  "kg",
  "litre",
  "piece",
  "pack",
  "roll",
  "quintal",
];

const PRESET_PRODUCT_IMAGES: { label: string; category: ListingProductCategory; url: string }[] = [
  { label: "Seeds", category: "Seeds", url: "/images/listings/seeds.svg" },
  { label: "Fertilizers", category: "Fertilizers", url: "/images/listings/fertilizer.svg" },
  { label: "Crop Care / Bio", category: "Pesticides", url: "/images/listings/crop-care.svg" },
  { label: "Sprayers & Tools", category: "Farm Tools", url: "/images/listings/sprayer-tools.svg" },
];

export default function SellerProductsPage() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const products = useSellerStore((state) => state.products || []);
  const onboardingData = useSellerStore((state) => state.onboardingData);
  const addProduct = useSellerStore((state) => state.addProduct);
  const updateProduct = useSellerStore((state) => state.updateProduct);
  const toggleProductStatus = useSellerStore((state) => state.toggleProductStatus);
  const deleteProduct = useSellerStore((state) => state.deleteProduct);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<SellerProduct | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SellerProduct | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState<ListingProductCategory>("Seeds");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState("25");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("bag (25kg)");
  const [description, setDescription] = useState("");
  const [sellerName, setSellerName] = useState("");
  const [stateName, setStateName] = useState("Telangana");
  const [district, setDistrict] = useState("Warangal");
  const [mandal, setMandal] = useState("");
  const [village, setVillage] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [imageUrl, setImageUrl] = useState("/images/listings/seeds.svg");
  const [contactConsent, setContactConsent] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const resetForm = (existing?: SellerProduct | null) => {
    if (existing) {
      setName(existing.name);
      setCategory(existing.category);
      setBrand(existing.brand || "");
      setStock(String(existing.stock ?? 0));
      setPrice(String(existing.price ?? ""));
      setUnit(existing.unit || "bag (25kg)");
      setDescription(existing.description || "");
      setSellerName(existing.sellerName || onboardingData?.businessName || user?.name || "");
      setStateName(existing.state || onboardingData?.state || "Telangana");
      setDistrict(existing.district || onboardingData?.district || "Warangal");
      setMandal(existing.mandal || onboardingData?.mandal || "");
      setVillage(existing.village || onboardingData?.village || "");
      setContactPhone(existing.contactPhone || onboardingData?.mobile || user?.mobile || "");
      setWhatsappPhone(existing.whatsappPhone || onboardingData?.whatsappPhone || "");
      setIsAvailable(existing.status === "active");
      setImageUrl(existing.imageUrl || "/images/listings/seeds.svg");
      setContactConsent(existing.contactConsent !== false);
    } else {
      setName("");
      setCategory("Seeds");
      setBrand("");
      setStock("25");
      setPrice("");
      setUnit("bag (25kg)");
      setDescription("");
      setSellerName(onboardingData?.businessName || user?.name || "");
      setStateName(onboardingData?.state || "Telangana");
      setDistrict(onboardingData?.district || "Warangal");
      setMandal(onboardingData?.mandal || "");
      setVillage(onboardingData?.village || "");
      setContactPhone(onboardingData?.mobile || user?.mobile || "");
      setWhatsappPhone(onboardingData?.whatsappPhone || "");
      setIsAvailable(true);
      setImageUrl("/images/listings/seeds.svg");
      setContactConsent(true);
    }
    setErrors({});
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("action") === "add") {
        setEditingProduct(null);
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

  // Owner isolation: show authenticated user's own listings (never mock/sample seeds)
  const ownProducts = products.filter((p) => {
    if (p.isSample) return false;
    if (user?.id && p.ownerUserId) return p.ownerUserId === user.id;
    return true;
  });

  const filteredProducts = ownProducts.filter((p) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.brand || "").toLowerCase().includes(q) ||
      formatListingLocation(p).toLowerCase().includes(q);
    const matchesStatus =
      statusFilter === "all" || p.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const openAddModal = () => {
    setEditingProduct(null);
    resetForm(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product: SellerProduct) => {
    setEditingProduct(product);
    resetForm(product);
    setIsModalOpen(true);
  };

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
      nextErrors.name = t("seller.productsPage.errName") || "Product name is required";
    }
    const numPrice = Number(price);
    if (!price || isNaN(numPrice) || numPrice <= 0) {
      nextErrors.price = t("seller.productsPage.errPrice") || "Enter a valid expected price";
    }
    const numStock = Number(stock);
    if (stock === "" || isNaN(numStock) || numStock < 0) {
      nextErrors.stock = t("seller.productsPage.errStock") || "Enter valid available quantity";
    }
    if (!sellerName.trim()) {
      nextErrors.sellerName = t("seller.productsPage.errShop") || "Seller or shop name is required";
    }
    if (!district.trim() || !mandal.trim()) {
      nextErrors.location = t("seller.productsPage.errLocation") || "District and mandal are required";
    }
    const normalizedMobile = normalizeIndianPhone(contactPhone);
    if (contactConsent && !normalizedMobile) {
      nextErrors.contactPhone =
        t("seller.productsPage.errPhone") || "Enter a valid 10-digit Indian mobile number";
    } else if (contactPhone.trim() && !normalizedMobile) {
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

    const cleanPhone = normalizeIndianPhone(contactPhone) || undefined;
    const cleanWhatsapp = normalizeIndianPhone(whatsappPhone) || cleanPhone;
    const locationString = formatListingLocation({
      village: village.trim() || undefined,
      mandal: mandal.trim(),
      district: district.trim(),
      state: stateName,
    });

    const payload = {
      name: name.trim(),
      category,
      subCategory: category,
      moq: 1,
      tags: [],
      brand: brand.trim() || undefined,
      stock: Number(stock),
      price: Number(price),
      unit,
      description: description.trim() || `${name.trim()} available at ${sellerName.trim()}.`,
      sellerName: sellerName.trim(),
      state: stateName,
      district: district.trim(),
      mandal: mandal.trim(),
      village: village.trim() || undefined,
      location: locationString,
      contactPhone: contactConsent ? cleanPhone : undefined,
      whatsappPhone: contactConsent ? cleanWhatsapp : undefined,
      contactConsent,
      status: (isAvailable ? "active" : "inactive") as "active" | "inactive",
      imageUrl: imageUrl || PRESET_PRODUCT_IMAGES.find((p) => p.category === category)?.url || "/images/listings/seeds.svg",
      isAvailableForDelivery: false,
      ownerUserId: editingProduct?.ownerUserId || user?.id,
      isSample: false,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, payload);
      showToast(t("seller.productsPage.updatedToast") || "Product listing updated");
    } else {
      addProduct(payload);
      showToast(t("seller.productsPage.addedToast") || "Product published to Farmer Marketplace");
    }

    setIsModalOpen(false);
    setEditingProduct(null);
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
            <Package size={24} />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-gray-900">
              {t("seller.productsPage.title") || "My Products"}
            </h1>
            <p className="text-xs text-gray-500">
              {t("seller.productsPage.subtitle") ||
                "List seeds, fertilizers, and farm tools so farmers can discover them and call directly."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#1e6e30] active:scale-95 transition cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>{t("seller.productsPage.addBtn") || "Add Product"}</span>
        </button>
      </div>

      {/* Search & Availability Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              t("seller.productsPage.searchPlaceholder") ||
              "Search by product name, brand, or location..."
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

      {/* Product Cards Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 sm:p-12 text-center shadow-2xs flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7EE] text-[#24833A]">
            <Package size={28} />
          </div>
          <h2 className="text-base font-bold text-gray-900">
            {ownProducts.length === 0
              ? t("seller.productsPage.emptyTitle") || "No Products Added Yet"
              : t("seller.productsPage.noMatchTitle") || "No Matching Products"}
          </h2>
          <p className="max-w-md text-xs text-gray-500 leading-relaxed">
            {ownProducts.length === 0
              ? t("seller.productsPage.emptyDesc") ||
                "Add agricultural products with your shop location and mobile number so nearby farmers can view and contact you directly."
              : t("seller.productsPage.noMatchDesc") ||
                "Try clearing your search or status filter."}
          </p>
          <button
            type="button"
            onClick={openAddModal}
            className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] transition cursor-pointer"
          >
            <Plus size={15} />
            <span>{t("seller.productsPage.addBtn") || "Add Product"}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProducts.map((product) => {
            const isProdAvailable = product.status === "active";
            const imgResolved = resolveListingImage(
              product.imageUrl,
              "product",
              product.category,
              product.name
            );
            const imgSrc = imgResolved.src || "/images/listings/seeds.svg";
            const displayPhone = formatIndianPhone(product.contactPhone);

            return (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs gap-3.5"
              >
                <div className="flex gap-3.5">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-[#F4FBF5]">
                    <SafeListingImage
                      src={imgSrc}
                      alt={product.name}
                      fallbackIcon={<Package size={24} />}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-[#174D25]">
                        {product.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          isProdAvailable
                            ? "bg-[#EAF7EE] text-[#174D25]"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isProdAvailable ? "bg-[#24833A]" : "bg-gray-400"
                          }`}
                        />
                        {isProdAvailable
                          ? t("discovery.available") || "Available"
                          : t("discovery.unavailable") || "Unavailable"}
                      </span>
                    </div>

                    <h2 className="text-sm font-bold text-gray-900 line-clamp-2">
                      {product.name}
                    </h2>

                    {product.brand && (
                      <p className="text-[11px] font-medium text-gray-500">
                        {t("seller.productsPage.brandLabel") || "Brand"}: {product.brand}
                      </p>
                    )}

                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="text-base font-extrabold text-[#174D25]">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[11px] font-medium text-gray-500">
                        / {product.unit}
                      </span>
                      <span className="text-[11px] text-gray-400">•</span>
                      <span className="text-[11px] font-semibold text-gray-600">
                        {t("seller.productsPage.qtyLabel") || "Qty"}: {product.stock}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1 border-t border-gray-100 pt-2.5 text-xs text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Store size={13} className="text-[#24833A] shrink-0" />
                    <span className="truncate font-medium">
                      {product.sellerName || onboardingData?.businessName || user?.name || "Agricultural Shop"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-gray-400 shrink-0" />
                    <span className="truncate">{formatListingLocation(product)}</span>
                  </div>
                  {displayPhone && (
                    <div className="flex items-center gap-1.5">
                      <Phone size={13} className="text-gray-400 shrink-0" />
                      <span>{displayPhone}</span>
                    </div>
                  )}
                </div>

                {/* Action Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  <Link
                    href={`/dashboard/marketplace/${product.id}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#24833A]/30 bg-[#F4FBF5] px-2.5 py-2 text-xs font-bold text-[#174D25] hover:bg-[#E4F0DD] transition"
                  >
                    <Eye size={13} />
                    <span>{t("discovery.viewDetails") || "View Details"}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => openEditModal(product)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                  >
                    <Edit3 size={13} />
                    <span>{t("common.edit") || "Edit"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      toggleProductStatus(product.id);
                      showToast(
                        isProdAvailable
                          ? t("seller.productsPage.markedUnavailable") || "Marked unavailable"
                          : t("seller.productsPage.markedAvailable") || "Marked available"
                      );
                    }}
                    className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-[11px] font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                  >
                    {isProdAvailable
                      ? t("seller.markUnavailable") || "Mark Unavailable"
                      : t("seller.markAvailable") || "Mark Available"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(product)}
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

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs overflow-y-auto"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="seller-product-modal-title"
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-5 sm:p-6 shadow-2xl my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF7EE] text-[#24833A]">
                  <Package size={20} />
                </div>
                <div>
                  <h2 id="seller-product-modal-title" className="text-base font-bold text-gray-900">
                    {editingProduct
                      ? t("seller.productsPage.editTitle") || "Edit Product Listing"
                      : t("seller.productsPage.addTitle") || "Add Agricultural Product"}
                  </h2>
                  <p className="text-xs text-gray-500">
                    {t("seller.productsPage.modalSubtitle") ||
                      "Published products appear in Farmer Marketplace for direct calls"}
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
                <label htmlFor="prod-name" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.productsPage.nameLabel") || "Product Name"} *
                </label>
                <input
                  id="prod-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. BPT 5204 Paddy Seeds"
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
                  <label htmlFor="prod-cat" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.categoryLabel") || "Category"} *
                  </label>
                  <select
                    id="prod-cat"
                    value={category}
                    onChange={(e) => {
                      const nextCat = e.target.value as ListingProductCategory;
                      setCategory(nextCat);
                      if (imageUrl.startsWith("/images/listings/")) {
                        const preset = PRESET_PRODUCT_IMAGES.find((p) => p.category === nextCat);
                        if (preset) setImageUrl(preset.url);
                      }
                    }}
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="prod-brand" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.brandLabel") || "Brand (if applicable)"}
                  </label>
                  <input
                    id="prod-brand"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. KisanKraft, Coromandel"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                </div>
              </div>

              {/* Photo Upload + Category Presets */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  {t("seller.productsPage.photoLabel") || "Product Photograph"}
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-[#F4FBF5]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imageUrl} alt="Preview" className="h-full w-full object-cover" />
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
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_PRODUCT_IMAGES.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() => setImageUrl(preset.url)}
                        className={`rounded-lg px-2 py-1 text-[10px] font-bold border transition cursor-pointer ${
                          imageUrl === preset.url
                            ? "border-[#24833A] bg-emerald-50 text-[#174D25]"
                            : "border-gray-200 bg-gray-50 text-gray-600"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
                {errors.image && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors.image}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="prod-qty" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.qtyAvailable") || "Quantity Available"} *
                  </label>
                  <input
                    id="prod-qty"
                    type="number"
                    min={0}
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                  {errors.stock && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors.stock}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="prod-price" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.expectedPrice") || "Expected Price (₹)"} *
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    min={1}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 1250"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                  {errors.price && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors.price}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="prod-unit" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.unitLabel") || "Unit"} *
                  </label>
                  <select
                    id="prod-unit"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  >
                    {UNIT_OPTIONS.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="prod-desc" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.productsPage.descLabel") || "Product Description"}
                </label>
                <textarea
                  id="prod-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share crop suitability, pack size, or usage details..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 p-2.5 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none resize-none"
                />
              </div>

              <div>
                <label htmlFor="prod-shop" className="block text-xs font-bold text-gray-700 mb-1">
                  {t("seller.productsPage.shopLabel") || "Seller or Shop Name"} *
                </label>
                <input
                  id="prod-shop"
                  type="text"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  placeholder="e.g. Sri Balaji Agro Agencies"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                />
                {errors.sellerName && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">
                    {errors.sellerName}
                  </p>
                )}
              </div>

              {/* Location: State, District, Mandal, Village */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="prod-state" className="block text-xs font-bold text-gray-700 mb-1">
                    State *
                  </label>
                  <select
                    id="prod-state"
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
                  <label htmlFor="prod-district" className="block text-xs font-bold text-gray-700 mb-1">
                    District *
                  </label>
                  <input
                    id="prod-district"
                    list="prod-district-options"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Select or enter district"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                  <datalist id="prod-district-options">
                    {availableDistricts.map((d) => (
                      <option key={d} value={d} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label htmlFor="prod-mandal" className="block text-xs font-bold text-gray-700 mb-1">
                    Mandal *
                  </label>
                  <input
                    id="prod-mandal"
                    list="prod-mandal-options"
                    value={mandal}
                    onChange={(e) => setMandal(e.target.value)}
                    placeholder="Enter mandal"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                  <datalist id="prod-mandal-options">
                    {availableMandals.map((m) => (
                      <option key={m} value={m} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label htmlFor="prod-village" className="block text-xs font-bold text-gray-700 mb-1">
                    Village / Town
                  </label>
                  <input
                    id="prod-village"
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    placeholder="Optional village or area"
                    className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-800 focus:bg-white focus:border-[#24833A] focus:outline-none"
                  />
                </div>
              </div>
              {errors.location && (
                <p className="text-[11px] font-semibold text-rose-600">{errors.location}</p>
              )}

              {/* Contact Numbers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="prod-mobile" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.mobileLabel") || "Contact Mobile Number"} *
                  </label>
                  <input
                    id="prod-mobile"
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
                  <label htmlFor="prod-wa" className="block text-xs font-bold text-gray-700 mb-1">
                    {t("seller.productsPage.whatsappLabel") || "WhatsApp Number (optional)"}
                  </label>
                  <input
                    id="prod-wa"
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

              {/* Availability Toggle */}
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
                    {editingProduct
                      ? t("seller.productsPage.saveBtn") || "Update Product"
                      : t("seller.productsPage.publishBtn") || "Publish Product"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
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
                <span className="font-bold text-gray-900">{deleteTarget.name}</span>? It will no longer appear to farmers.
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
                  deleteProduct(deleteTarget.id);
                  setDeleteTarget(null);
                  showToast(t("seller.productsPage.removedToast") || "Product removed");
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
