"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Sprout } from "lucide-react";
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
    <AuthPageLayout>
      <div className="my-auto rounded-3xl border border-[#DCE7D6] bg-white p-6 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A]">
          <Sprout size={26} strokeWidth={2.2} />
        </div>

        {error ? (
          <>
            <h1 className="text-lg font-bold text-[#174D25]">
              {t("googleAuth.failedTitle")}
            </h1>
            <div className="mt-4 text-left">
              <ErrorMessage message={error} />
            </div>
            <Link
              href="/login"
              className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#24833A] px-4 text-sm font-semibold text-white transition hover:bg-[#1D7031]"
            >
              {t("googleAuth.backToLogin")}
            </Link>
          </>
        ) : (
          <>
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-[#24833A] border-t-transparent" />
            <h1 className="text-base font-bold text-[#174D25]">
              {t("googleAuth.completingTitle")}
            </h1>
            <p className="mt-1 text-xs font-medium text-gray-500">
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
        <div className="flex min-h-screen items-center justify-center bg-[#F4F8EE]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#24833A] border-t-transparent" />
        </div>
      }
    >
      <GoogleCallbackContent />
    </Suspense>
  );
}
