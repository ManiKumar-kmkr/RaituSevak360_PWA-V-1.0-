/**
 * Reliable Internal Navigation History & Parent-Route Fallback Resolver
 *
 * Replaces fragile browser history.back() reliance with a deterministic,
 * session-persisted internal navigation stack + hierarchical parent fallbacks.
 */

export const NAV_HISTORY_STORAGE_KEY = "rs360_nav_history_v1";
const MAX_HISTORY_LENGTH = 25;

const REMOVED_OR_DISABLED_PREFIXES = [
  "/dashboard/community",
  "/dashboard/ai-advisor",
  "/dashboard/settings",
  "/dashboard/bookings",
  "/dashboard/orders",
  "/dashboard/quotations",
  "/dashboard/seller/payments",
  "/dashboard/seller/customers",
  "/dashboard/marketplace/cart",
  "/dashboard/marketplace/payment",
  "/dashboard/marketplace/order-confirmation",
];

const FARMER_FORBIDDEN_PREFIXES = [
  "/dashboard/notifications",
  "/dashboard/orders",
  "/dashboard/seller",
  "/dashboard/government",
  "/dashboard/expert",
];

const SELLER_FORBIDDEN_PREFIXES = [
  "/dashboard/notifications",
  "/dashboard/orders",
  "/dashboard/quotations",
  "/dashboard/seller/payments",
  "/dashboard/seller/customers",
  "/dashboard/government",
  "/dashboard/expert",
];

export interface NavHistoryState {
  role: string;
  stack: string[];
}

export function normalizeInternalUrl(rawUrl: string): string {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed.startsWith("/")) return "";
  const [rawPath, rawQuery] = trimmed.split("?");
  const cleanPath =
    rawPath.length > 1 && rawPath.endsWith("/")
      ? rawPath.slice(0, -1)
      : rawPath;
  return rawQuery ? `${cleanPath}?${rawQuery}` : cleanPath;
}

export function getPathnameOnly(fullUrl: string): string {
  const normalized = normalizeInternalUrl(fullUrl);
  return normalized.split("?")[0] || "";
}

export function isValidInternalDashboardRoute(
  fullUrl: string,
  role?: string | null
): boolean {
  const normalized = normalizeInternalUrl(fullUrl);
  if (!normalized) return false;

  const pathname = getPathnameOnly(normalized);
  if (pathname !== "/dashboard" && !pathname.startsWith("/dashboard/")) {
    return false;
  }

  for (const blocked of REMOVED_OR_DISABLED_PREFIXES) {
    if (pathname === blocked || pathname.startsWith(`${blocked}/`)) {
      return false;
    }
  }

  const normalizedRole = (role || "farmer").toLowerCase();
  if (normalizedRole === "farmer") {
    for (const forbidden of FARMER_FORBIDDEN_PREFIXES) {
      if (pathname === forbidden || pathname.startsWith(`${forbidden}/`)) {
        return false;
      }
    }
  }
  if (normalizedRole === "seller") {
    for (const forbidden of SELLER_FORBIDDEN_PREFIXES) {
      if (pathname === forbidden || pathname.startsWith(`${forbidden}/`)) {
        return false;
      }
    }
  }

  return true;
}

export function isDetailSubRoute(fullUrl: string): boolean {
  const [pathname, query = ""] = normalizeInternalUrl(fullUrl).split("?");

  if (
    /^\/dashboard\/machinery\/[^/]+$/.test(pathname) ||
    /^\/dashboard\/marketplace\/[^/]+$/.test(pathname) ||
    /^\/dashboard\/labour\/[^/]+$/.test(pathname) ||
    /^\/dashboard\/farm\/[^/]+$/.test(pathname) ||
    /^\/dashboard\/schemes\/[^/]+$/.test(pathname) ||
    /^\/dashboard\/seller\/leads\/[^/]+$/.test(pathname) ||
    pathname === "/dashboard/consultations/call"
  ) {
    return true;
  }

  const params = new URLSearchParams(query);
  if (pathname === "/dashboard/schemes" && Boolean(params.get("id"))) {
    return true;
  }
  if (pathname === "/dashboard/market-prices" && Boolean(params.get("crop"))) {
    return true;
  }
  if (
    pathname === "/dashboard/weather" &&
    (params.get("view") === "forecast" || params.get("view") === "alerts")
  ) {
    return true;
  }

  return false;
}

export function getParentFallbackRoute(currentFullUrl: string): string | null {
  const normalized = normalizeInternalUrl(currentFullUrl);
  const [pathname, query = ""] = normalized.split("?");

  if (!pathname || pathname === "/dashboard") {
    return null;
  }

  if (/^\/dashboard\/machinery\/[^/]+$/.test(pathname)) {
    return "/dashboard/machinery";
  }
  if (/^\/dashboard\/marketplace\/[^/]+$/.test(pathname)) {
    return "/dashboard/marketplace";
  }
  if (/^\/dashboard\/labour\/[^/]+$/.test(pathname)) {
    return "/dashboard/labour";
  }
  if (/^\/dashboard\/farm\/[^/]+$/.test(pathname)) {
    return "/dashboard/farm";
  }
  if (/^\/dashboard\/schemes\/[^/]+$/.test(pathname)) {
    return "/dashboard/schemes";
  }
  if (/^\/dashboard\/seller\/leads\/[^/]+$/.test(pathname)) {
    return "/dashboard/seller/leads";
  }
  if (pathname === "/dashboard/consultations/call") {
    return "/dashboard/consultations";
  }

  const params = new URLSearchParams(query);
  if (pathname === "/dashboard/schemes" && params.get("id")) {
    return "/dashboard/schemes";
  }
  if (pathname === "/dashboard/market-prices" && params.get("crop")) {
    return "/dashboard/market-prices";
  }
  if (
    pathname === "/dashboard/weather" &&
    (params.get("view") === "forecast" || params.get("view") === "alerts")
  ) {
    return "/dashboard/weather";
  }
  if (pathname === "/dashboard/help") {
    return "/dashboard/profile";
  }

  return "/dashboard";
}

export function recordRouteVisit(
  state: NavHistoryState,
  rawFullUrl: string,
  role?: string | null
): NavHistoryState {
  const normalizedRole = (role || "farmer").toLowerCase();
  const normalizedUrl = normalizeInternalUrl(rawFullUrl);

  if (!isValidInternalDashboardRoute(normalizedUrl, normalizedRole)) {
    return state;
  }

  // Role switch resets previous role history to prevent cross-role back jumps
  if (state.role !== normalizedRole) {
    return {
      role: normalizedRole,
      stack: [normalizedUrl],
    };
  }

  const cleanStack = state.stack.filter((entry) =>
    isValidInternalDashboardRoute(entry, normalizedRole)
  );

  if (cleanStack.length > 0 && cleanStack[cleanStack.length - 1] === normalizedUrl) {
    return { role: normalizedRole, stack: cleanStack };
  }

  // If user stepped back to the previous route via browser history, trim current head
  if (
    cleanStack.length >= 2 &&
    cleanStack[cleanStack.length - 2] === normalizedUrl
  ) {
    return {
      role: normalizedRole,
      stack: cleanStack.slice(0, -1),
    };
  }

  const nextStack = [...cleanStack, normalizedUrl].slice(-MAX_HISTORY_LENGTH);
  return { role: normalizedRole, stack: nextStack };
}

export interface BackResolution {
  target: string | null;
  nextState: NavHistoryState;
  returningFromDetail: boolean;
}

export function resolveBackNavigation(
  state: NavHistoryState,
  rawCurrentFullUrl: string,
  role?: string | null
): BackResolution {
  const normalizedRole = (role || "farmer").toLowerCase();
  const currentUrl = normalizeInternalUrl(rawCurrentFullUrl);
  const currentPath = getPathnameOnly(currentUrl);

  if (!currentPath || currentPath === "/dashboard") {
    return {
      target: null,
      nextState: state,
      returningFromDetail: false,
    };
  }

  const activeStack =
    state.role === normalizedRole
      ? state.stack.filter((entry) =>
          isValidInternalDashboardRoute(entry, normalizedRole)
        )
      : [];

  const currentIdx = activeStack.lastIndexOf(currentUrl);
  const precedingEntry =
    currentIdx > 0
      ? activeStack[currentIdx - 1]
      : activeStack.length > 0 && activeStack[activeStack.length - 1] !== currentUrl
      ? activeStack[activeStack.length - 1]
      : null;

  const fallback = getParentFallbackRoute(currentUrl) || "/dashboard";
  const isDetail = isDetailSubRoute(currentUrl);

  if (isDetail) {
    const fallbackPath = getPathnameOnly(fallback);
    // If previous entry in internal stack is the parent directory (possibly with query params), preserve it
    if (
      precedingEntry &&
      getPathnameOnly(precedingEntry) === fallbackPath &&
      !isDetailSubRoute(precedingEntry)
    ) {
      return {
        target: precedingEntry,
        nextState: {
          role: normalizedRole,
          stack:
            currentIdx > 0
              ? activeStack.slice(0, currentIdx)
              : activeStack,
        },
        returningFromDetail: true,
      };
    }

    return {
      target: fallback,
      nextState: {
        role: normalizedRole,
        stack: [fallback],
      },
      returningFromDetail: true,
    };
  }

  // Farm Land & Farm Equipment preserve whether opened from Farm Services vs Home
  if (
    currentPath === "/dashboard/farm" ||
    currentPath === "/dashboard/machinery"
  ) {
    const prevPath = precedingEntry ? getPathnameOnly(precedingEntry) : "";
    if (prevPath === "/dashboard/farm-services") {
      return {
        target: "/dashboard/farm-services",
        nextState: {
          role: normalizedRole,
          stack:
            currentIdx > 0
              ? activeStack.slice(0, currentIdx)
              : ["/dashboard", "/dashboard/farm-services"],
        },
        returningFromDetail: false,
      };
    }

    return {
      target: "/dashboard",
      nextState: {
        role: normalizedRole,
        stack: ["/dashboard"],
      },
      returningFromDetail: false,
    };
  }

  // Seller Farm Land & Farm Equipment preserve whether opened from Seller Farm hub vs Home
  if (
    currentPath === "/dashboard/seller/equipment" ||
    currentPath === "/dashboard/seller/land"
  ) {
    const prevPath = precedingEntry ? getPathnameOnly(precedingEntry) : "";
    if (prevPath === "/dashboard/seller/farm") {
      return {
        target: "/dashboard/seller/farm",
        nextState: {
          role: normalizedRole,
          stack:
            currentIdx > 0
              ? activeStack.slice(0, currentIdx)
              : ["/dashboard", "/dashboard/seller/farm"],
        },
        returningFromDetail: false,
      };
    }

    return {
      target: "/dashboard",
      nextState: {
        role: normalizedRole,
        stack: ["/dashboard"],
      },
      returningFromDetail: false,
    };
  }

  // Farm Services, Top-level modules (Schemes, Market Prices, Labour, Marketplace, Profile, Weather) -> Home
  return {
    target: fallback,
    nextState: {
      role: normalizedRole,
      stack: [fallback],
    },
    returningFromDetail: false,
  };
}

export function loadNavHistoryState(role?: string | null): NavHistoryState {
  const normalizedRole = (role || "farmer").toLowerCase();
  if (typeof window === "undefined") {
    return { role: normalizedRole, stack: [] };
  }
  try {
    const raw = window.sessionStorage.getItem(NAV_HISTORY_STORAGE_KEY);
    if (!raw) return { role: normalizedRole, stack: [] };
    const parsed = JSON.parse(raw) as NavHistoryState;
    if (
      !parsed ||
      typeof parsed.role !== "string" ||
      !Array.isArray(parsed.stack) ||
      parsed.role !== normalizedRole
    ) {
      return { role: normalizedRole, stack: [] };
    }
    return parsed;
  } catch {
    return { role: normalizedRole, stack: [] };
  }
}

export function saveNavHistoryState(state: NavHistoryState): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      NAV_HISTORY_STORAGE_KEY,
      JSON.stringify(state)
    );
  } catch {
    // Ignore storage quota / disabled storage errors
  }
}
