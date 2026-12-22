import { LabourWorker, LabourWorkType } from "@/types/labour";
import {
  LocationFilterCriteria,
  GeoCoordinates,
  filterByLocation,
  sortByProximity,
} from "@/lib/locations";
import { DEV_SAMPLES_ENABLED } from "@/services/marketplace";

export const SAMPLE_WORKERS: LabourWorker[] = [
  {
    id: "wrk-01",
    name: "Sample Harvest Crew (Tenali)",
    avatar: "HC",
    workerType: "crew",
    crewSize: 8,
    workTypes: ["harvesting", "sowing", "general"],
    specialization: "Paddy & Cotton Harvesting Crew",
    skills: ["Sickle Harvesting", "Threshing", "Transplanting", "Crop Bundling"],
    experienceYears: 8,
    dailyRate: 500,
    wageUnit: "per_day",
    location: "Tenali, Guntur, Andhra Pradesh",
    village: "Tenali",
    mandal: "Tenali",
    district: "Guntur",
    state: "Andhra Pradesh",
    preferredLocations: ["Tenali", "Ponnur", "Tadikonda"],
    coordinates: { lat: 16.2428, lng: 80.6442 },
    availability: "available",
    languages: ["Telugu"],
    bio: "Sample listing for an 8-member agricultural harvest group experienced in paddy cutting and bundling.",
    contactConsent: false,
    photoConsent: false,
    lastUpdated: "2026-12-10",
    isSample: true,
  },
  {
    id: "wrk-02",
    name: "Sample Crop Spraying Worker",
    avatar: "SW",
    workerType: "individual",
    workTypes: ["spraying"],
    specialization: "Knapsack & Power Sprayer Operator",
    skills: ["Power Sprayer", "Battery Backpack", "Protective Gear Handling"],
    experienceYears: 6,
    dailyRate: 550,
    wageUnit: "per_day",
    location: "Mangalagiri, Guntur, Andhra Pradesh",
    village: "Mangalagiri",
    mandal: "Mangalagiri",
    district: "Guntur",
    state: "Andhra Pradesh",
    preferredLocations: ["Mangalagiri", "Amaravati", "Tadikonda"],
    coordinates: { lat: 16.4307, lng: 80.5681 },
    availability: "available",
    languages: ["Telugu"],
    bio: "Sample listing for an experienced battery backpack and power sprayer field operator.",
    contactConsent: false,
    photoConsent: false,
    lastUpdated: "2026-12-09",
    isSample: true,
  },
  {
    id: "wrk-03",
    name: "Sample Nursery & Weeding Crew",
    avatar: "NW",
    workerType: "crew",
    crewSize: 12,
    workTypes: ["sowing", "weeding"],
    specialization: "Seedling Transplantation & Weeding Group",
    skills: ["Line Sowing", "Hand Weeding", "Paddy Nursery"],
    experienceYears: 11,
    dailyRate: 450,
    wageUnit: "per_day",
    location: "Wardhannapet, Warangal, Telangana",
    village: "Wardhannapet",
    mandal: "Wardhannapet",
    district: "Warangal",
    state: "Telangana",
    preferredLocations: ["Wardhannapet", "Narsampet", "Geesugonda"],
    coordinates: { lat: 17.7815, lng: 79.5892 },
    availability: "available",
    languages: ["Telugu"],
    bio: "Sample listing for a 12-worker sowing and field weeding group serving Warangal mandals.",
    contactConsent: false,
    photoConsent: false,
    lastUpdated: "2026-12-08",
    isSample: true,
  },
  {
    id: "wrk-04",
    name: "Sample General Farm Worker",
    avatar: "GF",
    workerType: "individual",
    workTypes: ["harvesting", "general"],
    specialization: "Cotton Picking & Field Work",
    skills: ["Cotton Picking", "Bund Repair", "Canal Cleaning"],
    experienceYears: 5,
    dailyRate: 420,
    wageUnit: "per_day",
    location: "Kazipet, Hanamkonda, Telangana",
    village: "Madikonda",
    mandal: "Kazipet",
    district: "Hanamkonda",
    state: "Telangana",
    preferredLocations: ["Kazipet", "Hanamkonda"],
    coordinates: { lat: 17.9784, lng: 79.5122 },
    availability: "available",
    languages: ["Telugu", "Hindi"],
    bio: "Sample listing for seasonal cotton harvesting and general farm field tasks.",
    contactConsent: false,
    photoConsent: false,
    lastUpdated: "2026-12-07",
    isSample: true,
  },
  {
    id: "wrk-05",
    name: "Sample Irrigation & Trench Worker",
    avatar: "IW",
    workerType: "individual",
    workTypes: ["general", "weeding"],
    specialization: "Irrigation Channels & Ridge Preparation",
    skills: ["Drip Maintenance", "Trench Digging", "Ridge Making"],
    experienceYears: 9,
    dailyRate: 500,
    wageUnit: "per_day",
    location: "Miryalaguda, Nalgonda, Telangana",
    village: "Miryalaguda",
    mandal: "Miryalaguda",
    district: "Nalgonda",
    state: "Telangana",
    preferredLocations: ["Miryalaguda", "Suryapet"],
    coordinates: { lat: 16.874, lng: 79.566 },
    availability: "unavailable",
    languages: ["Telugu"],
    bio: "Sample listing for canal outlet clearing and pre-sowing field preparation.",
    contactConsent: false,
    photoConsent: false,
    lastUpdated: "2026-12-05",
    isSample: true,
  },
  {
    id: "wrk-06",
    name: "Sample Chilli Harvest Collective",
    avatar: "CC",
    workerType: "crew",
    crewSize: 10,
    workTypes: ["harvesting", "weeding"],
    specialization: "Chilli & Vegetable Picking Group",
    skills: ["Chilli Picking", "Sorting", "Drying Yard Handling"],
    experienceYears: 7,
    dailyRate: 460,
    wageUnit: "per_day",
    location: "Khammam, Telangana",
    village: "Khammam Rural",
    mandal: "Khammam",
    district: "Khammam",
    state: "Telangana",
    preferredLocations: ["Khammam", "Madhira", "Wyra"],
    coordinates: { lat: 17.2473, lng: 80.1514 },
    availability: "available",
    languages: ["Telugu"],
    bio: "Sample listing for seasonal chilli plucking and post-harvest yard sorting.",
    contactConsent: false,
    photoConsent: false,
    lastUpdated: "2026-12-06",
    isSample: true,
  },
];

export const labourService = {
  getWorkers: async (filters?: {
    workType?: LabourWorkType;
    search?: string;
    availability?: string;
    location?: LocationFilterCriteria;
    userCoords?: GeoCoordinates | null;
    userProfile?: LabourWorker | null;
  }): Promise<LabourWorker[]> => {
    let result: LabourWorker[] = DEV_SAMPLES_ENABLED ? [...SAMPLE_WORKERS] : [];

    // Connect user-created active labour profile to discovery when discoverable
    if (filters?.userProfile && filters.userProfile.isActive !== false) {
      result = [
        filters.userProfile,
        ...result.filter((w) => w.id !== filters.userProfile!.id),
      ];
    }

    if (filters?.workType && filters.workType !== "all") {
      result = result.filter((w) => w.workTypes.includes(filters.workType!));
    }

    if (filters?.availability && filters.availability !== "all") {
      result = result.filter((w) => w.availability === filters.availability);
    }

    if (filters?.location) {
      result = filterByLocation(result, filters.location);
    }

    if (filters?.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      result = result.filter(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          w.specialization.toLowerCase().includes(q) ||
          w.location.toLowerCase().includes(q) ||
          w.district.toLowerCase().includes(q) ||
          w.mandal.toLowerCase().includes(q) ||
          w.skills.some((s) => s.toLowerCase().includes(q)) ||
          w.workTypes.some((wt) => wt.toLowerCase().includes(q))
      );
    }

    return sortByProximity(result, filters?.userCoords || null);
  },

  getWorkerById: async (
    id: string,
    userProfile?: LabourWorker | null
  ): Promise<LabourWorker | undefined> => {
    if (userProfile && userProfile.id === id) {
      return userProfile;
    }
    if (!DEV_SAMPLES_ENABLED) {
      return undefined;
    }
    return SAMPLE_WORKERS.find((w) => w.id === id);
  },
};
