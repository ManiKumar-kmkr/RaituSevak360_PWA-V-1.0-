"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { resetPasswordSchema, ResetPasswordValues } from "@/validations";
import { useTranslation } from "@/hooks/useTranslation";
import authService from "@/services/auth";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import AuthHeader from "@/components/auth/AuthHeader";
import PasswordInput from "@/components/auth/PasswordInput";
import PrimaryButton from "@/components/auth/PrimaryButton";
import ErrorMessage from "@/components/auth/ErrorMessage";

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const token = searchParams.get("token") || "";

  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
    mode: "onBlur",
  });

  const passwordValue = watch("password");
  const confirmPasswordValue = watch("confirmPassword");

  const onSubmit = async (data: ResetPasswordValues) => {
    if (!token) {
      setApiError(t("resetPassword.missingToken"));
      return;
    }

    setApiError(null);
    setIsLoading(true);
    try {
      const res = await authService.resetPassword(token, data.password);
      setSuccessMessage(res.message);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : t("login.errors.serverError");
      setApiError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthPageLayout>
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <AuthHeader
            title={t("resetPassword.title")}
            subtitle={t("resetPassword.subtitle")}
            showBack={true}
            backHref="/login"
            showBrand={true}
            brandText={t("common.appName")}
          />

          <div className="rounded-3xl border border-[#DCE7D6] bg-white p-6 shadow-sm">
            <ErrorMessage
              message={apiError}
              onDismiss={() => setApiError(null)}
            />

            {successMessage ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#24833A]" />
                  <span>{successMessage}</span>
                </div>
                <Link
                  href="/login"
                  className="flex h-11 w-full items-center justify-center rounded-xl bg-[#24833A] text-sm font-semibold text-white transition hover:bg-[#1D7031]"
                >
                  {t("forgotPassword.backToSignIn")}
                </Link>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-4"
                noValidate
              >
                <PasswordInput
                  id="password"
                  label={t("resetPassword.newPasswordLabel")}
                  placeholder={t("register.passwordPlaceholder")}
                  autoComplete="new-password"
                  value={passwordValue}
                  {...register("password")}
                  error={
                    errors.password
                      ? t("register.errors.passwordLength")
                      : undefined
                  }
                />

                <PasswordInput
                  id="confirmPassword"
                  label={t("register.confirmPasswordLabel")}
                  placeholder={t("register.confirmPasswordPlaceholder")}
                  autoComplete="new-password"
                  value={confirmPasswordValue}
                  {...register("confirmPassword")}
                  error={
                    errors.confirmPassword
                      ? errors.confirmPassword.message ===
                        "Passwords do not match"
                        ? t("register.errors.confirmPasswordMismatch")
                        : t("register.errors.confirmPasswordRequired")
                      : undefined
                  }
                />

                <PrimaryButton
                  type="submit"
                  isLoading={isLoading}
                  loadingText={t("common.loading")}
                >
                  {t("resetPassword.submitButton")}
                </PrimaryButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </AuthPageLayout>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F8EE]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#24833A] border-t-transparent" />
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
