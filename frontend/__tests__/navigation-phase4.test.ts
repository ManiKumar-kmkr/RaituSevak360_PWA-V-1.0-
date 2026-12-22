import fs from "fs";
import path from "path";
import {
  getParentFallbackRoute,
  isValidInternalDashboardRoute,
  NavHistoryState,
  recordRouteVisit,
  resolveBackNavigation,
} from "../lib/navigation-history";
import { resolveListingImage, isKnownBrokenOrMismatchedUrl } from "../lib/listing-images";
import marketplaceService, { SAMPLE_EQUIPMENT, SAMPLE_PRODUCTS } from "../services/marketplace";
import { INITIAL_SELLER_EQUIPMENT, INITIAL_SELLER_PRODUCTS } from "../services/seller";
import { useSellerStore } from "../store/seller-store";

describe("Phase 4 Reliable Header Back Navigation", () => {
  test("hides back button on root /dashboard and handles all strict detail fallbacks", () => {
    const emptyState: NavHistoryState = { role: "farmer", stack: [] };

    expect(resolveBackNavigation(emptyState, "/dashboard", "farmer").target).toBeNull();
    expect(getParentFallbackRoute("/dashboard")).toBeNull();

    // Direct URL access / browser refresh without history
    expect(resolveBackNavigation(emptyState, "/dashboard/machinery/eq_1", "farmer").target).toBe(
      "/dashboard/machinery"
    );
    expect(resolveBackNavigation(emptyState, "/dashboard/marketplace/prod_1", "farmer").target).toBe(
      "/dashboard/marketplace"
    );
    expect(resolveBackNavigation(emptyState, "/dashboard/labour/wrk-01", "farmer").target).toBe(
      "/dashboard/labour"
    );
    expect(resolveBackNavigation(emptyState, "/dashboard/farm/lnd-01", "farmer").target).toBe(
      "/dashboard/farm"
    );
    expect(
      resolveBackNavigation(emptyState, "/dashboard/schemes/ts-rythu-bharosa", "farmer").target
    ).toBe("/dashboard/schemes");
    expect(
      resolveBackNavigation(emptyState, "/dashboard/schemes?id=pm-kisan", "farmer").target
    ).toBe("/dashboard/schemes");
    expect(
      resolveBackNavigation(emptyState, "/dashboard/market-prices?crop=paddy", "farmer").target
    ).toBe("/dashboard/market-prices");
    expect(resolveBackNavigation(emptyState, "/dashboard/farm-services", "farmer").target).toBe(
      "/dashboard"
    );
    expect(resolveBackNavigation(emptyState, "/dashboard/market-prices", "farmer").target).toBe(
      "/dashboard"
    );
  });

  test("preserves Farm Services vs Home entry context across detail roundtrips", () => {
    // Path A: Home -> Farm Services -> Farm Equipment -> Equipment Details -> Back -> Back -> Back
    let state: NavHistoryState = { role: "farmer", stack: [] };
    state = recordRouteVisit(state, "/dashboard", "farmer");
    state = recordRouteVisit(state, "/dashboard/farm-services", "farmer");
    state = recordRouteVisit(state, "/dashboard/machinery", "farmer");
    state = recordRouteVisit(state, "/dashboard/machinery/eq_1", "farmer");

    const back1 = resolveBackNavigation(state, "/dashboard/machinery/eq_1", "farmer");
    expect(back1.target).toBe("/dashboard/machinery");
    expect(back1.returningFromDetail).toBe(true);

    const back2 = resolveBackNavigation(back1.nextState, "/dashboard/machinery", "farmer");
    expect(back2.target).toBe("/dashboard/farm-services");

    const back3 = resolveBackNavigation(back2.nextState, "/dashboard/farm-services", "farmer");
    expect(back3.target).toBe("/dashboard");

    // Path B: Home -> Farm Equipment directly (or Voice Assistant) -> Back returns directly to Home
    let directState: NavHistoryState = { role: "farmer", stack: [] };
    directState = recordRouteVisit(directState, "/dashboard", "farmer");
    directState = recordRouteVisit(directState, "/dashboard/machinery", "farmer");
    const backDirect = resolveBackNavigation(directState, "/dashboard/machinery", "farmer");
    expect(backDirect.target).toBe("/dashboard");

    // Path C: Home -> Farm Services -> Farm Land -> Land Details -> Back -> Back -> Home
    let landState: NavHistoryState = { role: "farmer", stack: [] };
    landState = recordRouteVisit(landState, "/dashboard", "farmer");
    landState = recordRouteVisit(landState, "/dashboard/farm-services", "farmer");
    landState = recordRouteVisit(landState, "/dashboard/farm", "farmer");
    landState = recordRouteVisit(landState, "/dashboard/farm/lnd-01", "farmer");

    const landBack1 = resolveBackNavigation(landState, "/dashboard/farm/lnd-01", "farmer");
    expect(landBack1.target).toBe("/dashboard/farm");
    expect(landBack1.returningFromDetail).toBe(true);

    const landBack2 = resolveBackNavigation(landBack1.nextState, "/dashboard/farm", "farmer");
    expect(landBack2.target).toBe("/dashboard/farm-services");
  });

  test("rejects auth, removed, and cross-role routes and resets stack on role switch", () => {
    expect(isValidInternalDashboardRoute("/login", "farmer")).toBe(false);
    expect(isValidInternalDashboardRoute("/dashboard/community", "farmer")).toBe(false);
    expect(isValidInternalDashboardRoute("/dashboard/bookings", "farmer")).toBe(false);
    expect(isValidInternalDashboardRoute("/dashboard/notifications", "farmer")).toBe(false);
    expect(isValidInternalDashboardRoute("/dashboard/notifications", "seller")).toBe(false);
    expect(isValidInternalDashboardRoute("/dashboard/orders", "seller")).toBe(false);
    expect(isValidInternalDashboardRoute("/dashboard/seller/payments", "seller")).toBe(false);
    expect(isValidInternalDashboardRoute("/dashboard/seller/customers", "seller")).toBe(false);
    expect(isValidInternalDashboardRoute("/dashboard/seller/leads", "seller")).toBe(true);
    expect(isValidInternalDashboardRoute("https://evil.example/dashboard", "farmer")).toBe(false);

    let state: NavHistoryState = { role: "farmer", stack: [] };
    state = recordRouteVisit(state, "/dashboard", "farmer");
    state = recordRouteVisit(state, "/dashboard/farm-services", "farmer");
    // Role switch resets history stack cleanly
    state = recordRouteVisit(state, "/dashboard/seller/products", "seller");
    expect(state.role).toBe("seller");
    expect(state.stack).toEqual(["/dashboard/seller/products"]);
  });
});

describe("Phase 4 Listing Image Sanitization & Local Asset Integrity", () => {
  test("heals broken and mismatched Unsplash URLs (restaurant tractor, broken harvester, spraying fertilizer)", () => {
    const restaurantTractor =
      "https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=600&q=80";
    const brokenHarvester =
      "https://images.unsplash.com/photo-1543883072-a193cb9d4692?auto=format&fit=crop&w=600&q=80";
    const sprayingFertilizer =
      "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=400&q=80";

    expect(isKnownBrokenOrMismatchedUrl(restaurantTractor)).toBe(true);
    expect(isKnownBrokenOrMismatchedUrl(brokenHarvester)).toBe(true);
    expect(isKnownBrokenOrMismatchedUrl(sprayingFertilizer)).toBe(true);

    expect(resolveListingImage(restaurantTractor, "equipment", "tractor", "Mahindra 575 DI")).toEqual({
      src: "/images/listings/tractor.svg",
      isIllustrative: true,
    });
    expect(resolveListingImage(brokenHarvester, "equipment", "harvester", "Combine Harvester")).toEqual({
      src: "/images/listings/harvester.svg",
      isIllustrative: true,
    });
    expect(
      resolveListingImage(sprayingFertilizer, "product", "fertilizer", "Bio-Neem Organic Cake Fertilizer")
    ).toEqual({
      src: "/images/listings/fertilizer.svg",
      isIllustrative: true,
    });

    // Authorized non-blocked provider photo remains intact as non-illustrative
    expect(resolveListingImage("https://cdn.example.org/actual-tractor.jpg", "equipment", "tractor")).toEqual({
      src: "https://cdn.example.org/actual-tractor.jpg",
      isIllustrative: false,
    });
  });

  test("heals cached Seller listings mapped to Farmer discovery and verifies all local SVG files exist", async () => {
    useSellerStore.setState({
      products: [
        {
          ...INITIAL_SELLER_PRODUCTS[1],
          imageUrl:
            "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=400&q=80",
        },
      ],
      equipment: [
        {
          ...INITIAL_SELLER_EQUIPMENT[0],
          imageUrl:
            "https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=600&q=80",
        },
      ],
    });

    const healedFert = await marketplaceService.getProductById("PROD-102");
    expect(healedFert?.image).toBe("/images/listings/fertilizer.svg");
    expect(healedFert?.isIllustrativeImage).toBe(true);

    const healedTractor = await marketplaceService.getEquipmentById("EQ-801");
    expect(healedTractor?.image).toBe("/images/listings/tractor.svg");
    expect(healedTractor?.isIllustrativeImage).toBe(true);

    // Every local image path referenced in samples & initial seller data must exist in public/
    const publicDir = path.resolve(__dirname, "../public");
    const allPaths = [
      ...SAMPLE_PRODUCTS.map((p) => p.image),
      ...SAMPLE_EQUIPMENT.map((e) => e.image),
      ...INITIAL_SELLER_PRODUCTS.map((p) => p.imageUrl),
      ...INITIAL_SELLER_EQUIPMENT.map((e) => e.imageUrl),
    ].filter(Boolean) as string[];

    allPaths.forEach((assetPath) => {
      expect(assetPath.startsWith("/images/listings/")).toBe(true);
      const diskPath = path.join(publicDir, assetPath);
      expect(fs.existsSync(diskPath)).toBe(true);
    });
  });
});
