import { getNavigationForRole, isNavItemActive } from "../config/navigation";

describe("Phase 3 Farmer Sidebar & Mobile Navigation Correction", () => {
  test("Farmer navigation contains exact 5 items in required order without Notifications", () => {
    const items = getNavigationForRole("farmer");
    expect(items.map((i) => i.id)).toEqual([
      "home",
      "labour",
      "marketplace",
      "farm",
      "profile",
    ]);
    expect(items.map((i) => i.href)).toEqual([
      "/dashboard",
      "/dashboard/labour",
      "/dashboard/marketplace",
      "/dashboard/farm-services",
      "/dashboard/profile",
    ]);
    expect(items.find((i) => i.id === "notifications")).toBeUndefined();
  });

  test("Farm navigation highlights on Farm Services, Farm Land, and Farm Equipment routes", () => {
    const items = getNavigationForRole("farmer");
    const farmItem = items.find((i) => i.id === "farm")!;
    const homeItem = items.find((i) => i.id === "home")!;
    const labourItem = items.find((i) => i.id === "labour")!;
    const marketplaceItem = items.find((i) => i.id === "marketplace")!;

    expect(isNavItemActive(farmItem, "/dashboard/farm-services")).toBe(true);
    expect(isNavItemActive(farmItem, "/dashboard/farm")).toBe(true);
    expect(isNavItemActive(farmItem, "/dashboard/farm/lnd-01")).toBe(true);
    expect(isNavItemActive(farmItem, "/dashboard/machinery")).toBe(true);
    expect(isNavItemActive(farmItem, "/dashboard/machinery/eq_1")).toBe(true);

    expect(isNavItemActive(farmItem, "/dashboard")).toBe(false);
    expect(isNavItemActive(farmItem, "/dashboard/labour")).toBe(false);
    expect(isNavItemActive(farmItem, "/dashboard/marketplace")).toBe(false);
    expect(isNavItemActive(farmItem, "/dashboard/profile")).toBe(false);

    expect(isNavItemActive(homeItem, "/dashboard")).toBe(true);
    expect(isNavItemActive(homeItem, "/dashboard/farm")).toBe(false);
    expect(isNavItemActive(labourItem, "/dashboard/labour/wrk-01")).toBe(true);
    expect(isNavItemActive(marketplaceItem, "/dashboard/marketplace/prod_1")).toBe(true);
  });

  test("Seller navigation contains exact 5 redesigned direct-contact items", () => {
    const sellerItems = getNavigationForRole("seller");
    expect(sellerItems.map((i) => i.id)).toEqual([
      "home",
      "products",
      "produce",
      "farm",
      "profile",
    ]);
    expect(sellerItems.map((i) => i.labelKey)).toEqual([
      "nav.home",
      "nav.products",
      "nav.produceShort",
      "nav.farm",
      "nav.profile",
    ]);
    expect(sellerItems.map((i) => i.href)).toEqual([
      "/dashboard",
      "/dashboard/seller/products",
      "/dashboard/seller/leads",
      "/dashboard/seller/farm",
      "/dashboard/profile",
    ]);
    const farmItem = sellerItems.find((i) => i.id === "farm")!;
    expect(isNavItemActive(farmItem, "/dashboard/seller/farm")).toBe(true);
    expect(isNavItemActive(farmItem, "/dashboard/seller/land")).toBe(true);
    expect(isNavItemActive(farmItem, "/dashboard/seller/equipment")).toBe(true);
  });
});
