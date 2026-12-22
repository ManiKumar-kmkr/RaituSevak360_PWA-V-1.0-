import { GeoCoordinates } from "@/lib/locations";

export type SoilType =
  | "all"
  | "black_cotton"
  | "red_loam"
  | "alluvial"
  | "sandy_loam"
  | "clay";

export type IrrigationType =
  | "borewell"
  | "canal"
  | "drip"
  | "open_well"
  | "rainfed";

export interface LandPlot {
  id: string;
  title: string;
  location: string;
  village?: string;
  mandal: string;
  district: string;
  state: string;
  coordinates?: GeoCoordinates;
  acreage: number;
  soilType: SoilType;
  soilTypeName: string;
  irrigation: string;
  suitableCrops: string[];
  pricePerAcrePerYear: number;
  pricePerSeason?: number;
  roadAccess: string;
  leaseTerms: string;
  waterSource: string;
  fenced: boolean;
  description?: string;
  isActive?: boolean;
  ownerName: string;
  ownerPhone?: string;
  whatsappPhone?: string;
  contactConsent?: boolean;
  availability: "available" | "reserved" | "leased";
  image?: string;
  images?: string[];
  lastUpdated?: string;
  ownerUserId?: string;
  isMyListing?: boolean;
  isSample?: boolean;
}

export interface LandRentalRequest {
  id: string;
  landId: string;
  landTitle: string;
  landLocation: string;
  acreage: number;
  season: string;
  startDate: string;
  duration: string;
  intendedCrop: string;
  farmerName: string;
  farmerPhone: string;
  farmerNotes?: string;
  estimatedCost: number;
  status: "submitted" | "under_review" | "approved" | "rejected";
  createdAt: string;
}
