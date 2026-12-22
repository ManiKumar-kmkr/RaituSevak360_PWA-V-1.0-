"use client";

import React from "react";
import { Check } from "lucide-react";

interface LanguageCardProps {
  code: string;
  nativeName: string;
  englishLabel: string;
  isSelected: boolean;
  onSelect: (code: string) => void;
}

export default function LanguageCard({
  code,
  nativeName,
  englishLabel,
  isSelected,
  onSelect,
}: LanguageCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(code)}
      className={`
        relative flex flex-col items-center justify-center
        rounded-2xl p-4 text-center transition duration-150
        shadow-sm outline-none active:scale-[0.98]
        ${
          isSelected
            ? "border-2 border-[#14532D] bg-[#ECFDF3] text-[#14532D] ring-2 ring-[#16A34A]/15"
            : "border border-[#DCE8DA] bg-[#F8FAF5] text-[#0F291A] hover:border-[#16A34A]/50 hover:bg-white"
        }
      `}
      aria-pressed={isSelected}
    >
      {/* Top right radio / check indicator */}
      <div className="absolute right-3 top-3">
        <div
          className={`
            flex h-5 w-5 items-center justify-center rounded-full transition
            ${
              isSelected
                ? "bg-[#14532D] text-white"
                : "border border-[#BDD3BE] bg-white"
            }
          `}
        >
          {isSelected && <Check size={12} strokeWidth={3} />}
        </div>
      </div>

      {/* Language Native Name */}
      <span className="text-base font-bold sm:text-lg tracking-tight">
        {nativeName}
      </span>

      {/* English Label Subtext */}
      <span
        className={`mt-1 text-xs font-medium ${
          isSelected ? "text-[#14532D]" : "text-[#5C7365]"
        }`}
      >
        {englishLabel}
      </span>
    </button>
  );
}
