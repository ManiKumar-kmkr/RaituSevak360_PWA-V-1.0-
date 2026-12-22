import { GeoCoordinates } from "@/lib/locations";

export type LabourWorkType =
  | "all"
  | "harvesting"
  | "sowing"
  | "weeding"
  | "spraying"
  | "general";

export type WorkerAvailability = "available" | "busy" | "unavailable";
export type LabourWageUnit = "per_day" | "per_hour" | "per_acre";

export interface LabourWorker {
  id: string;
  name: string;
  avatar: string;
  photoUrl?: string;
  photoConsent?: boolean;
  workerType: "individual" | "crew";
  crewSize?: number;
  workTypes: LabourWorkType[];
  specialization: string;
  skills: string[];
  experienceYears?: number;
  dailyRate: number;
  hourlyRate?: number;
  wageUnit?: LabourWageUnit;
  location: string;
  village?: string;
  mandal: string;
  district: string;
  state?: string;
  preferredLocations?: string[];
  coordinates?: GeoCoordinates;
  availability: WorkerAvailability;
  languages: string[];
  isActive?: boolean;
  bio: string;
  phone?: string;
  whatsappPhone?: string;
  contactConsent?: boolean;
  isAdultConfirmed?: boolean;
  lastUpdated?: string;
  ownerUserId?: string;
  isMyProfile?: boolean;
  isSample?: boolean;
}

export interface LabourBooking {
  id: string;
  workerId: string;
  workerName: string;
  workerAvatar: string;
  workType: string;
  startDate: string;
  durationDays: number;
  dailyRate: number;
  totalAmount: number;
  farmLocation: string;
  farmerName: string;
  farmerPhone: string;
  specialNotes?: string;
  status: "confirmed" | "in_progress" | "completed" | "cancelled";
  createdAt: string;
}
