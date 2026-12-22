"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, User } from "lucide-react";
import { registerSchema, RegisterFormValues } from "@/validations";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import authService from "@/services/auth";
import AuthPageLayout from "@/components/auth/AuthPageLayout";
import AuthTabs from "@/components/auth/AuthTabs";
import FormInput from "@/components/auth/FormInput";
import MobileNumberInput from "@/components/auth/MobileNumberInput";
import PasswordInput from "@/components/auth/PasswordInput";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";
import PrimaryButton from "@/components/auth/PrimaryButton";
import ErrorMessage from "@/components/auth/ErrorMessage";

function evaluatePasswordStrength(password: string): {
  score: number;
  level: "empty" | "weak" | "fair" | "good" | "strong";
} {
  if (!password) return { score: 0, level: "empty" };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 10) score += 1;

  const level =
    score <= 1 ? "weak" : score === 2 ? "fair" : score === 3 ? "good" : "strong";
  return { score, level };
}

export default function RegisterPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      mobile: "",
      email: "",
      password: "",
      confirmPassword: "",
      termsAccepted: false,
    },
    mode: "onBlur",
  });

  const mobileValue = watch("mobile");
  const passwordValue = watch("password");
  const confirmPasswordValue = watch("confirmPassword");
  const termsAccepted = watch("termsAccepted");

  const strength = useMemo(
    () => evaluatePasswordStrength(passwordValue),
    [passwordValue]
  );

  const passwordsMatch =
    Boolean(confirmPasswordValue) && passwordValue === confirmPasswordValue;

  const strengthText =
    strength.level === "weak"
      ? t("register.strengthWeak")
      : strength.level === "fair"
        ? t("register.strengthFair")
        : strength.level === "good"
          ? t("register.strengthGood")
          : strength.level === "strong"
            ? t("register.strengthStrong")
            : "";

  const strengthBarColor =
    strength.level === "weak"
      ? "bg-[#DC2626]"
      : strength.level === "fair"
        ? "bg-[#EAB308]"
        : strength.level === "good"
          ? "bg-[#22C55E]"
          : "bg-[#14532D]";

  const strengthTextColor =
    strength.level === "weak"
      ? "text-[#B91C1C]"
      : strength.level === "fair"
        ? "text-[#713F12]"
        : "text-[#14532D]";

  const onSubmit = async (data: RegisterFormValues) => {
    setApiError(null);
    setIsLoading(true);

    try {
      const response = await authService.registerUser({
        name: data.name.trim(),
        mobile: data.mobile.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password,
        confirmPassword: data.confirmPassword,
        termsAccepted: data.termsAccepted,
      });

      if (response.user && response.token) {
        setAuth(response.user, response.token);
        if (response.user.role) {
          router.push("/dashboard");
        } else {
          router.push("/role-selection");
        }
      } else {
        setApiError(t("login.errors.serverError"));
      }
    } catch (err: unknown) {
      const rawMsg = err instanceof Error ? err.message : "";
      if (rawMsg.toLowerCase().includes("already exists")) {
        setApiError(t("register.errors.duplicateAccount"));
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
      <AuthTabs activeTab="signup" />

      <section role="tabpanel" aria-labelledby="signup-heading">
        <div className="mb-5 text-center">
          <h1
            id="signup-heading"
            className="text-[1.5rem] font-extrabold tracking-[-0.02em] text-[#14532D]"
          >
            {t("register.title")}
          </h1>
          <p className="mt-1.5 text-sm font-medium text-[#3E5647]">
            {t("register.subtitle")}
          </p>
        </div>

        <ErrorMessage
          message={apiError}
          onDismiss={() => setApiError(null)}
        />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-3.5"
          noValidate
        >
          {/* 1. Full Name */}
          <FormInput
            id="name"
            label={t("register.nameLabel")}
            placeholder={t("register.namePlaceholder")}
            autoComplete="name"
            leadingIcon={<User size={17} />}
            {...register("name")}
            error={errors.name ? t("register.errors.nameLength") : undefined}
          />

          {/* 2. Mobile Number (+91 India) */}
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

          {/* 3. Email Address */}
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

          {/* 4. Password + Strength Bars */}
          <div>
            <PasswordInput
              id="password"
              label={t("register.passwordLabel")}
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

            {strength.level !== "empty" && (
              <div className="mt-1.5 flex flex-col gap-1">
                <div className="grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4].map((step) => (
                    <span
                      key={step}
                      className={`h-[5px] rounded-full transition-colors ${
                        step <= strength.score
                          ? strengthBarColor
                          : "bg-[#DCE8DA]"
                      }`}
                    />
                  ))}
                </div>
                <span className={`text-xs font-bold ${strengthTextColor}`}>
                  {strengthText}
                </span>
              </div>
            )}
          </div>

          {/* 5. Confirm Password */}
          <div>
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
            {passwordsMatch && !errors.confirmPassword && (
              <p className="mt-1 text-xs font-bold text-[#16A34A]">
                {t("register.passwordsMatch")}
              </p>
            )}
          </div>

          {/* 6. Terms & Conditions and Privacy Policy */}
          <div className="mt-0.5">
            <label
              htmlFor="terms"
              className="flex cursor-pointer select-none items-start gap-2.5 text-xs text-[#3E5647]"
            >
              <input
                id="terms"
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => {
                  setValue("termsAccepted", e.target.checked, {
                    shouldValidate: true,
                  });
                }}
                className="mt-0.5 h-4 w-4 rounded border-[#BDD3BE] text-[#14532D] accent-[#14532D] focus:ring-[#16A34A]"
              />
              <span className="leading-snug">
                {t("register.termsText")}{" "}
                <Link
                  href="/terms"
                  className="font-bold text-[#14532D] underline hover:text-[#16A34A]"
                >
                  {t("register.termsLink")}
                </Link>{" "}
                {t("register.andText")}{" "}
                <Link
                  href="/privacy"
                  className="font-bold text-[#14532D] underline hover:text-[#16A34A]"
                >
                  {t("register.privacyLink")}
                </Link>
                .
              </span>
            </label>
            {errors.termsAccepted && (
              <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                {t("register.errors.termsRequired")}
              </p>
            )}
          </div>

          {/* 7. Create Account Button */}
          <PrimaryButton
            type="submit"
            className="mt-1"
            isLoading={isLoading}
            loadingText={t("register.creating")}
          >
            {t("register.createButton")}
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

        {/* Continue with Google (Direct Google Registration / Sign-In) */}
        <GoogleSignInButton
          label={t("login.continueWithGoogle")}
          onError={(msg) => setApiError(msg)}
        />

        {/* Bottom Sign In Link */}
        <div className="mt-6 border-t border-[#DCE8DA] pt-4 text-center text-sm text-[#3E5647]">
          <span>{t("register.alreadyHaveAccount")} </span>
          <Link
            href="/login"
            className="font-bold text-[#14532D] transition hover:text-[#16A34A] hover:underline"
          >
            {t("register.loginLink")}
          </Link>
        </div>
      </section>
    </AuthPageLayout>
  );
}
