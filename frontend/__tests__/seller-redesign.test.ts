import { useSellerStore } from "../store/seller-store";
import { INITIAL_BUY_LEADS, INITIAL_ONBOARDING_DATA } from "../services/seller";
import { resolveListingImage } from "../lib/listing-images";
import { resolveBackNavigation } from "../lib/navigation-history";

describe("Seller Module Redesign Verification", () => {
  test("Farmer Produce fixtures use crop-accurate local SVGs without mismatched wheat photo", () => {
    const paddyLead = INITIAL_BUY_LEADS.find((l) => l.crop.toLowerCase().includes("paddy"))!;
    expect(paddyLead).toBeDefined();
    expect(paddyLead.fieldImageUrl).toBe("/images/listings/paddy.svg");
    expect(paddyLead.isSample).toBe(true);

    const resolved = resolveListingImage(paddyLead.fieldImageUrl, "produce", paddyLead.category, paddyLead.crop);
    expect(resolved.src).toBe("/images/listings/paddy.svg");
    expect(resolved.isIllustrative).toBe(true);
  });

  test("Initial Business Profile defaults are realistic and unverified without fake KYC or Aadhaar claims", () => {
    expect(INITIAL_ONBOARDING_DATA.isMobileVerified).toBe(false);
    expect(INITIAL_ONBOARDING_DATA.kycDocuments.aadhaarUploaded).toBe(false);
    expect(INITIAL_ONBOARDING_DATA.kycDocuments.gstUploaded).toBe(false);
    expect(INITIAL_ONBOARDING_DATA.bankDetails.accountNumber).toBe("");
    expect(useSellerStore.getState().verificationStatus).toBe("not_verified");
  });

  test("Seller back navigation handles Farmer Produce details and Farm Hub context", () => {
    const emptyState = { role: "seller", stack: [] };
    expect(
      resolveBackNavigation(emptyState, "/dashboard/seller/leads/LEAD-401", "seller").target
    ).toBe("/dashboard/seller/leads");

    const fromFarmHub = {
      role: "seller",
      stack: ["/dashboard", "/dashboard/seller/farm", "/dashboard/seller/land"],
    };
    expect(
      resolveBackNavigation(fromFarmHub, "/dashboard/seller/land", "seller").target
    ).toBe("/dashboard/seller/farm");
  });
});
