"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sprout } from "lucide-react";
import { loginSchema, LoginFormValues } from "@/validations";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import authService from "@/services/auth";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import AuthHeader from "@/components/auth/AuthHeader";
import MobileNumberInput from "@/components/auth/MobileNumberInput";
import PasswordInput from "@/components/auth/PasswordInput";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import PrimaryButton from "@/components/auth/PrimaryButton";
import ErrorMessage from "@/components/auth/ErrorMessage";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const errParam = searchParams.get("error");
    if (!errParam) return;
    if (errParam === "google_not_configured") {
      setApiError(t("login.errors.googleNotConfigured"));
    } else if (errParam === "google_cancelled") {
      setApiError(t("login.errors.googleCancelled"));
    } else {
      setApiError(errParam);
    }
  }, [searchParams, t]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      mobile: "",
      password: "",
    },
    mode: "onBlur",
  });

  const mobileValue = watch("mobile");
  const passwordValue = watch("password");

  const onSubmit = async (data: LoginFormValues) => {
    setApiError(null);
    setIsLoading(true);

    try {
      const response = await authService.loginUser({
        mobile: data.mobile.trim(),
        password: data.password,
      });

      if (response.user && response.token) {
        setAuth(response.user, response.token);
        if (!response.user.mobile) {
          router.push("/complete-profile");
        } else if (response.user.role) {
          router.push("/dashboard");
        } else {
          router.push("/role-selection");
        }
      } else {
        setApiError(t("login.errors.serverError"));
      }
    } catch (err: unknown) {
      const rawMsg = err instanceof Error ? err.message : "";
      if (rawMsg.toLowerCase().includes("google sign-in")) {
        setApiError(t("login.errors.googleOnlyAccount"));
      } else if (
        rawMsg.toLowerCase().includes("invalid mobile number or password") ||
        rawMsg.toLowerCase().includes("incorrect")
      ) {
        setApiError(t("login.errors.invalidCredentials"));
      } else if (rawMsg.toLowerCase().includes("10-digit")) {
        setApiError(t("login.errors.mobileRequired"));
      } else {
        setApiError(rawMsg || t("login.errors.serverError"));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthPageLayout>
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <AuthHeader
            title=""
            showBack={true}
            backHref="/welcome"
            showBrand={true}
            brandText={t("common.appName")}
          />

          <div className="rounded-3xl border border-[#DCE7D6] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex flex-col items-center text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A] shadow-xs">
                <Sprout size={26} strokeWidth={2.2} />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[#174D25]">
                {t("login.welcomeTitle")}
              </h1>
              <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
                {t("login.welcomeSubtitle")}
              </p>
            </div>

            <ErrorMessage
              message={apiError}
              onDismiss={() => setApiError(null)}
            />

            {/* Direct Mobile Number + Password Sign-In Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-4"
              noValidate
            >
              <MobileNumberInput
                id="mobile"
                label={t("login.mobileLabel")}
                placeholder={t("login.mobilePlaceholder")}
                value={mobileValue}
                onChange={(val) => {
                  setValue("mobile", val, { shouldValidate: true });
                }}
                error={
                  errors.mobile ? t("login.errors.mobileRequired") : undefined
                }
              />

              <PasswordInput
                id="password"
                label={t("login.passwordLabel")}
                placeholder={t("login.passwordPlaceholder")}
                autoComplete="current-password"
                value={passwordValue}
                {...register("password")}
                error={
                  errors.password
                    ? t("login.errors.passwordRequired")
                    : undefined
                }
              />

              <div className="flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#24833A] hover:underline"
                >
                  {t("login.forgotPassword")}
                </Link>
              </div>

              <PrimaryButton
                type="submit"
                isLoading={isLoading}
                loadingText={t("login.signingIn")}
              >
                {t("login.signInButton")}
              </PrimaryButton>
            </form>

            {/* OR Divider */}
            <div className="relative my-5 flex items-center justify-center">
              <div className="w-full border-t border-gray-200" />
              <span className="bg-white px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                {t("login.orDivider")}
              </span>
              <div className="w-full border-t border-gray-200" />
            </div>

            {/* Continue with Google (Real OAuth 2.0) */}
            <GoogleSignInButton
              label={t("login.continueWithGoogle")}
              onError={(msg) => setApiError(msg)}
            />
          </div>
        </div>

        {/* Bottom Registration Link */}
        <div className="mt-8 border-t border-[#DCE7D6] pt-5 text-center">
          <p className="text-xs font-medium text-gray-600 sm:text-sm">
            {t("login.noAccount")}{" "}
            <Link
              href="/register"
              className="font-bold text-[#24833A] hover:underline"
            >
              {t("login.createAccountLink")}
            </Link>
          </p>
        </div>
      </div>
    </AuthPageLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F8EE]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#24833A] border-t-transparent" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
