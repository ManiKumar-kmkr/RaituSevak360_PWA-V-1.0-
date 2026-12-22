"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { UsersRound, AlertCircle, ArrowLeft } from "lucide-react";
import { LabourWorker } from "@/types/labour";
import { labourService } from "@/services/labour";
import { useCartStore } from "@/store/cart-store";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import { formatListingLocation } from "@/lib/locations";
import ListingDetailsLayout, {
  SpecificationRow,
} from "@/components/discovery/ListingDetailsLayout";

export default function LabourDetailPage() {
  const { t } = useTranslation();
  const params = useParams();
  const workerId = params?.id as string;
  const currentUser = useAuthStore((state) => state.user);
  const storedWorkerProfile = useCartStore((state) => state.myWorkerProfile);

  const ownedProfile =
    storedWorkerProfile &&
    (!storedWorkerProfile.ownerUserId ||
      !currentUser?.id ||
      storedWorkerProfile.ownerUserId === currentUser.id)
      ? storedWorkerProfile
      : null;

  const [worker, setWorker] = useState<LabourWorker | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    if (workerId) {
      labourService
        .getWorkerById(workerId, ownedProfile)
        .then((found) => {
          if (isMounted) {
            setWorker(found || null);
            setIsLoading(false);
          }
        })
        .catch(() => {
          if (isMounted) setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
    return () => {
      isMounted = false;
    };
  }, [workerId, ownedProfile]);

  if (isLoading) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center py-24 text-center">
        <div className="h-9 w-9 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent" />
        <p className="mt-3 text-xs font-semibold text-gray-500">
          {t("labour.loading") || "Loading labour details..."}
        </p>
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <AlertCircle size={32} />
        </div>
        <h1 className="text-lg font-bold text-gray-900">
          {t("labour.notFoundTitle") || "Labour Listing Not Found"}
        </h1>
        <p className="text-xs text-gray-500 max-w-sm">
          {t("labour.notFoundDesc") ||
            "This worker or crew listing may no longer be active or available."}
        </p>
        <Link
          href="/dashboard/labour"
          className="inline-flex items-center gap-2 rounded-xl bg-[#24833A] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1e6e30]"
        >
          <ArrowLeft size={16} />
          <span>{t("labour.backToList") || "Back to Farm Labour"}</span>
        </Link>
      </div>
    );
  }

  const notProvided = t("discovery.notProvided") || "Not Provided";
  const isCrew =
    worker.workerType === "crew" || Boolean(worker.crewSize && worker.crewSize > 1);
  const count = isCrew ? Math.max(2, worker.crewSize || 2) : 1;
  const isAvailable = worker.availability === "available";

  const unitLabel =
    worker.wageUnit === "per_hour"
      ? t("discovery.hourUnit") || "hour"
      : worker.wageUnit === "per_acre"
      ? t("discovery.acreUnit") || "acre"
      : t("discovery.dayUnit") || "day";

  const crewTotal = worker.dailyRate * count;

  const specs: SpecificationRow[] = [
    {
      label: t("labour.detail.workerTypeLabel") || "Worker / Group Type",
      value: isCrew
        ? `${t("labour.groupCrewLabel") || "Crew"} (${count} ${
            t("labour.workersWord") || "workers"
          })`
        : t("labour.individualLabel") || "Individual Worker (1 person)",
    },
    {
      label: t("labour.detail.skillsLabel") || "Agricultural Skills",
      value:
        worker.skills && worker.skills.length > 0
          ? worker.skills.join(", ")
          : notProvided,
    },
    {
      label: t("labour.detail.experienceLabel") || "Experience",
      value:
        worker.experienceYears !== undefined
          ? `${worker.experienceYears} ${t("labour.yearsExpShort") || "years"}`
          : notProvided,
    },
    {
      label: t("labour.detail.preferredLocations") || "Preferred Working Locations",
      value:
        worker.preferredLocations && worker.preferredLocations.length > 0
          ? worker.preferredLocations.join(", ")
          : formatListingLocation(worker),
    },
    {
      label: t("labour.detail.expectedWageLabel") || "Expected Wage (Per Worker)",
      value: `₹${worker.dailyRate.toLocaleString("en-IN")} / ${unitLabel}`,
    },
    ...(isCrew
      ? [
          {
            label: t("labour.detail.estimatedCrewWageLabel") || "Total Crew Wage",
            value: `₹${crewTotal.toLocaleString("en-IN")} / ${unitLabel} (${count} ${
              t("labour.workersWord") || "workers"
            })`,
          },
        ]
      : []),
    {
      label: t("labour.detail.wageUnitLabel") || "Wage Unit",
      value:
        worker.wageUnit === "per_hour"
          ? t("labour.unitPerHour") || "Per Hour"
          : worker.wageUnit === "per_acre"
          ? t("labour.unitPerAcre") || "Per Acre"
          : t("labour.unitPerDay") || "Per Day",
    },
  ];

  const categoryLabel = isCrew
    ? `${t("labour.groupCrewLabel") || "Group"} (${count})`
    : t("labour.individualLabel") || "Individual";

  return (
    <ListingDetailsLayout
      backHref="/dashboard/labour"
      backLabel={t("labour.backToList") || "Back to Farm Labour"}
      title={worker.name}
      categoryLabel={categoryLabel}
      images={worker.photoConsent && worker.photoUrl ? [worker.photoUrl] : []}
      fallbackIcon={<UsersRound size={44} strokeWidth={2.2} />}
      priceDisplay={`₹${worker.dailyRate.toLocaleString("en-IN")}`}
      priceUnit={
        isCrew
          ? `/ ${t("labour.perWorkerPrefix") || "worker"} / ${unitLabel}`
          : `/ ${unitLabel}`
      }
      priceNote={
        isCrew
          ? `${t("labour.estimatedCrewWage") || "Crew total"}: ₹${crewTotal.toLocaleString(
              "en-IN"
            )} / ${unitLabel} (${count} ${t("labour.workersWord") || "workers"})`
          : t("labour.detail.indicativeWageNote") ||
            "Indicative expected wage — discuss work scope and exact terms directly"
      }
      availabilityLabel={
        isAvailable
          ? t("discovery.available") || "Available"
          : t("discovery.unavailable") || "Unavailable"
      }
      isAvailable={isAvailable}
      isSample={worker.isSample}
      locationText={formatListingLocation(worker)}
      providerName={worker.name}
      providerLabel={t("labour.detail.workerCrewLabel") || "Worker / Crew Lead"}
      lastUpdated={worker.lastUpdated || notProvided}
      specifications={specs}
      description={worker.bio || notProvided}
      safetyNotice={
        t("labour.detail.safetyNotice") ||
        "RaituSevak360 provides farm labour discovery only and does not process hiring contracts, wage payments, or background guarantees. Only adult (18+) labour services are supported."
      }
      contactPhone={worker.phone}
      whatsappPhone={worker.whatsappPhone}
      consentGranted={worker.contactConsent === true}
    />
  );
}
