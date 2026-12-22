"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Store, Search, X, Tractor, RefreshCw, Info, ShieldAlert } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuthStore } from "@/store/auth-store";
import { UserRole } from "@/types";
import { MarketplaceProduct, ProductCategory } from "@/types/marketplace";
import marketplaceService from "@/services/marketplace";
import ProductCard from "@/components/marketplace/ProductCard";
import LocationFilterBar from "@/components/discovery/LocationFilterBar";
import { LocationFilterCriteria, GeoCoordinates } from "@/lib/locations";
import { useSellerStore } from "@/store/seller-store";
import { useDirectoryPersistence } from "@/hooks/useDirectoryPersistence";

export default function MarketplacePage() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const selectedRole = useAuthStore((state) => state.selectedRole);
  const activeRole = (
    user?.role ||
    selectedRole ||
    "farmer"
  ).toLowerCase() as UserRole;

  const [activeCategory, setActiveCategory] = useState<ProductCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState<LocationFilterCriteria>({
    state: "all",
    district: "all",
    mandal: "all",
    village: "",
  });
  const [userCoords, setUserCoords] = useState<GeoCoordinates | null>(null);
  const [gpsStatus, setGpsStatus] = useState<
    "idle" | "loading" | "granted" | "denied" | "unsupported"
  >("idle");
  const [products, setProducts] = useState<MarketplaceProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const sellerProducts = useSellerStore((state) => state.products);

  useDirectoryPersistence(
    "/dashboard/marketplace",
    { activeCategory, searchQuery, locationFilter },
    (saved) => {
      if (saved.activeCategory) setActiveCategory(saved.activeCategory);
      if (typeof saved.searchQuery === "string") setSearchQuery(saved.searchQuery);
      if (saved.locationFilter) setLocationFilter(saved.locationFilter);
    },
    !isLoading
  );

  useEffect(() => {
    let isMounted = true;
    async function loadProducts() {
      setIsLoading(true);
      try {
        const data = await marketplaceService.getProducts(
          activeCategory,
          searchQuery,
          locationFilter,
          userCoords
        );
        if (isMounted) setProducts(data);
      } catch (err) {
        console.error("Failed to load marketplace listings", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadProducts();
    return () => {
      isMounted = false;
    };
  }, [activeCategory, searchQuery, locationFilter, userCoords, sellerProducts]);

  const handleRequestGps = () => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setGpsStatus("unsupported");
      return;
    }
    setGpsStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGpsStatus("granted");
      },
      () => {
        setGpsStatus("denied");
      },
      { timeout: 6000, maximumAge: 300000 }
    );
  };

  const categories: { id: ProductCategory; label: string }[] = [
    { id: "all", label: t("marketplace.categories.all") || "All Products" },
    { id: "seeds", label: t("marketplace.categories.seeds") || "Seeds" },
    {
      id: "fertilizer",
      label: t("marketplace.categories.fertilizer") || "Fertilizers",
    },
    {
      id: "tools",
      label: t("marketplace.categories.tools") || "Tools & Sprayers",
    },
    {
      id: "pesticides",
      label: t("marketplace.categories.pesticides") || "Crop Protection",
    },
    {
      id: "machinery",
      label: t("marketplace.categories.machinery") || "Machinery",
    },
  ];

  const handleClearFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setLocationFilter({ state: "all", district: "all", mandal: "all", village: "" });
  };

  const showsRegulatedNotice =
    activeCategory === "pesticides" ||
    products.some((p) => p.isRegulated || p.category === "pesticides");

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 pb-24">
      {/* Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl bg-white p-5 border border-gray-200 shadow-2xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F0DD] text-[#24833A] shadow-xs">
            <Store size={26} strokeWidth={2.4} />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              {t("marketplace.title") || "Agricultural Marketplace"}
            </h1>
            <p className="text-xs text-gray-500 font-medium">
              {t("marketplace.subtitle") ||
                "Discover seeds, fertilizers, tools & farm inputs and contact sellers directly"}
            </p>
          </div>
        </div>

        {activeRole === "seller" && (
          <Link
            href="/dashboard/seller/products"
            className="inline-flex items-center justify-center rounded-xl bg-[#24833A] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#1e6e30] active:scale-95 shrink-0"
          >
            {t("seller.myProducts") || "Manage My Listings"}
          </Link>
        )}
      </div>

      {/* Equipment Discovery Cross-Link */}
      <div className="flex items-center justify-between rounded-2xl border border-emerald-200/90 bg-gradient-to-r from-[#E4F0DD]/50 via-[#F7F9F6] to-white p-3.5 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#24833A] text-white">
            <Tractor size={18} />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-900">
              {t("marketplace.equipmentBridgeTitle") ||
                "Looking for Tractors, Harvesters or Drone Sprayers?"}
            </span>
            <p className="text-[11px] text-gray-500">
              {t("marketplace.equipmentBridgeDesc") ||
                "Browse equipment listings and speak with machinery owners directly."}
            </p>
          </div>
        </div>

        <Link
          href="/dashboard/machinery"
          className="shrink-0 rounded-xl bg-white border border-[#24833A]/40 px-3 py-1.5 text-xs font-bold text-[#174D25] shadow-2xs hover:bg-[#E4F0DD] transition active:scale-95 cursor-pointer"
        >
          {t("marketplace.browseEquipmentCta") || "Browse Equipment"}
        </Link>
      </div>

      {/* Search & Category Filters */}
      <div className="flex flex-col gap-3">
        <div className="relative w-full">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            id="marketplace-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              t("marketplace.searchPlaceholder") ||
              "Search seeds, fertilizers, tools, seller, district or mandal..."
            }
            className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-10 text-xs sm:text-sm font-medium text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#24833A] focus:ring-2 focus:ring-[#24833A]/20 shadow-2xs transition"
            aria-label={t("marketplace.searchPlaceholder") || "Search products"}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:text-gray-700 cursor-pointer"
              aria-label="Clear search"
            >
              <X size={12} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 sm:px-4 text-xs font-bold whitespace-nowrap transition active:scale-95 cursor-pointer ${
                  isActive
                    ? "bg-[#24833A] text-white shadow-2xs"
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Location Filters */}
      <LocationFilterBar
        value={locationFilter}
        onChange={setLocationFilter}
        userCoords={userCoords}
        onRequestGps={handleRequestGps}
        gpsStatus={gpsStatus}
      />

      {/* Classifieds Discovery & Regulated Product Notice */}
      <div className="flex flex-col gap-2">
        <div className="flex items-start gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-[11px] text-gray-600">
          <Info size={14} className="text-[#24833A] shrink-0 mt-0.5" />
          <span>
            {t("marketplace.classifiedsDisclaimer") ||
              "RaituSevak360 connects farmers and sellers directly. Confirm quality, quantity, final price, and pickup or delivery directly with the seller. RaituSevak360 does not process payments or guarantee delivery."}
          </span>
        </div>

        {showsRegulatedNotice && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-[11px] text-amber-950">
            <ShieldAlert size={14} className="text-amber-700 shrink-0 mt-0.5" />
            <span>
              {t("marketplace.regulatedNotice") ||
                "Agricultural crop-protection chemicals and pesticides are regulated inputs. Purchase only from licensed dealers with valid bills, inspect expiry/batch labels, and follow statutory safety dosages."}
            </span>
          </div>
        )}
      </div>

      {/* Product Listings Grid */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent" />
          <p className="mt-3 text-xs font-semibold text-gray-500">
            {t("marketplace.loading") || "Loading marketplace listings..."}
          </p>
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-2xs">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Store size={28} />
          </div>
          <h2 className="text-sm font-bold text-gray-900">
            {t("marketplace.emptyTitle") || "No listings found"}
          </h2>
          <p className="text-xs text-gray-500 max-w-xs">
            {t("marketplace.emptyDesc") ||
              "No product listings matched your search, category, or location filters."}
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] transition active:scale-95 cursor-pointer"
          >
            <RefreshCw size={13} />
            <span>{t("marketplace.resetFilters") || "Reset Filters"}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
