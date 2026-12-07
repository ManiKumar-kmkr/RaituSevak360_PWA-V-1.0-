"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { forgotPasswordSchema, ForgotPasswordValues } from "@/validations";
import { useTranslation } from "@/hooks/useTranslation";
import authService from "@/services/auth";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import AuthHeader from "@/components/auth/AuthHeader";
import FormInput from "@/components/auth/FormInput";
import PrimaryButton from "@/components/auth/PrimaryButton";
import ErrorMessage from "@/components/auth/ErrorMessage";

export default function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [devResetToken, setDevResetToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
    mode: "onBlur",
  });

  const onSubmit = async (data: ForgotPasswordValues) => {
    setApiError(null);
    setSuccessMessage(null);
    setDevResetToken(null);
    setIsLoading(true);

    try {
      const res = await authService.requestPasswordReset(data.email);
      setSuccessMessage(res.message);
      if (res.devResetToken) {
        setDevResetToken(res.devResetToken);
      }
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
            title={t("forgotPassword.title")}
            subtitle={t("forgotPassword.subtitle")}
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

                {devResetToken && (
                  <Link
                    href={`/reset-password?token=${encodeURIComponent(devResetToken)}`}
                    className="flex h-11 w-full items-center justify-center rounded-xl border border-[#24833A] text-xs font-bold text-[#24833A] transition hover:bg-[#EAF4E5]"
                  >
                    {t("forgotPassword.openResetPage")}
                  </Link>
                )}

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
                <FormInput
                  id="email"
                  type="email"
                  label={t("register.emailLabel")}
                  placeholder={t("register.emailPlaceholder")}
                  autoComplete="email"
                  {...register("email")}
                  error={
                    errors.email
                      ? t("register.errors.emailInvalid")
                      : undefined
                  }
                />

                <PrimaryButton
                  type="submit"
                  isLoading={isLoading}
                  loadingText={t("common.loading")}
                >
                  {t("forgotPassword.sendLinkButton")}
                </PrimaryButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </AuthPageLayout>
  );
}
