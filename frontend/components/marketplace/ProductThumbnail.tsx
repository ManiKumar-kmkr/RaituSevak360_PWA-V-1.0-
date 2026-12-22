"use client";

import React from "react";
import { Sprout, Wheat, Wrench, Droplet, Tractor } from "lucide-react";
import { MarketplaceProduct } from "@/types/marketplace";
import { resolveListingImage } from "@/lib/listing-images";
import SafeListingImage from "@/components/discovery/SafeListingImage";

interface ProductThumbnailProps {
  product: MarketplaceProduct;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function ProductThumbnail({
  product,
  size = "md",
  className = "",
}: ProductThumbnailProps) {
  const getTheme = () => {
    switch (product.category) {
      case "seeds":
        return {
          bg: "from-amber-50 to-emerald-100",
          icon: <Wheat className="h-10 w-10 text-amber-600 drop-shadow-sm" />,
          illustrationText: "SEEDS",
        };
      case "fertilizer":
        return {
          bg: "from-emerald-50 to-teal-100",
          icon: <Sprout className="h-10 w-10 text-emerald-600 drop-shadow-sm" />,
          illustrationText: "FERTILIZER",
        };
      case "tools":
        return {
          bg: "from-blue-50 to-slate-100",
          icon: <Wrench className="h-10 w-10 text-blue-600 drop-shadow-sm" />,
          illustrationText: "TOOLS",
        };
      case "pesticides":
        return {
          bg: "from-green-50 to-lime-100",
          icon: <Droplet className="h-10 w-10 text-lime-600 drop-shadow-sm" />,
          illustrationText: "CROP CARE",
        };
      case "machinery":
        return {
          bg: "from-amber-100/60 to-orange-100",
          icon: <Tractor className="h-10 w-10 text-amber-700 drop-shadow-sm" />,
          illustrationText: "MACHINERY",
        };
      default:
        return {
          bg: "from-gray-50 to-emerald-50",
          icon: <Sprout className="h-10 w-10 text-[#24833A]" />,
          illustrationText: "AGRI",
        };
    }
  };

  const theme = getTheme();
  const heightClass =
    size === "sm" ? "h-20" : size === "lg" ? "h-56 sm:h-72" : "h-36 sm:h-44";

  const resolved = resolveListingImage(
    product.image,
    "product",
    product.category,
    product.name
  );

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-gradient-to-br ${theme.bg} flex items-center justify-center select-none ${heightClass} ${className}`}
    >
      <SafeListingImage
        src={resolved.src}
        alt={product.name}
        fallbackIcon={theme.icon}
        className="h-full w-full"
        isIllustrative={resolved.isIllustrative}
      />
    </div>
  );
}
