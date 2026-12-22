"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { completeProfileSchema, CompleteProfileValues } from "@/validations";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import authService from "@/services/auth";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import MobileNumberInput from "@/components/auth/MobileNumberInput";
import PrimaryButton from "@/components/auth/PrimaryButton";
import ErrorMessage from "@/components/auth/ErrorMessage";

export default function CompleteProfilePage() {
  const router = useRouter();
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setAuth = useAuthStore((state) => state.setAuth);

  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CompleteProfileValues>({
    resolver: zodResolver(completeProfileSchema),
    defaultValues: {
      mobile: user?.mobile || "",
    },
    mode: "onBlur",
  });

  const mobileValue = watch("mobile");

  useEffect(() => {
    if (!token && !isAuthenticated) {
      router.replace("/login");
      return;
    }
    if (user?.mobile) {
      router.replace(user.role ? "/dashboard" : "/role-selection");
    }
  }, [token, isAuthenticated, user, router]);

  const onSubmit = async (data: CompleteProfileValues) => {
    setApiError(null);
    setIsLoading(true);
    try {
      const response = await authService.completeProfile({
        mobile: data.mobile.trim(),
      });
      if (response.data) {
        setAuth(response.data, response.token || token || "");
        router.replace(response.data.role ? "/dashboard" : "/role-selection");
      } else {
        router.replace("/role-selection");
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
      <div className="mb-5 text-center">
        <h1 className="text-[1.45rem] font-extrabold tracking-[-0.02em] text-[#14532D]">
          {t("completeProfile.title")}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-[#3E5647]">
          {t("completeProfile.subtitle")}
        </p>
      </div>

      {user && (
        <div className="mb-4 rounded-xl border border-[#DCE8DA] bg-[#ECFDF3] px-3.5 py-2.5">
          <p className="text-xs font-bold text-[#14532D]">{user.name}</p>
          <p className="text-xs text-[#3E5647]">{user.email}</p>
        </div>
      )}

      <ErrorMessage message={apiError} onDismiss={() => setApiError(null)} />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <MobileNumberInput
          id="mobile"
          label={t("register.mobileLabel")}
          placeholder={t("register.mobilePlaceholder")}
          value={mobileValue}
          onChange={(val) => {
            setValue("mobile", val, { shouldValidate: true });
          }}
          error={
            errors.mobile ? t("register.errors.mobileInvalid") : undefined
          }
        />

        <p className="text-[11px] font-medium text-[#5C7365]">
          {t("completeProfile.mobileNote")}
        </p>

        <PrimaryButton
          type="submit"
          isLoading={isLoading}
          loadingText={t("common.loading")}
        >
          {t("completeProfile.continueButton")}
        </PrimaryButton>
      </form>
    </AuthPageLayout>
  );
}
