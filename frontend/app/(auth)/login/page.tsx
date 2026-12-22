"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormValues } from "@/validations";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import authService from "@/services/auth";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import AuthTabs from "@/components/auth/AuthTabs";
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
    <AuthPageLayout
      topBackHref="/welcome"
      topBackLabel={t("auth.backToHome")}
    >
      <AuthTabs activeTab="signin" />

      <section role="tabpanel" aria-labelledby="login-heading">
        <div className="mb-5 text-center">
          <h1
            id="login-heading"
            className="text-[1.5rem] font-extrabold tracking-[-0.02em] text-[#14532D]"
          >
            {t("login.welcomeTitle")}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-[#3E5647]">
            {t("login.welcomeSubtitle")}
          </p>
        </div>

        <ErrorMessage
          message={apiError}
          onDismiss={() => setApiError(null)}
        />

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
            labelRight={
              <Link
                href="/forgot-password"
                className="text-[13px] font-bold text-[#16A34A] transition hover:text-[#14532D] hover:underline"
              >
                {t("login.forgotPassword")}
              </Link>
            }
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

          <PrimaryButton
            type="submit"
            className="mt-1"
            isLoading={isLoading}
            loadingText={t("login.signingIn")}
          >
            {t("login.signInButton")}
          </PrimaryButton>
        </form>

        {/* OR Divider */}
        <div
          className="my-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.06em] text-[#5C7365]"
          role="separator"
        >
          <span className="h-px flex-1 bg-[#DCE8DA]" />
          <span>{t("login.orDivider")}</span>
          <span className="h-px flex-1 bg-[#DCE8DA]" />
        </div>

        {/* Continue with Google (Real OAuth 2.0) */}
        <GoogleSignInButton
          label={t("login.continueWithGoogle")}
          onError={(msg) => setApiError(msg)}
        />

        {/* Bottom Switch Row */}
        <div className="mt-6 border-t border-[#DCE8DA] pt-4 text-center text-sm text-[#3E5647]">
          <span>{t("login.noAccount")} </span>
          <Link
            href="/register"
            className="font-bold text-[#14532D] transition hover:text-[#16A34A] hover:underline"
          >
            {t("login.createAccountLink")}
          </Link>
        </div>
      </section>
    </AuthPageLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#14532D]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
