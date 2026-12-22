"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, KeyRound, Mail } from "lucide-react";
import { forgotPasswordSchema, ForgotPasswordValues } from "@/validations";
import { useTranslation } from "@/hooks/useTranslation";
import authService from "@/services/auth";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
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
    <AuthPageLayout
      topBackHref="/login"
      topBackLabel={t("auth.backToLogin")}
    >
      <div className="mb-5 flex flex-col items-center text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF3] text-[#14532D] ring-1 ring-[#DCE8DA]">
          <KeyRound size={22} />
        </div>
        <h1 className="text-[1.45rem] font-extrabold tracking-[-0.02em] text-[#14532D]">
          {t("forgotPassword.title")}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-[#3E5647]">
          {t("forgotPassword.subtitle")}
        </p>
      </div>

      <ErrorMessage message={apiError} onDismiss={() => setApiError(null)} />

      {successMessage ? (
        <div className="flex flex-col gap-3.5">
          <div className="flex items-start gap-2.5 rounded-xl border border-[#BDD3BE] bg-[#ECFDF3] p-3.5 text-xs font-medium text-[#14532D]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
            <span>{successMessage}</span>
          </div>

          {devResetToken && (
            <Link
              href={`/reset-password?token=${encodeURIComponent(devResetToken)}`}
              className="flex min-h-[46px] w-full items-center justify-center rounded-xl border-2 border-[#14532D] text-xs font-bold text-[#14532D] transition hover:bg-[#ECFDF3]"
            >
              {t("forgotPassword.openResetPage")}
            </Link>
          )}

          <Link
            href="/login"
            className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#14532D] text-sm font-bold text-white transition hover:bg-[#0F3F22]"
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
            leadingIcon={<Mail size={17} />}
            {...register("email")}
            error={errors.email ? t("register.errors.emailInvalid") : undefined}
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
    </AuthPageLayout>
  );
}
