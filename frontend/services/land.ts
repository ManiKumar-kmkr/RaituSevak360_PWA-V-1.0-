import { LandPlot, SoilType } from "@/types/land";
import {
  LocationFilterCriteria,
  GeoCoordinates,
  filterByLocation,
  sortByProximity,
} from "@/lib/locations";
import { DEV_SAMPLES_ENABLED } from "@/services/marketplace";
import { useCartStore } from "@/store/cart-store";

export const SAMPLE_LAND_PLOTS: LandPlot[] = [
  {
    id: "lnd-01",
    title: "Sample Irrigated Black Soil Plot",
    location: "Tenali, Guntur, Andhra Pradesh",
    village: "Tenali Rural",
    mandal: "Tenali",
    district: "Guntur",
    state: "Andhra Pradesh",
    coordinates: { lat: 16.2428, lng: 80.6442 },
    acreage: 5.5,
    soilType: "black_cotton",
    soilTypeName: "Black Cotton Soil (Regur)",
    irrigation: "Canal channel + borewell supply",
    suitableCrops: ["Paddy", "Cotton", "Chilli", "Maize"],
    pricePerAcrePerYear: 32000,
    pricePerSeason: 16000,
    roadAccess: "All-weather gravel road, tractor accessible",
    leaseTerms: "1 to 3 Year Lease (confirm terms directly with owner)",
    waterSource: "Canal flow & electric pump",
    fenced: true,
    description:
      "Sample listing for black cotton agricultural plot near Tenali suitable for seasonal crops.",
    ownerName: "Sample Landowner (Tenali)",
    contactConsent: false,
    availability: "available",
    lastUpdated: "2026-12-10",
    isSample: true,
  },
  {
    id: "lnd-02",
    title: "Sample Red Sandy Loam Farmland",
    location: "Wardhannapet, Warangal, Telangana",
    village: "Wardhannapet",
    mandal: "Wardhannapet",
    district: "Warangal",
    state: "Telangana",
    coordinates: { lat: 17.7811, lng: 79.5698 },
    acreage: 8.0,
    soilType: "red_loam",
    soilTypeName: "Red Sandy Loam",
    irrigation: "Borewells with drip lines",
    suitableCrops: ["Chilli", "Cotton", "Groundnut", "Vegetables"],
    pricePerAcrePerYear: 28000,
    pricePerSeason: 14000,
    roadAccess: "Highway frontage • lorry and tractor access",
    leaseTerms: "Seasonal or annual lease discussed directly",
    waterSource: "Agricultural borewells",
    fenced: true,
    description:
      "Sample listing showing red sandy loam acreage in Warangal district with drip lines.",
    ownerName: "Sample Landowner (Warangal)",
    contactConsent: false,
    availability: "available",
    lastUpdated: "2026-12-10",
    isSample: true,
  },
  {
    id: "lnd-03",
    title: "Sample Alluvial River Basin Plot",
    location: "Vijayawada Rural, Krishna, Andhra Pradesh",
    village: "Vijayawada Rural",
    mandal: "Vijayawada Rural",
    district: "Krishna",
    state: "Andhra Pradesh",
    coordinates: { lat: 16.5193, lng: 80.6305 },
    acreage: 3.2,
    soilType: "alluvial",
    soilTypeName: "Alluvial Clay Loam",
    irrigation: "Lift irrigation channel access",
    suitableCrops: ["Paddy", "Sugarcane", "Banana"],
    pricePerAcrePerYear: 38000,
    pricePerSeason: 19000,
    roadAccess: "Paved approach road with farm gate",
    leaseTerms: "Minimum 1 Year lease",
    waterSource: "Sub-channel irrigation",
    fenced: false,
    description:
      "Sample alluvial soil plot suitable for paddy, banana, and wet-land cultivation.",
    ownerName: "Sample Landowner (Krishna)",
    contactConsent: false,
    availability: "available",
    lastUpdated: "2026-12-10",
    isSample: true,
  },
  {
    id: "lnd-04",
    title: "Sample Horticulture & Millet Plot",
    location: "Parkal, Warangal, Telangana",
    village: "Parkal",
    mandal: "Parkal",
    district: "Warangal",
    state: "Telangana",
    coordinates: { lat: 18.198, lng: 79.701 },
    acreage: 12.0,
    soilType: "red_loam",
    soilTypeName: "Red Soil (Chalka)",
    irrigation: "Farm pond + drip system",
    suitableCrops: ["Vegetables", "Pulses", "Millets", "Horticulture"],
    pricePerAcrePerYear: 35000,
    pricePerSeason: 17500,
    roadAccess: "Paved approach road",
    leaseTerms: "Multi-season horticulture lease preferred",
    waterSource: "Farm rainwater pond & drip setup",
    fenced: true,
    description:
      "Sample red soil plot suited for vegetables, pulses, and millet cultivation.",
    ownerName: "Sample Landowner (Parkal)",
    contactConsent: false,
    availability: "available",
    lastUpdated: "2026-12-10",
    isSample: true,
  },
  {
    id: "lnd-05",
    title: "Sample Commercial Sandy Loam Plot",
    location: "Suryapet, Nalgonda, Telangana",
    village: "Suryapet",
    mandal: "Suryapet",
    district: "Nalgonda",
    state: "Telangana",
    coordinates: { lat: 17.1415, lng: 79.6236 },
    acreage: 4.0,
    soilType: "sandy_loam",
    soilTypeName: "Sandy Loam",
    irrigation: "Dedicated agricultural borewell",
    suitableCrops: ["Groundnut", "Castor", "Green Gram", "Maize"],
    pricePerAcrePerYear: 22000,
    pricePerSeason: 11000,
    roadAccess: "Farm bund track • tractor accessible",
    leaseTerms: "Seasonal lease (Kharif or Rabi)",
    waterSource: "Electric borewell",
    fenced: false,
    description:
      "Sample sandy loam plot suitable for Kharif or Rabi groundnut and pulses.",
    ownerName: "Sample Landowner (Nalgonda)",
    contactConsent: false,
    availability: "available",
    lastUpdated: "2026-12-10",
    isSample: true,
  },
  {
    id: "lnd-06",
    title: "Sample Canal-Fed Heavy Clay Plot",
    location: "Miryalaguda, Nalgonda, Telangana",
    village: "Miryalaguda",
    mandal: "Miryalaguda",
    district: "Nalgonda",
    state: "Telangana",
    coordinates: { lat: 16.8739, lng: 79.5665 },
    acreage: 6.5,
    soilType: "clay",
    soilTypeName: "Heavy Clay Soil",
    irrigation: "Canal feeder channel",
    suitableCrops: ["Paddy", "Sugarcane"],
    pricePerAcrePerYear: 30000,
    pricePerSeason: 15000,
    roadAccess: "Canal bund road",
    leaseTerms: "Annual renewable lease",
    waterSource: "Canal sluice gate",
    fenced: false,
    description:
      "Sample canal-fed heavy clay farmland suitable for paddy and sugarcane.",
    ownerName: "Sample Landowner (Miryalaguda)",
    contactConsent: false,
    availability: "available",
    lastUpdated: "2026-12-10",
    isSample: true,
  },
];

function getCombinedLandPlots(userListings?: LandPlot[]): LandPlot[] {
  const sampleItems = DEV_SAMPLES_ENABLED ? [...SAMPLE_LAND_PLOTS] : [];
  let storeListings = userListings;
  if (!storeListings) {
    try {
      storeListings = useCartStore.getState()?.myLandListings || [];
    } catch {
      storeListings = [];
    }
  }

  const activeUserListings = (storeListings || []).filter(
    (l) => l.isActive !== false
  );
  const userIds = new Set(activeUserListings.map((l) => l.id));
  return [...activeUserListings, ...sampleItems.filter((l) => !userIds.has(l.id))];
}

export const landService = {
  getLandListings: async (filters?: {
    soilType?: SoilType;
    search?: string;
    maxPrice?: number;
    location?: LocationFilterCriteria;
    userCoords?: GeoCoordinates | null;
    userListings?: LandPlot[];
  }): Promise<LandPlot[]> => {
    let result = getCombinedLandPlots(filters?.userListings);

    if (filters?.soilType && filters.soilType !== "all") {
      result = result.filter((l) => l.soilType === filters.soilType);
    }

    if (filters?.location) {
      result = filterByLocation(result, filters.location);
    }

    if (filters?.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      result = result.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.location.toLowerCase().includes(q) ||
          (l.village || "").toLowerCase().includes(q) ||
          l.mandal.toLowerCase().includes(q) ||
          l.district.toLowerCase().includes(q) ||
          l.soilTypeName.toLowerCase().includes(q) ||
          l.suitableCrops.some((c) => c.toLowerCase().includes(q))
      );
    }

    if (typeof filters?.maxPrice === "number") {
      result = result.filter((l) => l.pricePerAcrePerYear <= filters.maxPrice!);
    }

    return sortByProximity(result, filters?.userCoords || null);
  },

  getLandById: async (
    id: string,
    userListings?: LandPlot[]
  ): Promise<LandPlot | undefined> => {
    const combined = getCombinedLandPlots(userListings);
    return combined.find((l) => l.id === id);
  },
};
