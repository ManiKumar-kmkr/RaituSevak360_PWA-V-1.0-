/**
 * Marketplace & Equipment Frontend Discovery Service
 *
 * Combines real provider listings from useSellerStore with explicit
 * development-only sample fixtures (never shown in production unless populated
 * by real provider/backend records).
 */

import {
  MarketplaceProduct,
  ProductCategory,
  EquipmentItem,
  EquipmentCategory,
} from "@/types/marketplace";
import { SellerProduct, SellerEquipment } from "@/types/seller";
import { useSellerStore } from "@/store/seller-store";
import {
  LocationFilterCriteria,
  GeoCoordinates,
  filterByLocation,
  sortByProximity,
} from "@/lib/locations";
import { normalizeIndianPhone } from "@/lib/contact";
import { resolveListingImage } from "@/lib/listing-images";

export const DEV_SAMPLES_ENABLED =
  process.env.NODE_ENV !== "production" &&
  process.env.NEXT_PUBLIC_ENABLE_SAMPLE_LISTINGS !== "false";

function parseLocationParts(rawLocation?: string): {
  state?: string;
  district?: string;
  mandal?: string;
  village?: string;
} {
  if (!rawLocation) return {};
  const parts = rawLocation
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length >= 4) {
    return {
      village: parts[0],
      mandal: parts[1],
      district: parts[2],
      state: parts[3],
    };
  }
  if (parts.length === 3) {
    const thirdLower = parts[2].toLowerCase();
    if (thirdLower === "telangana" || thirdLower === "andhra pradesh") {
      return {
        mandal: parts[0],
        district: parts[1],
        state: parts[2],
      };
    }
    return {
      village: parts[0],
      mandal: parts[1],
      district: parts[2],
      state: "Telangana",
    };
  }
  if (parts.length === 2) {
    const secondLower = parts[1].toLowerCase();
    if (secondLower === "telangana" || secondLower === "andhra pradesh") {
      return {
        district: parts[0],
        mandal: parts[0],
        state: parts[1],
      };
    }
    return {
      mandal: parts[0],
      district: parts[1],
      state: "Telangana",
    };
  }
  return {
    district: parts[0],
    mandal: parts[0],
    state: "Telangana",
  };
}

/**
 * Safely maps an active SellerProduct into a MarketplaceProduct discovery item.
 */
export function mapSellerProductToMarketplace(
  sp: SellerProduct,
  storeName?: string,
  sellerPhone?: string
): MarketplaceProduct {
  const categoryMap: Record<string, MarketplaceProduct["category"]> = {
    seeds: "seeds",
    seed: "seeds",
    fertilizers: "fertilizer",
    fertilizer: "fertilizer",
    pesticides: "pesticides",
    pesticide: "pesticides",
    "farm tools": "tools",
    tools: "tools",
    tool: "tools",
    machinery: "machinery",
    tractor: "machinery",
  };

  const rawCat = (sp.category || "").toLowerCase().trim();
  const category: MarketplaceProduct["category"] = categoryMap[rawCat] || "tools";
  const loc = parseLocationParts(sp.location);
  const resolvedState = sp.state || loc.state || "Telangana";
  const resolvedDistrict = sp.district || loc.district || "Warangal";
  const resolvedMandal = sp.mandal || loc.mandal || resolvedDistrict;
  const resolvedVillage = sp.village || loc.village;
  const validPhone =
    normalizeIndianPhone(sp.contactPhone) ||
    normalizeIndianPhone(sellerPhone) ||
    undefined;
  const validWhatsapp =
    normalizeIndianPhone(sp.whatsappPhone) || validPhone;
  const resolvedImage = resolveListingImage(
    sp.imageUrl,
    "product",
    category,
    sp.name
  );

  return {
    id: sp.id,
    name: sp.name,
    category,
    image: resolvedImage.src || "/images/listings/seeds.svg",
    images: resolvedImage.src ? [resolvedImage.src] : undefined,
    isIllustrativeImage: resolvedImage.isIllustrative,
    price: sp.price,
    unit: sp.unit || "unit",
    negotiable: true,
    quantityAvailable:
      sp.stock > 0 ? `${sp.stock} ${sp.unit || "units"}` : undefined,
    stock: Math.max(0, sp.stock),
    brandOrVariety: sp.brand || sp.subCategory || undefined,
    seller: sp.sellerName || storeName || "Agri Input Seller",
    sellerLocation:
      [resolvedVillage, resolvedMandal, resolvedDistrict, resolvedState]
        .filter(Boolean)
        .join(", ") ||
      sp.location ||
      "Telangana",
    state: resolvedState,
    district: resolvedDistrict,
    mandal: resolvedMandal,
    village: resolvedVillage,
    available: sp.status === "active" && sp.stock > 0,
    deliveryArrangement: sp.isAvailableForDelivery
      ? "Local pickup or delivery discussed directly with seller"
      : "Direct store pickup",
    description: sp.description || sp.name,
    specifications: {
      Category: sp.category,
      "Brand / Variety": sp.brand || sp.subCategory || "Not Provided",
      Arrangement: sp.isAvailableForDelivery
        ? "Pickup / Delivery via seller agreement"
        : "Seller Store Pickup",
    },
    contactPhone: validPhone,
    whatsappPhone: validWhatsapp,
    lastUpdated: sp.updatedAt ? sp.updatedAt.slice(0, 10) : "2026-10-04",
    isRegulated: category === "pesticides",
    isSample: Boolean(sp.isSample),
  };
}

export const SAMPLE_PRODUCTS: MarketplaceProduct[] = [
  {
    id: "prod_1",
    name: "Hybrid Rice Seeds (IR-64)",
    category: "seeds",
    image: "/images/listings/seeds.svg",
    isIllustrativeImage: true,
    price: 1150,
    unit: "25kg bag",
    negotiable: true,
    quantityAvailable: "85 bags",
    stock: 85,
    brandOrVariety: "IR-64 Semi-Dwarf",
    seller: "Sample Agri Input Centre",
    sellerLocation: "Narsampet, Warangal, Telangana",
    state: "Telangana",
    district: "Warangal",
    mandal: "Narsampet",
    village: "Narsampet",
    coordinates: { lat: 17.9283, lng: 79.8944 },
    available: true,
    deliveryArrangement: "Direct shop pickup or transport on buyer discussion",
    description:
      "Semi-dwarf rice seed variety with 120-125 days maturity duration suitable for irrigated paddy cultivation.",
    specifications: {
      "Crop Duration": "120 - 125 Days",
      "Indicative Seed Rate": "20 - 25 kg / Acre",
      Packaging: "25 kg sealed bag",
    },
    lastUpdated: "2026-12-10",
    isSample: true,
  },
  {
    id: "prod_2",
    name: "Samba Mahsuri Paddy Seeds (BPT 5204)",
    category: "seeds",
    image: "/images/listings/seeds.svg",
    isIllustrativeImage: true,
    price: 1250,
    unit: "25kg bag",
    negotiable: false,
    quantityAvailable: "50 bags",
    stock: 50,
    brandOrVariety: "BPT 5204 (Samba Mahsuri)",
    seller: "Sample Seed Depot",
    sellerLocation: "Hanamkonda, Telangana",
    state: "Telangana",
    district: "Hanamkonda",
    mandal: "Hanamkonda",
    village: "Hanamkonda",
    coordinates: { lat: 18.0072, lng: 79.5584 },
    available: true,
    deliveryArrangement: "Store pickup at Hanamkonda mandi yard",
    description:
      "Fine-grain Samba Mahsuri paddy seeds suitable for Kharif sowing across Telangana districts.",
    specifications: {
      "Crop Duration": "145 - 150 Days",
      "Grain Type": "Fine grain",
    },
    lastUpdated: "2026-12-10",
    isSample: true,
  },
  {
    id: "prod_3",
    name: "Organic NPK Granular Manure",
    category: "fertilizer",
    image: "/images/listings/fertilizer.svg",
    isIllustrativeImage: true,
    price: 850,
    unit: "50kg bag",
    negotiable: true,
    quantityAvailable: "120 bags",
    stock: 120,
    brandOrVariety: "Organic Granular 8:8:8",
    seller: "Sample Bio-Fertilizer Store",
    sellerLocation: "Narsampet, Warangal, Telangana",
    state: "Telangana",
    district: "Warangal",
    mandal: "Narsampet",
    coordinates: { lat: 17.9283, lng: 79.8944 },
    available: true,
    deliveryArrangement: "Farm gate drop for 10+ bags by arrangement",
    description:
      "Granular organic manure blend for basal application and soil organic matter enrichment.",
    specifications: {
      Form: "Slow-release granules",
      Application: "Basal / Top dressing",
    },
    lastUpdated: "2026-12-08",
    isSample: true,
  },
  {
    id: "prod_4",
    name: "Vermicompost Soil Conditioner",
    category: "fertilizer",
    image: "/images/listings/fertilizer.svg",
    isIllustrativeImage: true,
    price: 450,
    unit: "50kg bag",
    negotiable: true,
    quantityAvailable: "200 bags",
    stock: 200,
    brandOrVariety: "Composted Earthworm Humus",
    seller: "Sample Compost Cooperative",
    sellerLocation: "Mulugu, Telangana",
    state: "Telangana",
    district: "Mulugu",
    mandal: "Mulugu",
    coordinates: { lat: 18.1912, lng: 79.9412 },
    available: true,
    deliveryArrangement: "Pickup at cooperative yard",
    description:
      "Composted organic soil conditioner supporting moisture retention in red and black soils.",
    specifications: {
      "Moisture Range": "15 - 25%",
      Packaging: "50 kg woven sack",
    },
    lastUpdated: "2026-12-05",
    isSample: true,
  },
  {
    id: "prod_5",
    name: "16L Battery Knapsack Sprayer Pump",
    category: "tools",
    image: "/images/listings/sprayer-tools.svg",
    isIllustrativeImage: true,
    price: 2450,
    unit: "1 Unit",
    negotiable: false,
    quantityAvailable: "35 units",
    stock: 35,
    brandOrVariety: "12V 12Ah Dual-Motor",
    seller: "Sample Farm Tools Depot",
    sellerLocation: "Kazipet, Hanamkonda, Telangana",
    state: "Telangana",
    district: "Hanamkonda",
    mandal: "Kazipet",
    coordinates: { lat: 17.9784, lng: 79.5122 },
    available: true,
    deliveryArrangement: "Direct inspection and pickup at Kazipet shop",
    description:
      "16-litre battery-powered knapsack sprayer with stainless telescopic lance and brass nozzles.",
    specifications: {
      "Tank Capacity": "16 Litres",
      Battery: "12V 12Ah rechargeable",
    },
    lastUpdated: "2026-12-11",
    isSample: true,
  },
  {
    id: "prod_6",
    name: "Harvesting Sickle & Pruner Tool Set",
    category: "tools",
    image: "/images/listings/sprayer-tools.svg",
    isIllustrativeImage: true,
    price: 680,
    unit: "Set of 3",
    negotiable: false,
    quantityAvailable: "75 sets",
    stock: 75,
    brandOrVariety: "High-Carbon Steel Set",
    seller: "Sample Farm Tools Depot",
    sellerLocation: "Tenali, Guntur, Andhra Pradesh",
    state: "Andhra Pradesh",
    district: "Guntur",
    mandal: "Tenali",
    coordinates: { lat: 16.2428, lng: 80.6442 },
    available: true,
    deliveryArrangement: "Shop collection",
    description:
      "Serrated harvesting sickle, bypass pruner, and hedge shears with cushioned grip handles.",
    specifications: {
      Material: "Tempered carbon steel blade",
    },
    lastUpdated: "2026-12-06",
    isSample: true,
  },
  {
    id: "prod_7",
    name: "Cold-Pressed Neem Oil Crop Protectant",
    category: "pesticides",
    image: "/images/listings/crop-care.svg",
    isIllustrativeImage: true,
    price: 620,
    unit: "1 Litre",
    negotiable: false,
    quantityAvailable: "60 bottles",
    stock: 60,
    brandOrVariety: "Azadirachtin 10,000 PPM",
    seller: "Sample Crop Protection Center",
    sellerLocation: "Khammam, Telangana",
    state: "Telangana",
    district: "Khammam",
    mandal: "Khammam",
    coordinates: { lat: 17.2473, lng: 80.1514 },
    available: true,
    deliveryArrangement: "Licensed counter pickup with usage label check",
    description:
      "Botanical Azadirachtin formulation for sucking pest management. Follow label dosage and agricultural safety guidance.",
    specifications: {
      "Active Content": "Azadirachtin 10,000 PPM",
      "Standard Unit": "1 Litre sealed bottle",
    },
    lastUpdated: "2026-12-09",
    isSample: true,
    isRegulated: true,
  },
  {
    id: "prod_8",
    name: "4-Row Manual Paddy Drum Seeder",
    category: "machinery",
    image: "/images/listings/tractor.svg",
    isIllustrativeImage: true,
    price: 4200,
    unit: "1 Unit",
    negotiable: true,
    quantityAvailable: "6 units",
    stock: 6,
    brandOrVariety: "Heavy Polymer 4-Row",
    seller: "Sample Agro Engineering Works",
    sellerLocation: "Miryalaguda, Nalgonda, Telangana",
    state: "Telangana",
    district: "Nalgonda",
    mandal: "Miryalaguda",
    coordinates: { lat: 16.874, lng: 79.566 },
    available: true,
    deliveryArrangement: "Workshop pickup or local tempo arrangement",
    description:
      "Lightweight direct-seeding paddy drum seeder designed for wet-field row sowing.",
    specifications: {
      Rows: "4-Row spacing",
      Operation: "Manual pull-type",
    },
    lastUpdated: "2026-12-04",
    isSample: true,
  },
];

export const SAMPLE_EQUIPMENT: EquipmentItem[] = [
  {
    id: "eq_1",
    name: "Mahindra 575 DI Tractor (45 HP)",
    category: "tractor",
    image: "/images/listings/tractor.svg",
    isIllustrativeImage: true,
    brand: "Mahindra",
    model: "575 DI",
    horsepowerOrCapacity: "45 HP",
    condition: "Good Running Condition",
    suitableWork: "Ploughing, rotavating, puddling, crop haulage",
    dailyRate: 1800,
    hourlyRate: 350,
    owner: "Sample Tractor Provider",
    location: "Narsampet, Warangal, Telangana",
    state: "Telangana",
    district: "Warangal",
    mandal: "Narsampet",
    village: "Narsampet",
    coordinates: { lat: 17.9283, lng: 79.8944 },
    available: true,
    operatorIncluded: true,
    fuelIncluded: false,
    transportationIncluded: false,
    minimumRentalDuration: "4 Hours",
    description:
      "45 HP 2WD tractor with cultivator attachment suitable for medium field tillage and local farm transport.",
    specs: {
      "Engine Power": "45 HP",
      Drive: "2WD",
      PTO: "540 RPM",
    },
    lastUpdated: "2026-12-12",
    isSample: true,
  },
  {
    id: "eq_2",
    name: "John Deere 5050 D 4WD Tractor (50 HP)",
    category: "tractor",
    image: "/images/listings/tractor.svg",
    isIllustrativeImage: true,
    brand: "John Deere",
    model: "5050 D 4WD",
    horsepowerOrCapacity: "50 HP",
    condition: "Well Maintained",
    suitableWork: "Wet puddling, deep tillage, heavy trailer work",
    dailyRate: 2200,
    hourlyRate: 420,
    owner: "Sample Agro Equipment Fleet",
    location: "Warangal Rural, Warangal, Telangana",
    state: "Telangana",
    district: "Warangal",
    mandal: "Warangal Rural",
    coordinates: { lat: 17.9689, lng: 79.5941 },
    available: true,
    operatorIncluded: true,
    fuelIncluded: false,
    transportationIncluded: false,
    minimumRentalDuration: "Half Day (4 Hours)",
    description:
      "4WD 50 HP utility tractor suited for wet paddy fields and heavy soil tillage.",
    specs: {
      "Engine Power": "50 HP",
      Drive: "4WD",
      "Lift Capacity": "1600 kg",
    },
    lastUpdated: "2026-12-10",
    isSample: true,
  },
  {
    id: "eq_3",
    name: "Track-Type Multi-Crop Combine Harvester",
    category: "harvester",
    image: "/images/listings/harvester.svg",
    isIllustrativeImage: true,
    brand: "Standard / Track Combine",
    model: "7.5 ft Crawler",
    horsepowerOrCapacity: "7.5 ft cutter / 1400L tank",
    condition: "Field Ready",
    suitableWork: "Paddy, wheat, maize, soybean harvesting",
    dailyRate: 6500,
    hourlyRate: 1200,
    perAcreRate: 2200,
    owner: "Sample Harvester Syndicate",
    location: "Mulugu, Telangana",
    state: "Telangana",
    district: "Mulugu",
    mandal: "Mulugu",
    coordinates: { lat: 18.1912, lng: 79.9412 },
    available: true,
    operatorIncluded: true,
    fuelIncluded: true,
    transportationIncluded: true,
    minimumRentalDuration: "1 Acre / Half Day",
    description:
      "Rubber crawler track combine harvester suited for wet paddy harvesting with operator included.",
    specs: {
      "Crops Handled": "Paddy, Maize, Soybean",
      "Cutter Width": "7.5 Feet",
    },
    lastUpdated: "2026-12-11",
    isSample: true,
  },
  {
    id: "eq_4",
    name: "10L Agricultural Spraying Drone",
    category: "sprayer",
    image: "/images/listings/drone-sprayer.svg",
    isIllustrativeImage: true,
    brand: "Agri Spray Drone",
    model: "10L Hexacopter",
    horsepowerOrCapacity: "10 Litres tank",
    condition: "Ready for Field Dispatch",
    suitableWork: "Foliar nutrient and crop-protection spraying",
    dailyRate: 2800,
    hourlyRate: 500,
    perAcreRate: 450,
    owner: "Sample Drone Services",
    location: "Hanamkonda, Telangana",
    state: "Telangana",
    district: "Hanamkonda",
    mandal: "Hanamkonda",
    coordinates: { lat: 18.0072, lng: 79.5584 },
    available: true,
    operatorIncluded: true,
    fuelIncluded: true,
    transportationIncluded: false,
    minimumRentalDuration: "2 Acres",
    description:
      "10-litre precision battery spraying drone operated with accompanying operator for uniform crop spraying.",
    specs: {
      "Tank Capacity": "10 Litres",
      "Spray Swath": "4 - 5 Metres",
    },
    lastUpdated: "2026-12-09",
    isSample: true,
  },
  {
    id: "eq_5",
    name: "6-Feet Rotary Tiller / Rotavator",
    category: "implement",
    image: "/images/listings/rotavator.svg",
    isIllustrativeImage: true,
    brand: "Field Implement",
    model: "6 ft 48-Blade",
    horsepowerOrCapacity: "Requires 40+ HP Tractor",
    condition: "Good",
    suitableWork: "Seedbed preparation, stubble incorporation",
    dailyRate: 850,
    hourlyRate: 150,
    owner: "Sample Agro Rentals",
    location: "Parkal, Warangal, Telangana",
    state: "Telangana",
    district: "Warangal",
    mandal: "Parkal",
    coordinates: { lat: 18.198, lng: 79.702 },
    available: true,
    operatorIncluded: false,
    fuelIncluded: false,
    transportationIncluded: false,
    minimumRentalDuration: "1 Day",
    description:
      "Heavy-duty 48-blade rotary tiller implement available on daily or hourly basis (tractor not included).",
    specs: {
      "Working Width": "6 Feet (180 cm)",
      "Required Tractor": "40 HP and above",
    },
    lastUpdated: "2026-12-07",
    isSample: true,
  },
];

class MarketplaceService {
  /**
   * Combines real seller products with development-only sample fixtures when enabled.
   */
  private getAllCombinedProducts(): MarketplaceProduct[] {
    const sampleItems = DEV_SAMPLES_ENABLED ? [...SAMPLE_PRODUCTS] : [];
    try {
      const sellerState = useSellerStore.getState();
      const sellerProducts = sellerState?.products || [];
      const storeName =
        sellerState?.onboardingData?.businessName || "Agri Input Seller";
      const sellerMobile = sellerState?.onboardingData?.mobile;

      const activeSellerProducts = sellerProducts.filter(
        (p) => p && p.status === "active" && (!p.isSample || DEV_SAMPLES_ENABLED)
      );

      const mappedSellerProducts = activeSellerProducts.map((p) =>
        mapSellerProductToMarketplace(p, storeName, sellerMobile)
      );

      const existingIds = new Set(mappedSellerProducts.map((p) => p.id));
      const uniqueSamples = sampleItems.filter((p) => !existingIds.has(p.id));

      return [...mappedSellerProducts, ...uniqueSamples];
    } catch {
      return sampleItems;
    }
  }

  async getProducts(
    category: ProductCategory = "all",
    search: string = "",
    location?: LocationFilterCriteria,
    userCoords?: GeoCoordinates | null
  ): Promise<MarketplaceProduct[]> {
    await new Promise((resolve) => setTimeout(resolve, 60));

    let items = this.getAllCombinedProducts();

    if (category !== "all") {
      items = items.filter((item) => item.category === category);
    }

    if (location) {
      items = filterByLocation(items, location);
    }

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.seller.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.district || "").toLowerCase().includes(q) ||
          (item.mandal || "").toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }

    return sortByProximity(items, userCoords || null);
  }

  async getProductById(id: string): Promise<MarketplaceProduct | null> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    const allProducts = this.getAllCombinedProducts();
    return allProducts.find((p) => p.id === id) || null;
  }

  private mapSellerEquipmentToDiscovery(
    eq: SellerEquipment,
    fallbackPhone?: string
  ): EquipmentItem {
    const c = (eq.category || "").toLowerCase();
    let cat: EquipmentItem["category"] = "other";
    if (c.includes("tractor")) cat = "tractor";
    else if (c.includes("harvester") && !c.includes("implement")) cat = "harvester";
    else if (c.includes("drone") || c.includes("sprayer")) cat = "sprayer";
    else if (
      c.includes("implement") ||
      c.includes("rotavator") ||
      c.includes("cultivator") ||
      c.includes("tiller")
    )
      cat = "implement";

    const loc = parseLocationParts(eq.location);
    const resolvedState = eq.state || loc.state || "Telangana";
    const resolvedDistrict = eq.district || loc.district || "Warangal";
    const resolvedMandal = eq.mandal || loc.mandal || resolvedDistrict;
    const resolvedVillage = eq.village || loc.village;
    const validPhone =
      normalizeIndianPhone(eq.contactPhone) ||
      normalizeIndianPhone(fallbackPhone) ||
      undefined;
    const validWhatsapp =
      normalizeIndianPhone(eq.whatsappPhone) || validPhone;
    const resolvedImage = resolveListingImage(
      eq.imageUrl,
      "equipment",
      cat,
      eq.name
    );

    return {
      id: eq.id,
      name: eq.name,
      category: cat,
      image: resolvedImage.src || "/images/listings/tractor.svg",
      images: resolvedImage.src ? [resolvedImage.src] : undefined,
      isIllustrativeImage: resolvedImage.isIllustrative,
      brand: eq.brand || (eq.specifications?.model ? eq.name.split(" ")[0] : undefined),
      model: eq.model || eq.specifications?.model,
      horsepowerOrCapacity:
        eq.specifications?.hp || eq.specifications?.capacity || undefined,
      condition: eq.condition || "Owner Listed",
      suitableWork: eq.description || undefined,
      dailyRate: eq.dailyRate || eq.pricePerHour * 8,
      hourlyRate: eq.pricePerHour,
      owner: eq.ownerName || "Equipment Provider",
      location:
        [resolvedVillage, resolvedMandal, resolvedDistrict, resolvedState]
          .filter(Boolean)
          .join(", ") || eq.location,
      state: resolvedState,
      district: resolvedDistrict,
      mandal: resolvedMandal,
      village: resolvedVillage,
      available:
        (eq.status ?? (eq.isAvailable ? "active" : "inactive")) === "active",
      operatorIncluded: eq.operatorIncluded ?? true,
      fuelIncluded: eq.fuelIncluded ?? false,
      transportationIncluded: eq.transportIncluded ?? false,
      description: eq.description || eq.name,
      specs: (eq.specifications as Record<string, string>) || {},
      contactPhone: validPhone,
      whatsappPhone: validWhatsapp,
      lastUpdated: "2026-10-04",
      isSample: Boolean(eq.isSample),
    };
  }

  private getAllCombinedEquipment(): EquipmentItem[] {
    const sampleItems = DEV_SAMPLES_ENABLED ? [...SAMPLE_EQUIPMENT] : [];
    try {
      const sellerState = useSellerStore.getState();
      const sellerEquipment = sellerState?.equipment || [];
      const fallbackPhone = sellerState?.onboardingData?.mobile;

      const activeSellerEq = sellerEquipment.filter(
        (e) =>
          (e.status ?? (e.isAvailable ? "active" : "inactive")) === "active" &&
          (!e.isSample || DEV_SAMPLES_ENABLED)
      );
      const mapped = activeSellerEq.map((e) =>
        this.mapSellerEquipmentToDiscovery(e, fallbackPhone)
      );
      const mappedIds = new Set(mapped.map((m) => m.id));
      const uniqueSamples = sampleItems.filter((i) => !mappedIds.has(i.id));
      return [...mapped, ...uniqueSamples];
    } catch {
      return sampleItems;
    }
  }

  async getEquipment(
    category: EquipmentCategory = "all",
    search: string = "",
    location?: LocationFilterCriteria,
    userCoords?: GeoCoordinates | null
  ): Promise<EquipmentItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 60));

    let items = this.getAllCombinedEquipment();

    if (category !== "all") {
      items = items.filter((item) => item.category === category);
    }

    if (location) {
      items = filterByLocation(items, location);
    }

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.owner.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          (item.district || "").toLowerCase().includes(q) ||
          (item.mandal || "").toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.suitableWork || "").toLowerCase().includes(q)
      );
    }

    return sortByProximity(items, userCoords || null);
  }

  async getEquipmentById(id: string): Promise<EquipmentItem | null> {
    await new Promise((resolve) => setTimeout(resolve, 40));
    const items = this.getAllCombinedEquipment();
    return items.find((item) => item.id === id) || null;
  }
}

export const marketplaceService = new MarketplaceService();
export default marketplaceService;
