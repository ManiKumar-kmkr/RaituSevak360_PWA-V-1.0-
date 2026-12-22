"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, MessageCircle, ChevronRight, AlertCircle } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import {
  buildTelUrl,
  buildWhatsAppUrl,
  formatIndianPhone,
  getDefaultInquiryMessage,
} from "@/lib/contact";

export interface ContactActionsProps {
  variant: "card" | "details";
  detailsHref?: string;
  listingTitle: string;
  contactPhone?: string | null;
  whatsappPhone?: string | null;
  consentGranted?: boolean;
  isSample?: boolean;
}

export default function ContactActions({
  variant,
  detailsHref,
  listingTitle,
  contactPhone,
  whatsappPhone,
  consentGranted = true,
  isSample = false,
}: ContactActionsProps) {
  const { t, language } = useTranslation();
  const [notice, setNotice] = useState<string | null>(null);

  const telUrl = buildTelUrl(contactPhone, { isSample, consentGranted });
  const effectiveWaPhone = whatsappPhone || contactPhone;
  const defaultEnquiry = getDefaultInquiryMessage(language, listingTitle);
  const [enquiryText, setEnquiryText] = useState(defaultEnquiry);

  React.useEffect(() => {
    setEnquiryText(getDefaultInquiryMessage(language, listingTitle));
  }, [language, listingTitle]);

  const waUrl = buildWhatsAppUrl(
    effectiveWaPhone,
    enquiryText,
    { isSample, consentGranted }
  );
  const formattedPhone = !isSample && consentGranted ? formatIndianPhone(contactPhone) : null;

  const showUnavailableMessage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSample) {
      setNotice(
        t("discovery.sampleContactDisabled") ||
          "Sample listing: external calling and WhatsApp are disabled."
      );
    } else if (!consentGranted) {
      setNotice(
        t("discovery.contactNotAuthorized") ||
          "Contact details were not shared by this provider."
      );
    } else {
      setNotice(
        t("discovery.contactUnavailableMsg") ||
          "Contact number is not available for this listing."
      );
    }
    setTimeout(() => setNotice(null), 3500);
  };

  if (variant === "card") {
    return (
      <div className="flex flex-col gap-2 w-full">
        <div className="grid grid-cols-2 gap-2 w-full">
          {detailsHref ? (
            <Link
              href={detailsHref}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#24833A]/30 bg-[#F4FBF5] px-3 py-2.5 text-xs font-bold text-[#174D25] hover:bg-[#E4F0DD] active:scale-95 transition min-h-[40px]"
              aria-label={`${t("discovery.viewDetails") || "View Details"} - ${listingTitle}`}
            >
              <span>{t("discovery.viewDetails") || "View Details"}</span>
              <ChevronRight size={14} />
            </Link>
          ) : (
            <span className="inline-flex items-center justify-center rounded-xl bg-gray-100 px-3 py-2.5 text-xs font-semibold text-gray-500">
              {t("discovery.viewDetails") || "View Details"}
            </span>
          )}

          {telUrl ? (
            <a
              href={telUrl}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#24833A] px-3 py-2.5 text-xs font-bold text-white shadow-2xs hover:bg-[#1e6e30] active:scale-95 transition min-h-[40px]"
              aria-label={`${t("discovery.callNow") || "Call Now"} - ${listingTitle}`}
            >
              <Phone size={14} />
              <span>{t("discovery.callNow") || "Call Now"}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={showUnavailableMessage}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-100 border border-gray-200 px-3 py-2.5 text-xs font-bold text-gray-500 hover:bg-gray-200/70 transition min-h-[40px] cursor-pointer"
              aria-label={`${t("discovery.contactUnavailable") || "Contact Unavailable"} - ${listingTitle}`}
            >
              <Phone size={14} />
              <span>
                {isSample
                  ? t("discovery.callNow") || "Call Now"
                  : t("discovery.contactUnavailable") || "Contact Unavailable"}
              </span>
            </button>
          )}
        </div>

        {notice && (
          <p className="flex items-center gap-1 text-[10px] font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
            <AlertCircle size={12} className="shrink-0" />
            <span>{notice}</span>
          </p>
        )}
      </div>
    );
  }

  // Details page prominent dual contact actions: Call Now & WhatsApp
  return (
    <div className="flex flex-col gap-2.5 w-full">
      {formattedPhone && (
        <p className="text-xs text-gray-600 font-medium">
          {t("discovery.authorizedContactLabel") || "Authorized Provider Contact"}:{" "}
          <span className="font-bold text-gray-900">{formattedPhone}</span>
        </p>
      )}

      {isSample && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-900">
          <AlertCircle size={15} className="shrink-0 mt-0.5 text-amber-700" />
          <span>
            {t("discovery.sampleContactDisabled") ||
              "Development sample listing: live calling and WhatsApp actions are disabled."}
          </span>
        </div>
      )}

      {!isSample && (!telUrl && !waUrl) && (
        <div className="flex items-start gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-xs text-gray-700">
          <AlertCircle size={15} className="shrink-0 mt-0.5 text-gray-500" />
          <span>
            {!consentGranted
              ? t("discovery.contactNotAuthorized") ||
                "Contact Unavailable: Provider has not consented to share contact details."
              : t("discovery.contactUnavailableMsg") ||
                "Contact Unavailable: No verified phone number provided."}
          </span>
        </div>
      )}

      {!isSample && consentGranted && effectiveWaPhone && waUrl && (
        <div className="flex flex-col gap-1.5 rounded-2xl border border-gray-200 bg-gray-50/70 p-3">
          <label
            htmlFor="whatsapp-enquiry-message"
            className="text-[11px] font-bold text-gray-600"
          >
            {t("discovery.whatsappEnquiryLabel") || "Editable WhatsApp Enquiry Message"}
          </label>
          <textarea
            id="whatsapp-enquiry-message"
            rows={2}
            value={enquiryText}
            onChange={(e) => setEnquiryText(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs text-gray-800 focus:border-[#24833A] focus:outline-none resize-none"
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
        {telUrl ? (
          <a
            href={telUrl}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#24833A] px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#1e6e30] active:scale-[0.99] transition min-h-[48px]"
            aria-label={`${t("discovery.callNow") || "Call Now"} - ${listingTitle}`}
          >
            <Phone size={18} />
            <span>{t("discovery.callNow") || "Call Now"}</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={showUnavailableMessage}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-100 border border-gray-200 px-5 py-3.5 text-sm font-bold text-gray-500 min-h-[48px] cursor-not-allowed"
            aria-disabled="true"
          >
            <Phone size={18} />
            <span>{t("discovery.contactUnavailable") || "Contact Unavailable"}</span>
          </button>
        )}

        {waUrl ? (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#24833A] bg-white px-5 py-3.5 text-sm font-bold text-[#174D25] shadow-2xs hover:bg-[#F4FBF5] active:scale-[0.99] transition min-h-[48px]"
            aria-label={`${t("discovery.whatsapp") || "WhatsApp"} - ${listingTitle}`}
          >
            <MessageCircle size={18} className="text-[#24833A]" />
            <span>{t("discovery.whatsapp") || "WhatsApp"}</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={showUnavailableMessage}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-100 border border-gray-200 px-5 py-3.5 text-sm font-bold text-gray-500 min-h-[48px] cursor-not-allowed"
            aria-disabled="true"
          >
            <MessageCircle size={18} />
            <span>{t("discovery.whatsappUnavailable") || "WhatsApp Unavailable"}</span>
          </button>
        )}
      </div>

      {notice && (
        <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
          {notice}
        </p>
      )}
    </div>
  );
}
