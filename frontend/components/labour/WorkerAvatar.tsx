"use client";

import React from "react";
import { Users } from "lucide-react";

interface WorkerAvatarProps {
  name: string;
  avatarText?: string;
  photoUrl?: string;
  photoConsent?: boolean;
  crewSize?: number;
  size?: "sm" | "md" | "lg";
}

export default function WorkerAvatar({
  name,
  avatarText,
  photoUrl,
  photoConsent = false,
  crewSize,
  size = "md",
}: WorkerAvatarProps) {
  const initials =
    avatarText ||
    name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const sizeClasses = {
    sm: "h-10 w-10 text-xs",
    md: "h-12 w-12 text-sm",
    lg: "h-16 w-16 text-base",
  };

  const showPhoto = Boolean(photoConsent && photoUrl && photoUrl.startsWith("https://"));

  return (
    <div className="relative inline-flex flex-shrink-0">
      <div
        className={`flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#E4F0DD] to-[#cbe4bf] font-extrabold text-[#174D25] shadow-xs ${sizeClasses[size]}`}
      >
        {showPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoUrl} alt={name} className="h-full w-full object-cover" />
        ) : (
          <span>{initials}</span>
        )}
      </div>

      {crewSize && crewSize > 1 && (
        <span
          className="absolute -top-1 -right-1 flex items-center gap-0.5 rounded-full bg-[#174D25] px-1.5 py-0.2 text-[9px] font-bold text-white shadow-xs ring-1 ring-white"
          title={`Group of ${crewSize} workers`}
        >
          <Users size={9} />
          <span>{crewSize}</span>
        </span>
      )}
    </div>
  );
}
