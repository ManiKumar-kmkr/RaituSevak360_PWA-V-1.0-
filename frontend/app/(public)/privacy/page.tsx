"use client";

import React from "react";
import Link from "next/link";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import { useTranslation } from "@/hooks/useTranslation";

export default function PrivacyPage() {
  const { t } = useTranslation();

  return (
    <AuthPageLayout
      maxWidthClass="max-w-[540px]"
      topBackHref="/register"
      topBackLabel={t("common.back")}
    >
      <h1 className="text-center text-xl font-extrabold text-[#14532D]">
        {t("register.privacyLink")}
      </h1>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#3E5647]">
        <p>
          RaituSevak360 collects your name, mobile number, email address, and
          selected role only to manage your account and support direct
          agricultural discovery features.
        </p>
        <p>
          Location access is optional and used only with your permission to
          display local weather and nearby agricultural listings. Passwords are
          stored using cryptographic hashing and are never kept in plain text.
        </p>
        <p>
          When you sign in with Google, RaituSevak360 verifies your Google
          account identity via OAuth and never stores your Google password.
        </p>
      </div>
      <div className="mt-6">
        <Link
          href="/register"
          className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#14532D] px-4 text-sm font-bold text-white transition hover:bg-[#0F3F22]"
        >
          {t("common.back")}
        </Link>
      </div>
    </AuthPageLayout>
  );
}
