"use client";

import React from "react";
import { UsersRound } from "lucide-react";
import { LabourWorker } from "@/types/labour";
import { useTranslation } from "@/hooks/useTranslation";
import ListingCard from "@/components/discovery/ListingCard";

interface LabourCardProps {
  worker: LabourWorker;
}

export default function LabourCard({ worker }: LabourCardProps) {
  const { t } = useTranslation();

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

  const categoryLabel = isCrew
    ? `${t("labour.groupCrewLabel") || "Group"} (${count} ${
        t("labour.workersWord") || "workers"
      })`
    : t("labour.individualLabel") || "Individual Worker";

  const priceDisplay = `₹${worker.dailyRate.toLocaleString("en-IN")}`;
  const priceUnit = isCrew
    ? `/ ${t("labour.perWorkerPrefix") || "worker"} / ${unitLabel}`
    : `/ ${unitLabel}`;

  const secondaryPriceLine = isCrew
    ? `${t("labour.estimatedCrewWage") || "Crew total"}: ₹${(
        worker.dailyRate * count
      ).toLocaleString("en-IN")} / ${unitLabel} (${count} ${
        t("labour.workersWord") || "workers"
      })`
    : worker.experienceYears
    ? `${worker.experienceYears}+ ${t("labour.yearsExpShort") || "yrs experience"}`
    : undefined;

  const skillsLine =
    worker.skills && worker.skills.length > 0
      ? worker.skills.slice(0, 3).join(" • ")
      : worker.specialization;

  const expMeta =
    worker.experienceYears !== undefined
      ? `${worker.experienceYears}+ ${t("labour.yrsShort") || "yrs"}`
      : undefined;

  return (
    <ListingCard
      title={worker.name}
      categoryLabel={categoryLabel}
      providerName={
        worker.isMyProfile
          ? `${worker.name} (${t("labour.yourListingTag") || "Your Listing"})`
          : worker.specialization
      }
      district={worker.district}
      mandal={worker.mandal}
      village={worker.village}
      priceDisplay={priceDisplay}
      priceUnit={priceUnit}
      secondaryPriceLine={secondaryPriceLine}
      availabilityLabel={
        isAvailable
          ? t("discovery.available") || "Available"
          : t("discovery.unavailable") || "Unavailable"
      }
      isAvailable={isAvailable}
      shortDescription={skillsLine}
      imageUrl={worker.photoConsent ? worker.photoUrl : undefined}
      fallbackIcon={<UsersRound size={32} strokeWidth={2.2} />}
      detailsHref={`/dashboard/labour/${worker.id}`}
      contactPhone={worker.phone}
      consentGranted={worker.contactConsent !== false}
      isSample={worker.isSample}
      metaLine={expMeta}
    />
  );
}
