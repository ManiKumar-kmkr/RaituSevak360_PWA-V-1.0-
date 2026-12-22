"use client";

import React from "react";
import { Sprout, Wheat, Wrench, Droplet, Tractor } from "lucide-react";
import { MarketplaceProduct } from "@/types/marketplace";
import { useTranslation } from "@/hooks/useTranslation";
import ListingCard from "@/components/discovery/ListingCard";

interface ProductCardProps {
  product: MarketplaceProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { t } = useTranslation();

  const categoryLabels: Record<MarketplaceProduct["category"], string> = {
    seeds: t("marketplace.categories.seeds") || "Seeds",
    fertilizer: t("marketplace.categories.fertilizer") || "Fertilizers",
    tools: t("marketplace.categories.tools") || "Tools & Sprayers",
    pesticides: t("marketplace.categories.pesticides") || "Crop Protection",
    machinery: t("marketplace.categories.machinery") || "Machinery",
  };

  const getCategoryIcon = () => {
    switch (product.category) {
      case "seeds":
        return <Wheat size={34} className="text-amber-600" />;
      case "fertilizer":
        return <Sprout size={34} className="text-[#24833A]" />;
      case "tools":
        return <Wrench size={34} className="text-blue-600" />;
      case "pesticides":
        return <Droplet size={34} className="text-lime-700" />;
      case "machinery":
        return <Tractor size={34} className="text-amber-700" />;
      default:
        return <Sprout size={34} className="text-[#24833A]" />;
    }
  };

  const isAvailable = product.available !== false && product.stock > 0;

  return (
    <ListingCard
      title={product.name}
      categoryLabel={categoryLabels[product.category] || product.category}
      providerName={product.seller}
      district={product.district}
      mandal={product.mandal}
      village={product.village}
      priceDisplay={`₹${product.price.toLocaleString("en-IN")}`}
      priceUnit={`/ ${product.unit}`}
      secondaryPriceLine={
        product.negotiable
          ? t("marketplace.priceNegotiableShort") || "Indicative price • Negotiable"
          : t("discovery.indicativePriceShort") || "Indicative seller price"
      }
      availabilityLabel={
        isAvailable
          ? t("discovery.available") || "Available"
          : t("discovery.unavailable") || "Unavailable"
      }
      isAvailable={isAvailable}
      shortDescription={product.description}
      imageUrl={product.image}
      isIllustrative={product.isIllustrativeImage}
      fallbackIcon={getCategoryIcon()}
      detailsHref={`/dashboard/marketplace/${product.id}`}
      contactPhone={product.contactPhone}
      isSample={product.isSample}
      metaLine={
        product.quantityAvailable
          ? `${t("marketplace.qtyAvailableShort") || "Qty"}: ${product.quantityAvailable}`
          : undefined
      }
    />
  );
}
