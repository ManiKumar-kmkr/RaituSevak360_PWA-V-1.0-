"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import authService from "@/services/auth";
import { useTranslation } from "@/hooks/useTranslation";

interface GoogleSignInButtonProps {
  label?: string;
  onError?: (message: string) => void;
  disabled?: boolean;
  className?: string;
}

export default function GoogleSignInButton({
  label,
  onError,
  disabled = false,
  className = "",
}: GoogleSignInButtonProps) {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  const buttonLabel = label || t("login.continueWithGoogle");

  const handleGoogleLogin = async () => {
    if (disabled || isLoading) return;
    setIsLoading(true);
    try {
      const authUrl = await authService.getGoogleAuthUrl();
      window.location.href = authUrl;
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : t("login.errors.googleNotConfigured");
      if (onError) {
        onError(msg);
      }
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      disabled={disabled || isLoading}
      className={`
        flex min-h-[50px] w-full items-center justify-center gap-2.5
        rounded-xl border-[1.5px] border-[#BDD3BE] bg-white px-5
        text-[15px] font-bold text-[#0F291A] shadow-[0_2px_10px_rgba(20,83,45,0.05)]
        transition duration-150 hover:border-[#16A34A] hover:bg-[#F8FAF5]
        active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65
        ${className}
      `}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin text-[#24833A]" />
      ) : (
        <svg
          className="h-5 w-5 shrink-0"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
          />
        </svg>
      )}
      <span>{isLoading ? t("login.redirectingToGoogle") : buttonLabel}</span>
    </button>
  );
}
