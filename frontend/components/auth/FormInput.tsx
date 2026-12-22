"use client";

import React, { InputHTMLAttributes, ReactNode, forwardRef } from "react";

export interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leadingIcon?: ReactNode;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, helperText, leadingIcon, id, className = "", ...props }, ref) => {
    const inputId = id || props.name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-[14px] font-bold text-[#0F291A]"
          >
            {label}
          </label>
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
          `}
        >
          {leadingIcon && (
            <span className="mr-2.5 flex shrink-0 items-center text-[#5C7365]" aria-hidden="true">
              {leadingIcon}
            </span>
          )}
          <input
            id={inputId}
            ref={ref}
            className={`
              min-w-0 flex-1 bg-transparent text-[15px] text-[#0F291A] outline-none
              caret-[#16A34A] placeholder:text-[#5C7365]/70
              ${className}
            `}
            {...props}
          />
        </div>

        {error ? (
          <p className="mt-1 text-xs font-medium text-[#B91C1C]">{error}</p>
        ) : helperText ? (
          <p className="mt-1 text-xs text-[#5C7365]">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

FormInput.displayName = "FormInput";

export default FormInput;
