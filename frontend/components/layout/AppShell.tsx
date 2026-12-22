"use client";

import React, { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Sprout } from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import {
  loadNavHistoryState,
  recordRouteVisit,
  saveNavHistoryState,
} from "@/lib/navigation-history";
import AppHeader from "./AppHeader";
import AppSidebar from "./AppSidebar";
import MobileBottomNav from "./MobileBottomNav";
import VoiceAssistant from "@/components/voice/VoiceAssistant";

interface AppShellProps {
  children: React.ReactNode;
}

function RouteHistoryTracker({ activeRole }: { activeRole: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();

  useEffect(() => {
    const fullUrl = searchString ? `${pathname}?${searchString}` : pathname;
    const current = loadNavHistoryState(activeRole);
    const updated = recordRouteVisit(current, fullUrl, activeRole);
    saveNavHistoryState(updated);
  }, [pathname, searchString, activeRole]);

  return null;
}

export default function AppShell({ children }: AppShellProps) {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const selectedRole = useAuthStore((state) => state.selectedRole);

  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    if (useAuthStore.persist.hasHydrated()) {
      setHasHydrated(true);
    } else {
      const unsub = useAuthStore.persist.onFinishHydration(() => {
        setHasHydrated(true);
      });
      return () => {
        unsub();
      };
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated) return;

    // Route Protection: Unauthenticated user -> redirect to /login
    if (!token && !isAuthenticated) {
      router.replace("/login");
      return;
    }

    // New Google users missing required contact mobile -> /complete-profile
    if (!user?.mobile) {
      router.replace("/complete-profile");
      return;
    }

    // Unassigned role -> redirect to /role-selection
    if (!user?.role && !selectedRole) {
      router.replace("/role-selection");
      return;
    }
  }, [hasHydrated, token, isAuthenticated, user, selectedRole, router]);

  // Loading indicator with explicit visible brand elements
  if (!hasHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F8EE] p-4 text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A] shadow-xs">
            <Sprout size={32} strokeWidth={2.4} />
          </div>
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent" />
          <span className="text-xs font-bold text-[#174D25] tracking-wide">
            RaituSevak360
          </span>
        </div>
      </div>
    );
  }

  // If redirecting unauthenticated or unassigned user
  if (!token && !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F8EE] p-4 text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A] shadow-xs">
            <Sprout size={32} strokeWidth={2.4} />
          </div>
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent" />
          <span className="text-xs font-semibold text-[#174D25]">
            Redirecting to Login...
          </span>
        </div>
      </div>
    );
  }

  if (!user?.mobile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F8EE] p-4 text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A] shadow-xs">
            <Sprout size={32} strokeWidth={2.4} />
          </div>
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#24833A] border-t-transparent" />
          <span className="text-xs font-semibold text-[#174D25]">
            Completing profile...
          </span>
        </div>
      </div>
    );
  }

  if (!user?.role && !selectedRole) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F8EE] p-4 text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E4F0DD] text-[#24833A] shadow-xs">
            <Sprout size={32} strokeWidth={2.4} />
          </div>
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-[#24833A] border-t-transparent" />
          <span className="text-xs font-semibold text-[#174D25]">
            Redirecting to Role Selection...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F8EE] flex flex-col text-slate-900 antialiased overflow-x-hidden">
      <Suspense fallback={null}>
        <RouteHistoryTracker
          activeRole={(user?.role || selectedRole || "farmer").toLowerCase()}
        />
      </Suspense>

      {/* Top Application Header */}
      <AppHeader />

      {/* Main Workspace: Desktop Sidebar + Content */}
      <div className="flex flex-1 w-full max-w-7xl mx-auto">
        <AppSidebar />

        <main className="flex-1 w-full max-w-full px-3 py-4 sm:px-6 sm:py-6 lg:px-8 pb-36 md:pb-24 min-w-0">
          {children}
        </main>
      </div>

      {/* Floating AI Voice Assistant (Farmer & Seller Only) */}
      <VoiceAssistant />

      {/* Mobile Fixed Bottom Navigation (Role-Specific) */}
      <MobileBottomNav />
    </div>
  );
}
