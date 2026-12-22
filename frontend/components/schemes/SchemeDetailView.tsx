"use client";

import React from "react";
import {
  Building,
  Landmark,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  FileText,
  Phone,
  AlertCircle,
  AlertTriangle,
  Archive,
  Target,
} from "lucide-react";
import { GovernmentScheme } from "@/types/government-scheme";
import { useTranslation } from "@/hooks/useTranslation";
import BackButton from "@/components/ui/BackButton";

interface SchemeDetailViewProps {
  scheme: GovernmentScheme;
  onBack: () => void;
  showBackButton?: boolean;
}

export default function SchemeDetailView({
  scheme,
  onBack: _onBack,
  showBackButton = false,
}: SchemeDetailViewProps) {
  const { t, language } = useTranslation();
  const isTe = language === "te" && Boolean(scheme.localizedTe);
  const localized = isTe ? scheme.localizedTe! : null;

  const isCentral = scheme.governmentLevel === "central";
  const status = scheme.status;

  const displayName = localized?.name || scheme.name;
  const displayMinistry = localized?.ministry || scheme.ministry;
  const displayDepartment = localized?.department || scheme.department;
  const displayDescription = localized?.shortDescription || scheme.shortDescription;
  const displayStatusNote = localized?.statusNote || scheme.statusNote;
  const displayObjectives = localized?.detailedObjectives || scheme.detailedObjectives;
  const displayBenefitHeadline = localized?.benefitHeadline || scheme.benefit.headline;
  const displayBenefitDesc = localized?.benefitDescription || scheme.benefit.description;
  const displayBenefitAmount = localized?.amountOrSubsidy || scheme.benefit.amountOrSubsidy;
  const displayBenefitFreq = localized?.paymentFrequency || scheme.benefit.paymentFrequency;
  const displayBeneficiaries = localized?.targetBeneficiaries || scheme.eligibility.targetBeneficiaries;
  const displayLandReq = localized?.landholdingRequirement || scheme.eligibility.landholdingRequirement;
  const displayLocationState = localized?.locationState || scheme.eligibility.locationState;
  const displayExclusions = localized?.incomeOrExclusions || scheme.eligibility.incomeOrExclusions;
  const displayOtherConds = localized?.otherConditions || scheme.eligibility.otherConditions;
  const displayDocuments = localized?.documents || scheme.documents;
  const displayDeadline = localized?.applicationDeadline || scheme.importantDates.applicationDeadline;
  const displayPeriod = localized?.schemePeriod || scheme.importantDates.schemePeriod;
  const displayApplySummary = localized?.howToApplySummary || scheme.howToApply.summary;
  const displayApplySteps = localized?.howToApplySteps || scheme.howToApply.steps;
  const displayApplyNote = localized?.howToApplyNote || scheme.howToApply.note;

  const hasValidOfficialWebsite =
    Boolean(scheme.officialWebsite) && scheme.officialWebsite.startsWith("https://");

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 pb-28">
      {/* Top Navigation */}
      {showBackButton && (
        <div className="flex items-center justify-between">
          <BackButton
            onClick={_onBack}
            label={t("schemes.backToSchemes") || "Back to Schemes"}
          />
        </div>
      )}

      {/* Ministry, Classification & Title Header */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-col gap-3">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                isCentral
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "bg-emerald-50 text-[#174D25] border border-emerald-200"
              }`}
            >
              {isCentral ? <Building size={12} /> : <Landmark size={12} />}
              <span>
                {isCentral
                  ? t("schemes.centralScheme") || "Central Scheme"
                  : scheme.stateName
                  ? `${localized?.locationState || scheme.stateName} ${
                      t("schemes.stateTagSuffix") || "State"
                    }`
                  : t("schemes.stateScheme") || "State Scheme"}
              </span>
            </span>

            {status === "active" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#24833A] border border-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-[#24833A]" />
                <span>{t("schemes.activeScheme") || "Active"}</span>
              </span>
            ) : status === "closed" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-bold text-gray-700 border border-gray-300">
                <Archive size={11} />
                <span>{t("schemes.closedScheme") || "Closed"}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 border border-amber-200">
                <AlertTriangle size={11} />
                <span>{t("schemes.unverifiedScheme") || "Unverified"}</span>
              </span>
            )}

            <span className="inline-flex items-center rounded-full bg-gray-50 px-2.5 py-0.5 text-[11px] font-semibold text-gray-600 border border-gray-200">
              {scheme.categories.join(" • ")}
            </span>
          </div>

          {/* Department Hierarchy */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
              {displayMinistry}
            </p>
            {displayDepartment && (
              <p className="text-[11px] font-medium text-gray-400">
                {displayDepartment}
              </p>
            )}
          </div>

          {/* Scheme Name */}
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-tight">
            {displayName}
          </h1>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            {displayDescription}
          </p>

          {/* Status Notice Banner for Closed or Unverified Schemes */}
          {displayStatusNote && (
            <div
              className={`rounded-xl p-3.5 text-xs leading-relaxed flex items-start gap-2.5 border ${
                status === "closed"
                  ? "bg-gray-50 border-gray-200 text-gray-800"
                  : "bg-amber-50/80 border-amber-200 text-amber-900"
              }`}
            >
              <AlertTriangle size={16} className="shrink-0 mt-0.5" />
              <span>{displayStatusNote}</span>
            </div>
          )}

          {/* Source & Last Verified */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-[11px] text-gray-500">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#24833A]" />
              <span>
                {t("schemes.verifiedSource") || "Official Reference"}:{" "}
                <strong className="text-gray-700">{scheme.source.name}</strong>
              </span>
            </div>
            <span>
              {t("schemes.lastVerified") || "Last Verified"}:{" "}
              <strong className="text-gray-700">{scheme.lastVerified}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Detailed Objectives Section */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
        <h2 className="text-sm sm:text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
          <Target size={18} className="text-[#24833A]" />
          <span>{t("schemes.detailedObjectives") || "Detailed Objectives"}</span>
        </h2>

        <ul className="mt-3.5 space-y-2">
          {displayObjectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-700 leading-relaxed">
              <span className="h-1.5 w-1.5 rounded-full bg-[#24833A] mt-1.5 shrink-0" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Benefits Block */}
      <div className="rounded-2xl border border-[#24833A]/25 bg-gradient-to-br from-[#F4F9F2] to-[#E9F5E6] p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold text-[#174D25] uppercase tracking-wider">
              {t("schemes.financialBenefit") || "Benefits"}
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-[#174D25] mt-0.5">
              {displayBenefitHeadline}
            </h2>
          </div>
          <div className="self-start sm:self-auto rounded-xl bg-white px-3.5 py-1.5 border border-[#24833A]/20 shadow-2xs">
            <span className="text-sm sm:text-base font-black text-[#174D25]">
              {displayBenefitAmount}
            </span>
          </div>
        </div>

        <p className="mt-2.5 text-xs text-gray-700 leading-relaxed">
          {displayBenefitDesc}
        </p>

        <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#174D25]">
          <Clock size={13} />
          <span>
            {t("schemes.disbursementCycle") || "Schedule"}: {displayBenefitFreq}
          </span>
        </div>
      </div>

      {/* Eligibility Criteria */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
        <h2 className="text-sm sm:text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
          <CheckCircle2 size={18} className="text-[#24833A]" />
          <span>{t("schemes.eligibilityCriteria") || "Eligibility Criteria"}</span>
        </h2>

        <div className="mt-4 space-y-4">
          <div>
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide">
              {t("schemes.targetBeneficiariesLabel") || "Target Beneficiaries"}
            </h3>
            <ul className="mt-2 space-y-1.5">
              {displayBeneficiaries.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#24833A] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide">
              {t("schemes.landholdingLabel") || "Landholding / Activity Requirement"}
            </h3>
            <p className="mt-1 text-xs text-gray-700 leading-relaxed">
              {displayLandReq}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide">
              {t("schemes.territorialScopeLabel") || "State & Territorial Scope"}
            </h3>
            <p className="mt-1 text-xs text-gray-700 leading-relaxed">
              {displayLocationState}
            </p>
          </div>

          {displayExclusions.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide">
                {t("schemes.exclusionsLabel") || "Exclusions & Limitations"}
              </h3>
              <ul className="mt-2 space-y-1.5">
                {displayExclusions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {displayOtherConds.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wide">
                {t("schemes.mandatoryConditionsLabel") || "Operational Conditions"}
              </h3>
              <ul className="mt-2 space-y-1.5">
                {displayOtherConds.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-gray-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Required Documents */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
        <h2 className="text-sm sm:text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
          <FileText size={18} className="text-[#24833A]" />
          <span>{t("schemes.requiredDocuments") || "Required Documents"}</span>
        </h2>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {displayDocuments.map((doc, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-gray-100 bg-gray-50/70 p-3.5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-bold text-gray-900">{doc.name}</h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                      doc.mandatory
                        ? "bg-red-50 text-red-700 border border-red-200"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {doc.mandatory
                      ? t("schemes.mandatoryLabel") || "Mandatory"
                      : t("schemes.optionalLabel") || "Optional"}
                  </span>
                </div>
                {doc.description && (
                  <p className="mt-1 text-[11px] text-gray-500 leading-normal">
                    {doc.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule / Important Dates */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
        <h2 className="text-sm sm:text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
          <Calendar size={18} className="text-[#24833A]" />
          <span>{t("schemes.importantDates") || "Important Dates"}</span>
        </h2>

        <div className="mt-3.5 space-y-2 text-xs text-gray-700">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
            <span className="font-bold text-gray-900 sm:w-40">
              {t("schemes.enrollmentWindowLabel") || "Enrollment Window"}:
            </span>
            <span>{displayDeadline}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
            <span className="font-bold text-gray-900 sm:w-40">
              {t("schemes.schemePeriodLabel") || "Scheme Cycle"}:
            </span>
            <span>{displayPeriod}</span>
          </div>
        </div>
      </div>

      {/* Application Procedure Through Official Channels */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
        <h2 className="text-sm sm:text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
          <Landmark size={18} className="text-[#24833A]" />
          <span>{t("schemes.howToApply") || "Application Procedure via Official Channels"}</span>
        </h2>

        <div className="mt-4">
          <p className="text-xs text-gray-700 leading-relaxed font-medium">
            {displayApplySummary}
          </p>

          <ol className="mt-3 space-y-2">
            {displayApplySteps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 rounded-xl bg-gray-50 p-2.5 text-xs text-gray-800"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E4F0DD] text-[10px] font-bold text-[#174D25]">
                  {idx + 1}
                </span>
                <span className="leading-snug">{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-4 rounded-xl bg-amber-50/70 p-3.5 border border-amber-200/80 text-[11px] text-amber-900 leading-relaxed flex items-start gap-2">
            <AlertCircle size={15} className="text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span>
                {displayApplyNote ||
                  t("schemes.officialDisclaimer") ||
                  "RaituSevak360 provides scheme discovery information only; official procedures take place strictly through government offices and websites."}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Official Helpline */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs">
        <h2 className="text-sm sm:text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
          <Phone size={18} className="text-[#24833A]" />
          <span>{t("schemes.helpline") || "Official Helpline"}</span>
        </h2>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <a
              href={`tel:${scheme.helpline.number}`}
              className="text-base sm:text-lg font-black text-[#174D25] hover:underline"
            >
              {scheme.helpline.number}
            </a>
            <p className="text-xs text-gray-600 mt-0.5">{scheme.helpline.label}</p>
            {scheme.helpline.hours && (
              <p className="text-[11px] text-gray-400 mt-0.5">{scheme.helpline.hours}</p>
            )}
          </div>

          <a
            href={`tel:${scheme.helpline.number}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#24833A]/30 bg-[#E4F0DD] px-4 py-2 text-xs font-bold text-[#174D25] hover:bg-[#d6e9cd] transition"
          >
            <Phone size={13} />
            <span>{t("schemes.callHelpline") || "Call Helpline"}</span>
          </a>
        </div>
      </div>

      {/* Official Website Link Action */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-gray-900">
            {scheme.howToApply.portalName}
          </p>
          <p className="text-[11px] text-gray-500 break-all">
            {scheme.officialWebsite}
          </p>
        </div>

        {hasValidOfficialWebsite && (
          <a
            href={scheme.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#24833A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1e6e30] active:scale-95 transition shadow-sm shrink-0"
            aria-label={`${t("schemes.officialWebsite") || "Official Website"} - ${displayName}`}
          >
            <span>{t("schemes.officialWebsite") || "Official Website"}</span>
            <ExternalLink size={14} />
          </a>
        )}
      </div>

      {/* Non-Affiliation Legal Disclaimer */}
      <div className="rounded-2xl bg-gray-50 p-4 border border-gray-200 text-[11px] text-gray-500 leading-relaxed">
        <p>
          {t("schemes.officialDisclaimer") ||
            "RaituSevak360 is not affiliated with the Government of India or State Governments. RaituSevak360 provides scheme information for discovery only; verify official criteria and submit applications strictly through official government portals."}
        </p>
      </div>
    </div>
  );
}
