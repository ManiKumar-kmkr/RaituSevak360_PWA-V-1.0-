"use client";

import React, { ReactNode } from "react";
import { UserRole } from "../../types";

interface RoleCardProps {
  id: UserRole;
  title: string;
  nativeTitle: string;
  description: string;
  icon: ReactNode;
  isSelected: boolean;
  onSelect: (id: UserRole) => void;
}

export default function RoleCard({
  id,
  title,
  nativeTitle,
  description,
  icon,
  isSelected,
  onSelect,
}: RoleCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`
        relative flex w-full items-start gap-3.5 rounded-2xl p-4 text-left
        transition duration-150 shadow-sm outline-none active:scale-[0.99]
        ${
          isSelected
            ? "border-2 border-[#14532D] bg-[#ECFDF3] ring-2 ring-[#16A34A]/15"
            : "border border-[#DCE8DA] bg-[#F8FAF5] hover:border-[#16A34A]/50 hover:bg-white"
        }
      `}
      aria-pressed={isSelected}
    >
      {/* Icon Badge */}
      <div
        className={`
          flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition
          ${
            isSelected
              ? "bg-[#DCFCE7] text-[#14532D]"
              : "bg-white text-[#3E5647] ring-1 ring-[#DCE8DA]"
          }
        `}
      >
        {icon}
      </div>

      {/* Role Title and Description */}
      <div className="flex-1 pr-6">
        <h3 className="text-sm font-bold text-[#0F291A] sm:text-base">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-snug text-[#3E5647]">
          {description}
        </p>
      </div>

      {/* Radio Indicator */}
      <div className="absolute right-4 top-4">
        <div
          className={`
            flex h-5 w-5 items-center justify-center rounded-full border-2 transition
            ${
              isSelected
                ? "border-[#14532D] bg-white"
                : "border-[#BDD3BE] bg-white"
            }
          `}
        >
          {isSelected && (
            <div className="h-2.5 w-2.5 rounded-full bg-[#14532D]" />
          )}
        </div>
      </div>
    </button>
  );
}
