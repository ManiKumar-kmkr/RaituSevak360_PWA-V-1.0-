import { getTranslation } from "../lib/i18n";
import { resolveBackNavigation, isValidInternalDashboardRoute } from "../lib/navigation-history";

describe("Phase 5 Farmer-Friendly Mobile UI & Profile Checks", () => {
  test("Farmer Quick Services short descriptions and Farm Services compact copy exist across English, Telugu, and Hindi", () => {
    const langs = ["en", "te", "hi"] as const;
    const keys = [
      "dashboard.farmerServicesHeading",
      "dashboard.farmerShortDesc.marketPrices",
      "dashboard.farmerShortDesc.marketplace",
      "dashboard.farmerShortDesc.equipment",
      "dashboard.farmerShortDesc.labour",
      "dashboard.farmerShortDesc.land",
      "dashboard.farmerShortDesc.schemes",
      "farmServices.compactSubtitle",
      "farmServices.compactLandDesc",
      "farmServices.compactEquipmentDesc",
      "farmServices.connectDirectlyNote",
      "profile.farmer.myAccount",
      "profile.farmer.personalInfo",
      "profile.farmer.myLabourProfile",
      "profile.farmer.myLandListings",
      "profile.farmer.helpAndSupport",
      "profile.farmer.howToUse",
      "profile.farmer.helpPage.step1Title",
      "profile.farmer.helpPage.step2Title",
      "profile.farmer.helpPage.step3Title",
      "profile.farmer.helpPage.step4Title",
      "profile.farmer.helpPage.safetyReminder",
    ];

    for (const lang of langs) {
      for (const key of keys) {
        const val = getTranslation(lang, key);
        expect(val).toBeTruthy();
        expect(val).not.toBe(key);
      }
    }
  });

  test("Help & Support route is allowed for Farmer and resolves Back to Profile", () => {
    expect(isValidInternalDashboardRoute("/dashboard/help", "farmer")).toBe(true);
    const back = resolveBackNavigation(
      { role: "farmer", stack: ["/dashboard", "/dashboard/profile", "/dashboard/help"] },
      "/dashboard/help",
      "farmer"
    );
    expect(back.target).toBe("/dashboard/profile");
  });
});
