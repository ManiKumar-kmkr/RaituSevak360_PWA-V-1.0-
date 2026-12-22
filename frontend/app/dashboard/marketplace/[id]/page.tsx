"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, AlertCircle, Sprout, Wheat, Wrench, Droplet, Tractor } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { MarketplaceProduct } from "@/types/marketplace";
import marketplaceService from "@/services/marketplace";
import { useSellerStore } from "@/store/seller-store";
import { formatListingLocation } from "@/lib/locations";
import ListingDetailsLayout, {
  SpecificationRow,
} from "@/components/discovery/ListingDetailsLayout";

export default function ProductDetailPage() {
  const { t } = useTranslation();
  const params = useParams();
  const productId = params?.id as string;
  const sellerProducts = useSellerStore((state) => state.products);

  const [product, setProduct] = useState<MarketplaceProduct | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setIsLoading(true);
      if (productId) {
        const found = await marketplaceService.getProductById(productId);
        if (isMounted) setProduct(found);
      }
      if (isMounted) setIsLoading(false);
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, [productId, sellerProducts]);

  if (isLoading) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center py-24 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent" />
        <p className="mt-4 text-xs font-semibold text-gray-600">
          {t("marketplace.loading") || "Loading listing details..."}
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <AlertCircle size={32} />
        </div>
        <h1 className="text-lg font-bold text-gray-900">
          {t("marketplace.notFoundTitle") || "Listing Not Found"}
        </h1>
        <p className="text-xs text-gray-500 max-w-sm">
          {t("marketplace.notFoundDesc") ||
            "This product listing may have been removed or is currently unavailable."}
        </p>
        <Link
          href="/dashboard/marketplace"
          className="inline-flex items-center gap-2 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30]"
        >
          <ArrowLeft size={16} />
          <span>{t("marketplace.backToList") || "Back to Marketplace"}</span>
        </Link>
      </div>
    );
  }

  const notProvided = t("discovery.notProvided") || "Not Provided";
  const categoryLabels: Record<MarketplaceProduct["category"], string> = {
    seeds: t("marketplace.categories.seeds") || "Seeds",
    fertilizer: t("marketplace.categories.fertilizer") || "Fertilizers",
    tools: t("marketplace.categories.tools") || "Tools & Sprayers",
    pesticides: t("marketplace.categories.pesticides") || "Crop Protection",
    machinery: t("marketplace.categories.machinery") || "Machinery",
  };

  const getFallbackIcon = () => {
    switch (product.category) {
      case "seeds":
        return <Wheat size={44} className="text-amber-600" />;
      case "fertilizer":
        return <Sprout size={44} className="text-[#24833A]" />;
      case "tools":
        return <Wrench size={44} className="text-blue-600" />;
      case "pesticides":
        return <Droplet size={44} className="text-lime-700" />;
      case "machinery":
        return <Tractor size={44} className="text-amber-700" />;
      default:
        return <Sprout size={44} className="text-[#24833A]" />;
    }
  };

  const isAvailable = product.available !== false && product.stock > 0;

  const specs: SpecificationRow[] = [
    {
      label: t("marketplace.detail.brandVariety") || "Brand / Variety",
      value: product.brandOrVariety || notProvided,
    },
    {
      label: t("marketplace.detail.quantityAvailable") || "Available Quantity",
      value:
        product.quantityAvailable ||
        (product.stock > 0 ? `${product.stock} ${product.unit}` : notProvided),
    },
    {
      label: t("marketplace.detail.unitOfMeasurement") || "Unit of Measurement",
      value: product.unit || notProvided,
    },
    {
      label: t("marketplace.detail.negotiableLabel") || "Price Negotiable",
      value:
        product.negotiable === undefined
          ? t("discovery.contactOwner") || "Confirm with Seller"
          : product.negotiable
          ? t("discovery.yes") || "Yes"
          : t("discovery.no") || "No",
    },
    {
      label:
        t("marketplace.detail.deliveryArrangement") ||
        "Collection / Delivery Arrangement",
      value:
        product.deliveryArrangement ||
        t("marketplace.detail.discussWithSeller") ||
        "Discuss directly with seller",
    },
    ...Object.entries(product.specifications || {}).map(([label, value]) => ({
      label,
      value: value || notProvided,
    })),
  ];

  const safetyNotice = product.isRegulated || product.category === "pesticides"
    ? t("marketplace.regulatedNotice") ||
      "Regulated agricultural input: Verify valid dealer license, invoice, expiry date, and label dosage before use. RaituSevak360 does not process purchases or guarantee product quality or delivery."
    : t("marketplace.detail.classifiedsDisclaimer") ||
      "Discuss product quality, quantity, final price, and pickup or delivery directly with the seller. RaituSevak360 does not guarantee product quality, delivery, or payment protection.";

  return (
    <ListingDetailsLayout
      backHref="/dashboard/marketplace"
      backLabel={t("marketplace.backToList") || "Back to Marketplace"}
      title={product.name}
      categoryLabel={categoryLabels[product.category] || product.category}
      images={product.images || (product.image ? [product.image] : [])}
      isIllustrativeImage={product.isIllustrativeImage}
      fallbackIcon={getFallbackIcon()}
      priceDisplay={`₹${product.price.toLocaleString("en-IN")}`}
      priceUnit={`/ ${product.unit}`}
      priceNote={
        product.negotiable
          ? t("marketplace.detail.indicativeNegotiable") ||
            "Indicative seller price (negotiable directly with seller)"
          : t("marketplace.detail.indicativeFixed") ||
            "Indicative seller price — confirm final rate before pickup/delivery"
      }
      availabilityLabel={
        isAvailable
          ? t("discovery.available") || "Available"
          : t("discovery.unavailable") || "Unavailable"
      }
      isAvailable={isAvailable}
      isSample={product.isSample}
      locationText={formatListingLocation(product)}
      providerName={product.seller}
      providerLabel={t("marketplace.detail.sellerLabel") || "Seller / Provider"}
      lastUpdated={product.lastUpdated || notProvided}
      specifications={specs}
      description={product.description || notProvided}
      safetyNotice={safetyNotice}
      contactPhone={product.contactPhone}
      whatsappPhone={product.whatsappPhone}
      consentGranted={true}
    />
  );
}
