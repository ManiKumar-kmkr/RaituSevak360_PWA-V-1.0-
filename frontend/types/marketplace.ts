import { GeoCoordinates } from "@/lib/locations";

export type ProductCategory =
  | "all"
  | "seeds"
  | "fertilizer"
  | "tools"
  | "pesticides"
  | "machinery";

export interface MarketplaceProduct {
  id: string;
  name: string;
  category: "seeds" | "fertilizer" | "tools" | "pesticides" | "machinery";
  image: string;
  images?: string[];
  price: number;
  unit: string;
  negotiable?: boolean;
  quantityAvailable?: string;
  stock: number;
  brandOrVariety?: string;
  seller: string;
  sellerLocation: string;
  state?: string;
  district?: string;
  mandal?: string;
  village?: string;
  coordinates?: GeoCoordinates;
  available?: boolean;
  deliveryArrangement?: string;
  description: string;
  specifications: Record<string, string>;
  contactPhone?: string;
  whatsappPhone?: string;
  lastUpdated?: string;
  isRegulated?: boolean;
  isIllustrativeImage?: boolean;
  isSample?: boolean;
}

export interface CartItem {
  product: MarketplaceProduct;
  quantity: number;
}

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  street: string;
  village: string;
  mandal: string;
  district: string;
  state: string;
  pincode: string;
}

export type PaymentMethodType = "upi" | "cod" | "card" | "kcc";

export interface MarketplaceOrder {
  id: string;
  items: CartItem[];
  itemsTotal: number;
  deliveryCharge: number;
  totalAmount: number;
  paymentMethod: PaymentMethodType;
  paymentMethodLabel: string;
  address: DeliveryAddress;
  status: "placed" | "packed" | "shipped" | "delivered";
  createdAt: string;
  estimatedDeliveryDate: string;
}

export type EquipmentCategory =
  | "all"
  | "tractor"
  | "harvester"
  | "sprayer"
  | "implement"
  | "other";

export interface EquipmentItem {
  id: string;
  name: string;
  category: "tractor" | "harvester" | "sprayer" | "implement" | "other";
  image: string;
  images?: string[];
  brand?: string;
  model?: string;
  horsepowerOrCapacity?: string;
  condition?: string;
  suitableWork?: string;
  hourlyRate?: number;
  dailyRate: number;
  perAcreRate?: number;
  owner: string;
  location: string;
  state?: string;
  district?: string;
  mandal?: string;
  village?: string;
  coordinates?: GeoCoordinates;
  available: boolean;
  operatorIncluded: boolean;
  fuelIncluded: boolean;
  transportationIncluded?: boolean;
  minimumRentalDuration?: string;
  description?: string;
  specs: Record<string, string>;
  contactPhone?: string;
  whatsappPhone?: string;
  lastUpdated?: string;
  isIllustrativeImage?: boolean;
  isSample?: boolean;
}

export interface EquipmentBooking {
  id: string;
  equipmentId: string;
  equipmentName: string;
  startDate: string;
  durationDays: number;
  durationHours?: number;
  totalEstimatedAmount: number;
  farmerName: string;
  contactMobile: string;
  farmLocation: string;
  status: "confirmed" | "completed" | "cancelled";
  createdAt: string;
}
