"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  clearDirectoryState,
  isReturningToDirectory,
  loadDirectoryState,
  saveDirectoryState,
} from "@/lib/directory-state";
import { isDetailSubRoute, loadNavHistoryState } from "@/lib/navigation-history";
import { useAuthStore } from "@/store/auth-store";

/**
 * Persists directory search/filter/scroll state across directory <-> detail view navigation.
 * Restores filters and scroll position when returning from a child detail route via Header Back or Browser Back.
 */
export function useDirectoryPersistence<TFilters>(
  directoryPath: string,
  currentFilters: TFilters,
  onRestoreFilters: (saved: TFilters) => void,
  isReadyToScroll: boolean
): void {
  const user = useAuthStore((state) => state.user);
  const selectedRole = useAuthStore((state) => state.selectedRole);
  const activeRole = (user?.role || selectedRole || "farmer").toLowerCase();

  const scrollTargetRef = useRef<number | null>(null);
  const hasCheckedRestoreRef = useRef(false);
  const shouldSaveRef = useRef(false);

  const serializedFilters = useMemo(
    () => JSON.stringify(currentFilters),
    [currentFilters]
  );

  // Check once on mount whether we returned from a child detail route
  useEffect(() => {
    if (hasCheckedRestoreRef.current) return;
    hasCheckedRestoreRef.current = true;

    const markedReturn = isReturningToDirectory(directoryPath);
    const navState = loadNavHistoryState(activeRole);
    const lastUrl = navState.stack[navState.stack.length - 1] || "";
    const browserBackFromChild =
      Boolean(lastUrl) &&
      (lastUrl.startsWith(`${directoryPath}/`) ||
        lastUrl.startsWith(`${directoryPath}?id=`)) &&
      isDetailSubRoute(lastUrl);

    if (markedReturn || browserBackFromChild) {
      const saved = loadDirectoryState<TFilters>(directoryPath);
      if (saved && saved.filters) {
        onRestoreFilters(saved.filters);
        if (typeof saved.scrollY === "number" && saved.scrollY > 0) {
          scrollTargetRef.current = saved.scrollY;
        }
      }
    } else {
      clearDirectoryState(directoryPath);
    }
    shouldSaveRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [directoryPath, activeRole]);

  // Restore scroll position once listings finish rendering
  useEffect(() => {
    if (!isReadyToScroll || scrollTargetRef.current === null) return;
    const targetY = scrollTargetRef.current;
    scrollTargetRef.current = null;
    const raf = window.requestAnimationFrame(() => {
      window.scrollTo({ top: targetY, behavior: "auto" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [isReadyToScroll]);

  // Persist current filters and scroll offset continuously
  useEffect(() => {
    if (!shouldSaveRef.current) return;
    const parsed = JSON.parse(serializedFilters) as TFilters;
    saveDirectoryState(directoryPath, parsed);

    const handleScroll = () => {
      saveDirectoryState(directoryPath, parsed, window.scrollY || 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [directoryPath, serializedFilters]);
}
