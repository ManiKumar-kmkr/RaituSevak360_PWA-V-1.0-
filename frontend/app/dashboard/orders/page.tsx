"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Info, ArrowLeft } from "lucide-react";

export default function OrdersRemovedPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/dashboard");
    }, 1500);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 py-10">
      <div className="rounded-3xl border border-gray-200 bg-white p-6 text-center shadow-2xs flex flex-col items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF7EE] text-[#24833A]">
          <Info size={24} />
        </div>
        <h1 className="text-base font-bold text-gray-900">
          Orders Module Removed
        </h1>
        <p className="text-xs text-gray-600 leading-relaxed">
          RaituSevak360 connects farmers and agricultural providers directly via phone calls and WhatsApp without online orders or payments.
        </p>
        <Link
          href="/dashboard"
          className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-[#24833A] px-4 py-2 text-xs font-bold text-white hover:bg-[#1e6e30]"
        >
          <ArrowLeft size={14} />
          <span>Return to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}
