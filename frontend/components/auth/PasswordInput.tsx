"use client";

import React, { useState, forwardRef } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  labelRight?: React.ReactNode;
  error?: string;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      id = "password",
      name = "password",
      value,
      onChange,
      label,
      labelRight,
      error,
      placeholder,
      autoComplete = "current-password",
      disabled = false,
      ...rest
    },
    ref
  ) => {
    const { t } = useTranslation();
    const effectiveLabel = label !== undefined ? label : t("login.passwordLabel");
    const effectivePlaceholder = placeholder !== undefined ? placeholder : t("login.passwordPlaceholder");
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className="w-full">
        {(effectiveLabel || labelRight) && (
          <div className="mb-1.5 flex items-center justify-between gap-2">
            {effectiveLabel ? (
              <label
                htmlFor={id}
                className="block text-[14px] font-bold text-[#0F291A]"
              >
                {effectiveLabel}
              </label>
            ) : (
              <span />
            )}
            {labelRight}
          </div>
        )}

        <div
          className={`
            flex min-h-[48px] w-full items-center rounded-xl border-[1.5px] bg-[#F8FAF5] px-3
            transition
            ${
              error
                ? "border-[#B91C1C] focus-within:border-[#B91C1C] focus-within:bg-white focus-within:ring-2 focus-within:ring-red-200"
                : "border-[#BDD3BE] focus-within:border-[#16A34A] focus-within:bg-white focus-within:ring-[3px] focus-within:ring-[#16A34A]/15"
            }
            ${disabled ? "bg-gray-100 opacity-70" : ""}
          `}
        >
          <Lock size={17} className="mr-2.5 shrink-0 text-[#5C7365]" aria-hidden="true" />
          <input
            id={id}
            name={name}
            ref={ref}
            type={showPassword ? "text" : "password"}
            autoComplete={autoComplete}
            disabled={disabled}
            value={value ?? ""}
            onChange={onChange}
            placeholder={effectivePlaceholder}
            {...rest}
            className="
              min-w-0 flex-1 bg-transparent text-[15px] text-[#0F291A] outline-none
              caret-[#16A34A] placeholder:text-[#5C7365]/70
            "
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="
              ml-1.5 flex h-9 w-9 shrink-0 items-center justify-center
              rounded-lg text-[#5C7365] transition hover:bg-[#ECFDF3] hover:text-[#14532D]
            "
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {error && (
          <p className="mt-1 text-xs text-red-600 font-medium">{error}</p>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
