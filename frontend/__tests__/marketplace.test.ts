import { marketplaceService, SAMPLE_PRODUCTS, SAMPLE_EQUIPMENT } from "../services/marketplace";
import { useSellerStore } from "../store/seller-store";

describe("Marketplace & Equipment Discovery Service (Phase 2)", () => {
  beforeEach(() => {
    useSellerStore.setState({
      products: [],
      equipment: [],
    });
  });

  test("sample fixtures are explicitly flagged as samples with zero fabricated ratings or phone numbers", () => {
    expect(SAMPLE_PRODUCTS.length).toBeGreaterThanOrEqual(4);
    expect(SAMPLE_EQUIPMENT.length).toBeGreaterThanOrEqual(4);

    SAMPLE_PRODUCTS.forEach((p) => {
      expect(p.isSample).toBe(true);
      expect(p.contactPhone).toBeUndefined();
      expect(p.whatsappPhone).toBeUndefined();
      expect((p as unknown as Record<string, unknown>).rating).toBeUndefined();
      expect((p as unknown as Record<string, unknown>).reviewCount).toBeUndefined();
    });

    SAMPLE_EQUIPMENT.forEach((e) => {
      expect(e.isSample).toBe(true);
      expect(e.contactPhone).toBeUndefined();
      expect(e.whatsappPhone).toBeUndefined();
      expect((e as unknown as Record<string, unknown>).rating).toBeUndefined();
      expect((e as unknown as Record<string, unknown>).reviewCount).toBeUndefined();
    });
  });

  test("getProducts filters by category, search query, and location", async () => {
    const allProducts = await marketplaceService.getProducts();
    expect(allProducts.length).toBeGreaterThanOrEqual(SAMPLE_PRODUCTS.length);

    const seeds = await marketplaceService.getProducts("seeds");
    expect(seeds.length).toBeGreaterThan(0);
    seeds.forEach((p) => expect(p.category).toBe("seeds"));

    const warangalSeeds = await marketplaceService.getProducts("all", "", {
      district: "Warangal",
    });
    expect(warangalSeeds.length).toBeGreaterThan(0);
    warangalSeeds.forEach((p) => expect(p.district?.toLowerCase()).toContain("warangal"));
  });

  test("getProductById returns full classified details", async () => {
    const product = await marketplaceService.getProductById("prod_1");
    expect(product).not.toBeNull();
    expect(product?.isSample).toBe(true);
    expect(product?.unit).toBeDefined();

    const missing = await marketplaceService.getProductById("non_existent_id");
    expect(missing).toBeNull();
  });

  test("getEquipment filters by category, location, and retrieves details by ID", async () => {
    const allEq = await marketplaceService.getEquipment();
    expect(allEq.length).toBeGreaterThanOrEqual(SAMPLE_EQUIPMENT.length);

    const tractors = await marketplaceService.getEquipment("tractor");
    expect(tractors.length).toBeGreaterThan(0);
    tractors.forEach((e) => expect(e.category).toBe("tractor"));

    const eq = await marketplaceService.getEquipmentById("eq_1");
    expect(eq).not.toBeNull();
    expect(eq?.id).toBe("eq_1");
    expect(eq?.isSample).toBe(true);
  });

  test("online equipment booking API is removed from discovery service", () => {
    expect((marketplaceService as unknown as Record<string, unknown>).bookEquipment).toBeUndefined();
  });

  test("includes active seller-created products and equipment with authorized provider phone", async () => {
    const baseOnboarding = useSellerStore.getState().onboardingData;
    useSellerStore.setState({
      onboardingData: {
        ...baseOnboarding,
        ownerName: "Srinivas Agri Store",
        businessName: "Srinivas Agri Store",
        mobile: "9876501234",
        storeAddress: "Narsampet, Warangal, Telangana",
      },
      products: [
        {
          id: "seller_prod_101",
          name: "Organic Vermicompost Bag",
          category: "fertilizer",
          price: 420,
          unit: "50 kg bag",
          stock: 40,
          status: "active",
          description: "Rich organic compost from local farm unit",
          sellerName: "Srinivas Agri Store",
          location: "Narsampet, Warangal, Telangana",
          isSample: false,
        } as unknown as never,
      ],
      equipment: [
        {
          id: "seller_eq_201",
          name: "John Deere 5050D Tractor",
          category: "tractor",
          pricePerHour: 950,
          status: "active",
          isAvailable: true,
          description: "50 HP tractor with rotavator",
          ownerName: "Srinivas Agri Store",
          location: "Narsampet, Warangal, Telangana",
          specifications: { hp: "50 HP", model: "5050D" },
        } as unknown as never,
      ],
    });

    const prod = await marketplaceService.getProductById("seller_prod_101");
    expect(prod).not.toBeNull();
    expect(prod?.isSample).toBe(false);
    expect(prod?.contactPhone).toBe("9876501234");
    expect(prod?.district).toBe("Warangal");

    const eq = await marketplaceService.getEquipmentById("seller_eq_201");
    expect(eq).not.toBeNull();
    expect(eq?.isSample).toBe(false);
    expect(eq?.contactPhone).toBe("9876501234");
    expect(eq?.hourlyRate).toBe(950);
  });
});
