"use client";

import React from "react";
import { HelpCircle, Search, Eye, PhoneCall, LayoutGrid, ShieldCheck } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export default function HelpAndSupportPage() {
  const { t } = useTranslation();

  const steps = [
    {
      num: 1,
      icon: <LayoutGrid size={22} className="text-[#24833A]" />,
      title: t("profile.farmer.helpPage.step1Title") || "Select a service",
      desc:
        t("profile.farmer.helpPage.step1Desc") ||
        "Choose Market Prices, Marketplace, Farm Equipment, Farm Labour, Farm Land, or Government Schemes from the Home screen.",
    },
    {
      num: 2,
      icon: <Search size={22} className="text-[#24833A]" />,
      title: t("profile.farmer.helpPage.step2Title") || "Search for a listing",
      desc:
        t("profile.farmer.helpPage.step2Desc") ||
        "Use simple keywords or select your State, District, and Mandal to find relevant listings near your area.",
    },
    {
      num: 3,
      icon: <Eye size={22} className="text-[#24833A]" />,
      title: t("profile.farmer.helpPage.step3Title") || "View listing details",
      desc:
        t("profile.farmer.helpPage.step3Desc") ||
        "Tap View Details to inspect indicative prices, acreage or equipment specs, availability, and location.",
    },
    {
      num: 4,
      icon: <PhoneCall size={22} className="text-[#24833A]" />,
      title: t("profile.farmer.helpPage.step4Title") || "Contact the provider directly",
      desc:
        t("profile.farmer.helpPage.step4Desc") ||
        "Use Call Now or WhatsApp to speak directly with the owner, seller, or worker and confirm terms together.",
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 pb-36 md:pb-24">
      {/* Header */}
      <div className="flex items-center gap-3.5 rounded-3xl border border-gray-200 bg-white p-5 shadow-2xs">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A]">
          <HelpCircle size={26} strokeWidth={2.2} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            {t("profile.farmer.helpPage.title") || "Help & Support"}
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            {t("profile.farmer.helpPage.subtitle") ||
              "Simple guide to using RaituSevak360"}
          </p>
        </div>
      </div>

      {/* How to Use RaituSevak360 */}
      <section
        id="how-to-use"
        className="rounded-3xl border border-gray-200 bg-white p-5 shadow-2xs"
      >
        <h2 className="text-base font-bold text-gray-900 mb-4">
          {t("profile.farmer.helpPage.howToUseTitle") ||
            "How to Use RaituSevak360"}
        </h2>

        <div className="flex flex-col gap-3.5">
          {steps.map((step) => (
            <div
              key={step.num}
              className="flex items-start gap-3.5 rounded-2xl border border-gray-100 bg-[#F9FCF9] p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF7EE]">
                {step.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-gray-900">
                  {step.num}. {step.title}
                </h3>
                <p className="mt-1 text-xs text-gray-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Safe Direct-Contact Reminder */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#24833A]/20 bg-[#F4FBF5] p-4 text-xs text-[#174D25]">
        <ShieldCheck size={18} className="shrink-0 text-[#24833A] mt-0.5" />
        <p className="leading-relaxed">
          {t("profile.farmer.helpPage.safetyReminder") ||
            "RaituSevak360 connects farmers directly with owners and service providers and does not process online bookings or payments. Always confirm prices, availability, and documents directly with the provider."}
        </p>
      </div>
    </div>
  );
}
