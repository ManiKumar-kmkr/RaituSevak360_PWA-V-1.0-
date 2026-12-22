"use client";

import React, { forwardRef } from "react";
import { Phone } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export interface MobileNumberInputProps {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
}

const MobileNumberInput = forwardRef<HTMLInputElement, MobileNumberInputProps>(
  (
    {
      id = "mobile",
      name = "mobile",
      value,
      onChange,
      label,
      error,
      placeholder,
      disabled = false,
    },
    ref
  ) => {
    const { t } = useTranslation();
    const effectiveLabel = label !== undefined ? label : t("login.mobileLabel");
    const effectivePlaceholder = placeholder !== undefined ? placeholder : t("login.mobilePlaceholder");

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/\D/g, "");
      if (raw.length <= 10) {
        onChange(raw);
      }
    };

    return (
      <div className="w-full">
        {effectiveLabel && (
          <label
            htmlFor={id}
            className="mb-1.5 block text-[14px] font-bold text-[#0F291A]"
          >
            {effectiveLabel}
          </label>
        )}

        <div
          className={`
            flex min-h-[48px] w-full overflow-hidden rounded-xl border-[1.5px] bg-[#F8FAF5]
            transition
            ${
              error
                ? "border-[#B91C1C] focus-within:border-[#B91C1C] focus-within:bg-white focus-within:ring-2 focus-within:ring-red-200"
                : "border-[#BDD3BE] focus-within:border-[#16A34A] focus-within:bg-white focus-within:ring-[3px] focus-within:ring-[#16A34A]/15"
            }
            ${disabled ? "bg-gray-100 opacity-70" : ""}
          `}
        >
          {/* Country Code Prefix matching demo .auth-country-prefix */}
          <div className="flex shrink-0 items-center gap-1.5 border-r border-[#DCE8DA] bg-[#ECFDF3] px-3 text-[15px] font-bold text-[#14532D]">
            <Phone size={14} className="text-[#14532D]" aria-hidden="true" />
            <span>+91</span>
          </div>

          {/* Number Input */}
          <input
            id={id}
            name={name}
            ref={ref}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={10}
            disabled={disabled}
            value={value}
            onChange={handleInputChange}
            placeholder={effectivePlaceholder}
            className="
              min-w-0 flex-1 bg-transparent px-3 text-[15px] text-[#0F291A] outline-none
              caret-[#16A34A] placeholder:text-[#5C7365]/70
            "
          />
        </div>

        <div className="mt-1 flex items-center justify-between">
          {error ? (
            <p className="text-xs text-red-600 font-medium">{error}</p>
          ) : (
            <span />
          )}
          <span className="text-[11px] text-gray-400">
            {t("common.digitsCount", { count: value.length })}
          </span>
        </div>
      </div>
    );
  }
);

MobileNumberInput.displayName = "MobileNumberInput";

export default MobileNumberInput;
