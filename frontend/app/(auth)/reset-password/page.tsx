"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Lock } from "lucide-react";
import { resetPasswordSchema, ResetPasswordValues } from "@/validations";
import { useTranslation } from "@/hooks/useTranslation";
import authService from "@/services/auth";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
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
    <AuthPageLayout
      topBackHref="/login"
      topBackLabel={t("auth.backToLogin")}
    >
      <div className="mb-5 flex flex-col items-center text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF3] text-[#14532D] ring-1 ring-[#DCE8DA]">
          <Lock size={22} />
        </div>
        <h1 className="text-[1.45rem] font-extrabold tracking-[-0.02em] text-[#14532D]">
          {t("resetPassword.title")}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-[#3E5647]">
          {t("resetPassword.subtitle")}
        </p>
      </div>

      <ErrorMessage message={apiError} onDismiss={() => setApiError(null)} />

      {successMessage ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-2.5 rounded-xl border border-[#BDD3BE] bg-[#ECFDF3] p-3.5 text-xs font-medium text-[#14532D]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
            <span>{successMessage}</span>
          </div>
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
          <PasswordInput
            id="password"
            label={t("resetPassword.newPasswordLabel")}
            placeholder={t("register.passwordPlaceholder")}
            autoComplete="new-password"
            value={passwordValue}
            {...register("password")}
            error={
              errors.password ? t("register.errors.passwordLength") : undefined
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
                ? errors.confirmPassword.message === "Passwords do not match"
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
    </AuthPageLayout>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#14532D]">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
