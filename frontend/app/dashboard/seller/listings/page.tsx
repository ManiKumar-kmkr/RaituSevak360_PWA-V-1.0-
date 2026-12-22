"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ListChecks,
  Package,
  Tractor,
  Trees,
  Plus,
  Eye,
  Edit3,
  Trash2,
  MapPin,
  CheckCircle2,
} from "lucide-react";

import { useSellerStore } from "@/store/seller-store";
import { useCartStore } from "@/store/cart-store";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import { formatListingLocation } from "@/lib/locations";
import { resolveListingImage } from "@/lib/listing-images";
import SafeListingImage from "@/components/discovery/SafeListingImage";

type ListingTab = "products" | "equipment" | "land";

export default function SellerMyListingsPage() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);

  const products = useSellerStore((state) => state.products || []);
  const equipment = useSellerStore((state) => state.equipment || []);
  const toggleProductStatus = useSellerStore((state) => state.toggleProductStatus);
  const deleteProduct = useSellerStore((state) => state.deleteProduct);
  const toggleEquipmentStatus = useSellerStore((state) => state.toggleEquipmentStatus);
  const deleteEquipment = useSellerStore((state) => state.deleteEquipment);

  const myLandListings = useCartStore((state) => state.myLandListings || []);
  const updateMyLandListing = useCartStore((state) => state.updateMyLandListing);
  const removeMyLandListing = useCartStore((state) => state.removeMyLandListing);

  const [activeTab, setActiveTab] = useState<ListingTab>("products");
  const [confirmDelete, setConfirmDelete] = useState<{
    type: ListingTab;
    id: string;
    title: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Strict owner isolation: show ONLY authenticated user's own non-sample listings
  const ownProducts = products.filter(
    (p) => !p.isSample && (!user?.id || !p.ownerUserId || p.ownerUserId === user.id)
  );
  const ownEquipment = equipment.filter(
    (e) => !e.isSample && (!user?.id || !e.ownerUserId || e.ownerUserId === user.id)
  );
  const ownLands = myLandListings.filter(
    (l) => !l.isSample && (!user?.id || !l.ownerUserId || l.ownerUserId === user.id)
  );

  const tabs: {
    id: ListingTab;
    label: string;
    count: number;
    icon: React.ReactNode;
    addHref: string;
    addLabel: string;
  }[] = [
    {
      id: "products",
      label: t("seller.listingsPage.productsTab") || "Products",
      count: ownProducts.length,
      icon: <Package size={15} />,
      addHref: "/dashboard/seller/products?action=add",
      addLabel: t("seller.productsPage.addBtn") || "Add Product",
    },
    {
      id: "equipment",
      label: t("seller.listingsPage.equipmentTab") || "Equipment Rental",
      count: ownEquipment.length,
      icon: <Tractor size={15} />,
      addHref: "/dashboard/seller/equipment?action=add",
      addLabel: t("seller.equipmentPage.addBtn") || "Add Equipment Rental",
    },
    {
      id: "land",
      label: t("seller.listingsPage.landTab") || "Land",
      count: ownLands.length,
      icon: <Trees size={15} />,
      addHref: "/dashboard/seller/land?action=add",
      addLabel: t("seller.landPage.addBtn") || "Post Farm Land",
    },
  ];

  const activeTabMeta = tabs.find((tab) => tab.id === activeTab)!;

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
            <ListChecks size={24} />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-gray-900">
              {t("seller.listingsPage.title") || "My Listings"}
            </h1>
            <p className="text-xs text-gray-500">
              {t("seller.listingsPage.subtitle") ||
                "Manage your published products, equipment rentals, and farmland listings in one place."}
            </p>
          </div>
        </div>

        <Link
          href={activeTabMeta.addHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#1e6e30] active:scale-95 transition self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>{activeTabMeta.addLabel}</span>
        </Link>
      </div>

      {/* Category Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-gray-200 bg-white p-1.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${
                isActive
                  ? "bg-[#24833A] text-white shadow-2xs"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                  isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-700"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === "products" && (
        <>
          {ownProducts.length === 0 ? (
            <EmptyListingsState
              icon={<Package size={28} />}
              title={t("seller.productsPage.emptyTitle") || "No Products Added Yet"}
              desc={
                t("seller.productsPage.emptyDesc") ||
                "Publish agricultural products with your shop location and mobile number so nearby farmers can contact you directly."
              }
              addHref="/dashboard/seller/products?action=add"
              addLabel={t("seller.productsPage.addBtn") || "Add Product"}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ownProducts.map((item) => {
                const isAvail = item.status === "active";
                const imgSrc =
                  resolveListingImage(
                    item.imageUrl,
                    "product",
                    item.category,
                    item.name
                  ).src || "/images/listings/seeds.svg";
                return (
                  <ListingManagerRow
                    key={item.id}
                    title={item.name}
                    badge={item.category}
                    priceText={`₹${item.price.toLocaleString("en-IN")} / ${item.unit}`}
                    location={formatListingLocation(item)}
                    isAvailable={isAvail}
                    imageUrl={imgSrc}
                    fallbackIcon={<Package size={22} />}
                    viewHref={`/dashboard/marketplace/${item.id}`}
                    editHref="/dashboard/seller/products"
                    onToggle={() => {
                      toggleProductStatus(item.id);
                      showToast(isAvail ? "Marked unavailable" : "Marked available");
                    }}
                    onDelete={() =>
                      setConfirmDelete({ type: "products", id: item.id, title: item.name })
                    }
                  />
                );
              })}
            </div>
          )}
        </>
      )}

      {activeTab === "equipment" && (
        <>
          {ownEquipment.length === 0 ? (
            <EmptyListingsState
              icon={<Tractor size={28} />}
              title={t("seller.equipmentPage.emptyTitle") || "No Equipment Listed Yet"}
              desc={
                t("seller.equipmentPage.emptyDesc") ||
                "Add tractors, harvesters, sprayers, or farm implements with hourly or daily rates so nearby farmers can call you directly."
              }
              addHref="/dashboard/seller/equipment?action=add"
              addLabel={t("seller.equipmentPage.addBtn") || "Add Equipment"}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ownEquipment.map((item) => {
                const isAvail = item.isAvailable !== false && item.status !== "inactive";
                const imgSrc =
                  resolveListingImage(
                    item.imageUrl,
                    "equipment",
                    item.category,
                    item.name
                  ).src || "/images/listings/tractor.svg";
                return (
                  <ListingManagerRow
                    key={item.id}
                    title={item.name}
                    badge={item.category}
                    priceText={`₹${item.pricePerHour.toLocaleString("en-IN")} / hr`}
                    location={formatListingLocation(item)}
                    isAvailable={isAvail}
                    imageUrl={imgSrc}
                    fallbackIcon={<Tractor size={22} />}
                    viewHref={`/dashboard/machinery/${item.id}`}
                    editHref="/dashboard/seller/equipment"
                    onToggle={() => {
                      toggleEquipmentStatus(item.id);
                      showToast(isAvail ? "Marked unavailable" : "Marked available");
                    }}
                    onDelete={() =>
                      setConfirmDelete({ type: "equipment", id: item.id, title: item.name })
                    }
                  />
                );
              })}
            </div>
          )}
        </>
      )}

      {activeTab === "land" && (
        <>
          {ownLands.length === 0 ? (
            <EmptyListingsState
              icon={<Trees size={28} />}
              title={t("seller.landPage.emptyTitle") || "No Farm Land Listings Yet"}
              desc={
                t("seller.landPage.emptyDesc") ||
                "Publish agricultural plots with acreage, soil type, water availability, and your contact number."
              }
              addHref="/dashboard/seller/land?action=add"
              addLabel={t("seller.landPage.addBtn") || "Post Farm Land"}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ownLands.map((land) => {
                const isAvail = land.availability === "available";
                return (
                  <ListingManagerRow
                    key={land.id}
                    title={land.title}
                    badge={`${land.acreage} Acres`}
                    priceText={`₹${land.pricePerAcrePerYear.toLocaleString("en-IN")} / acre / yr`}
                    location={formatListingLocation(land)}
                    isAvailable={isAvail}
                    imageUrl={land.image || land.images?.[0] || "/images/listings/farmland.svg"}
                    fallbackIcon={<Trees size={22} />}
                    viewHref={`/dashboard/farm/${land.id}`}
                    editHref="/dashboard/seller/land"
                    onToggle={() => {
                      const nextAvail = isAvail ? "reserved" : "available";
                      updateMyLandListing({
                        ...land,
                        availability: nextAvail,
                        isActive: nextAvail === "available",
                      });
                      showToast(isAvail ? "Marked unavailable" : "Marked available");
                    }}
                    onDelete={() =>
                      setConfirmDelete({ type: "land", id: land.id, title: land.title })
                    }
                  />
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Confirmation Dialog */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setConfirmDelete(null)}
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
                <span className="font-bold text-gray-900">{confirmDelete.title}</span>?
              </p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
              >
                {t("common.cancel") || "Cancel"}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirmDelete.type === "products") {
                    deleteProduct(confirmDelete.id);
                  } else if (confirmDelete.type === "equipment") {
                    deleteEquipment(confirmDelete.id);
                  } else {
                    removeMyLandListing(confirmDelete.id);
                  }
                  setConfirmDelete(null);
                  showToast("Listing removed");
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

function EmptyListingsState({
  icon,
  title,
  desc,
  addHref,
  addLabel,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  addHref: string;
  addLabel: string;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 sm:p-12 text-center shadow-2xs flex flex-col items-center gap-3">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7EE] text-[#24833A]">
        {icon}
      </div>
      <h2 className="text-base font-bold text-gray-900">{title}</h2>
      <p className="max-w-md text-xs text-gray-500 leading-relaxed">{desc}</p>
      <Link
        href={addHref}
        className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30] transition"
      >
        <Plus size={15} />
        <span>{addLabel}</span>
      </Link>
    </div>
  );
}

function ListingManagerRow({
  title,
  badge,
  priceText,
  location,
  isAvailable,
  imageUrl,
  fallbackIcon,
  viewHref,
  editHref,
  onToggle,
  onDelete,
}: {
  title: string;
  badge: string;
  priceText: string;
  location: string;
  isAvailable: boolean;
  imageUrl: string;
  fallbackIcon: React.ReactNode;
  viewHref: string;
  editHref: string;
  onToggle: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs gap-3">
      <div className="flex gap-3">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-[#F4FBF5]">
          <SafeListingImage
            src={imageUrl}
            alt={title}
            fallbackIcon={fallbackIcon}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1 flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-[#174D25]">
              {badge}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                isAvailable ? "bg-[#EAF7EE] text-[#174D25]" : "bg-gray-100 text-gray-600"
              }`}
            >
              {isAvailable ? "Available" : "Unavailable"}
            </span>
          </div>
          <h3 className="text-sm font-bold text-gray-900 line-clamp-1">{title}</h3>
          <p className="text-xs font-extrabold text-[#174D25]">{priceText}</p>
          <p className="flex items-center gap-1 text-[11px] text-gray-500 truncate">
            <MapPin size={11} className="shrink-0" />
            <span className="truncate">{location}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 border-t border-gray-100">
        <Link
          href={viewHref}
          className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#24833A]/30 bg-[#F4FBF5] px-2.5 py-2 text-xs font-bold text-[#174D25] hover:bg-[#E4F0DD]"
        >
          <Eye size={13} />
          <span>View</span>
        </Link>
        <Link
          href={editHref}
          className="inline-flex items-center justify-center gap-1 rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50"
        >
          <Edit3 size={13} />
          <span>Edit</span>
        </Link>
        <button
          type="button"
          onClick={onToggle}
          className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-2 py-2 text-[11px] font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
        >
          {isAvailable ? "Pause" : "Activate"}
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="inline-flex items-center justify-center gap-1 rounded-xl border border-rose-200 bg-rose-50/70 px-2.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
        >
          <Trash2 size={13} />
          <span>Remove</span>
        </button>
      </div>
    </div>
  );
}
