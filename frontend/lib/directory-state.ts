/**
 * Directory Search, Filter, and Scroll Position Persistence
 *
 * Preserves search queries, category/location filters, and scroll position
 * across directory <-> detail view roundtrips without leaking across resets.
 */

const DIR_STATE_PREFIX = "rs360_dir_state:";
const RETURNING_FLAG_KEY = "rs360_dir_returning_path";

export interface DirectorySavedState<TFilters = Record<string, unknown>> {
  filters: TFilters;
  scrollY: number;
  updatedAt: number;
}

export function saveDirectoryState<TFilters>(
  directoryPath: string,
  filters: TFilters,
  scrollY?: number
): void {
  if (typeof window === "undefined") return;
  try {
    const currentScroll =
      typeof scrollY === "number" ? scrollY : window.scrollY || 0;
    const payload: DirectorySavedState<TFilters> = {
      filters,
      scrollY: currentScroll,
      updatedAt: Date.now(),
    };
    window.sessionStorage.setItem(
      `${DIR_STATE_PREFIX}${directoryPath}`,
      JSON.stringify(payload)
    );
  } catch {
    // Ignore storage access errors
  }
}

export function loadDirectoryState<TFilters>(
  directoryPath: string
): DirectorySavedState<TFilters> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(
      `${DIR_STATE_PREFIX}${directoryPath}`
    );
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DirectorySavedState<TFilters>;
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearDirectoryState(directoryPath: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(`${DIR_STATE_PREFIX}${directoryPath}`);
  } catch {
    // Ignore
  }
}

export function markReturningToDirectory(directoryPath: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(RETURNING_FLAG_KEY, directoryPath);
  } catch {
    // Ignore
  }
}

export function isReturningToDirectory(directoryPath: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const marked = window.sessionStorage.getItem(RETURNING_FLAG_KEY);
    if (marked === directoryPath) {
      window.sessionStorage.removeItem(RETURNING_FLAG_KEY);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
