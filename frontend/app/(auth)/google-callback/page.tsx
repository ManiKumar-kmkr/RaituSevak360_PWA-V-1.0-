"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import authService from "@/services/auth";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import ErrorMessage from "@/components/auth/ErrorMessage";

function GoogleCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get("code");
    const errParam = searchParams.get("error");

    if (errParam) {
      setError(errParam);
      return;
    }

    if (!code) {
      setError(t("googleAuth.missingCode"));
      return;
    }

    let cancelled = false;
    async function completeGoogleAuth() {
      try {
        const res = await authService.exchangeGoogleCode(code!);
        if (cancelled) return;
        if (res.user && res.token) {
          setAuth(res.user, res.token);
          if (!res.user.mobile) {
            router.replace("/complete-profile");
          } else if (!res.user.role) {
            router.replace("/role-selection");
          } else {
            router.replace("/dashboard");
          }
        } else {
          setError(t("login.errors.serverError"));
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg =
          err instanceof Error ? err.message : t("login.errors.serverError");
        setError(msg);
      }
    }

    completeGoogleAuth();
    return () => {
      cancelled = true;
    };
  }, [searchParams, router, setAuth, t]);

  return (
    <AuthPageLayout topBackHref="/login" topBackLabel={t("auth.backToLogin")}>
      <div className="py-2 text-center">
        {error ? (
          <>
            <h1 className="text-lg font-extrabold text-[#14532D]">
              {t("googleAuth.failedTitle")}
            </h1>
            <div className="mt-4 text-left">
              <ErrorMessage message={error} />
            </div>
            <Link
              href="/login"
              className="mt-2 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#14532D] px-4 text-sm font-bold text-white transition hover:bg-[#0F3F22]"
            >
              {t("googleAuth.backToLogin")}
            </Link>
          </>
        ) : (
          <>
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-[#14532D] border-t-transparent" />
            <h1 className="text-base font-extrabold text-[#14532D]">
              {t("googleAuth.completingTitle")}
            </h1>
            <p className="mt-1 text-xs font-medium text-[#3E5647]">
              {t("googleAuth.completingSubtitle")}
            </p>
          </>
        )}
      </div>
    </AuthPageLayout>
  );
}

export default function GoogleCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#14532D]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
        </div>
      }
    >
      <GoogleCallbackContent />
    </Suspense>
  );
}
