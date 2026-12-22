"use client";

import React from "react";
import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";

interface AuthTabsProps {
  activeTab: "signin" | "signup";
}

export default function AuthTabs({ activeTab }: AuthTabsProps) {
  const { t } = useTranslation();

  return (
    <div
      className="mb-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-[#DCE8DA] bg-[#F8FAF5] p-1.5"
      role="tablist"
      aria-label={t("auth.accountAccess")}
    >
      <Link
        href="/login"
        role="tab"
        aria-selected={activeTab === "signin"}
        className={`flex min-h-[42px] items-center justify-center rounded-xl text-sm font-bold transition ${
          activeTab === "signin"
            ? "bg-[#14532D] text-white shadow-sm"
            : "text-[#3E5647] hover:bg-[#DCFCE7]/50 hover:text-[#14532D]"
        }`}
      >
        {t("auth.signInTab")}
      </Link>
      <Link
        href="/register"
        role="tab"
        aria-selected={activeTab === "signup"}
        className={`flex min-h-[42px] items-center justify-center rounded-xl text-sm font-bold transition ${
          activeTab === "signup"
            ? "bg-[#14532D] text-white shadow-sm"
            : "text-[#3E5647] hover:bg-[#DCFCE7]/50 hover:text-[#14532D]"
        }`}
      >
        {t("auth.signUpTab")}
      </Link>
    </div>
  );
}
