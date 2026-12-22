import {
  governmentSchemesService,
  VERIFIED_GOVERNMENT_SCHEMES,
} from "../services/government-schemes";

describe("Government Schemes Service & Telangana-Prioritized Data", () => {
  it("should have verified scheme records with factual government data and detailed objectives", () => {
    expect(VERIFIED_GOVERNMENT_SCHEMES.length).toBeGreaterThanOrEqual(8);

    VERIFIED_GOVERNMENT_SCHEMES.forEach((scheme) => {
      expect(scheme.id).toBeTruthy();
      expect(scheme.name).toBeTruthy();
      expect(scheme.shortDescription).toBeTruthy();
      expect(scheme.detailedObjectives.length).toBeGreaterThan(0);

      expect(scheme.ministry).toBeTruthy();
      expect(["central", "state"]).toContain(scheme.governmentLevel);
      expect(["active", "closed", "unverified"]).toContain(scheme.status);

      expect(scheme.benefit.headline).toBeTruthy();
      expect(scheme.benefit.description).toBeTruthy();
      expect(scheme.benefit.amountOrSubsidy).toBeTruthy();

      expect(scheme.eligibility.targetBeneficiaries.length).toBeGreaterThan(0);
      expect(scheme.eligibility.landholdingRequirement).toBeTruthy();
      expect(scheme.eligibility.locationState).toBeTruthy();

      expect(scheme.documents.length).toBeGreaterThan(0);
      expect(scheme.documents.some((d) => d.mandatory)).toBe(true);

      expect(scheme.officialWebsite.startsWith("https://")).toBe(true);
      expect(scheme.officialWebsite).not.toBe("#");
      expect(scheme.helpline.number).toBeTruthy();
      expect(scheme.lastVerified).toBeTruthy();

      expect(scheme.localizedTe?.name).toBeTruthy();
      expect(scheme.localizedTe?.detailedObjectives.length).toBeGreaterThan(0);
      expect(scheme.localizedTe?.howToApplySteps.length).toBeGreaterThan(0);
    });
  });

  it("should prioritize Telangana schemes and distinguish active, closed, and unverified statuses", async () => {
    const all = await governmentSchemesService.getSchemes({ filter: "all" });
    expect(all.length).toBe(VERIFIED_GOVERNMENT_SCHEMES.length);
    expect(all[0].stateName).toBe("Telangana");

    const activeSchemes = await governmentSchemesService.getSchemes({ filter: "active" });
    expect(activeSchemes.length).toBeGreaterThan(0);
    activeSchemes.forEach((s) => expect(s.status).toBe("active"));

    const closedSchemes = await governmentSchemesService.getSchemes({ filter: "closed" });
    expect(closedSchemes.length).toBeGreaterThan(0);
    expect(closedSchemes.some((s) => s.id === "rythu-bandhu")).toBe(true);
    closedSchemes.forEach((s) => expect(s.status).toBe("closed"));

    const unverifiedSchemes = await governmentSchemesService.getSchemes({ filter: "unverified" });
    expect(unverifiedSchemes.length).toBeGreaterThan(0);
    expect(unverifiedSchemes.some((s) => s.id === "smam")).toBe(true);
    unverifiedSchemes.forEach((s) => expect(s.status).toBe("unverified"));
  });

  it("should filter central and state schemes accurately", async () => {
    const centralSchemes = await governmentSchemesService.getSchemes({ filter: "central" });
    expect(centralSchemes.length).toBeGreaterThan(0);
    centralSchemes.forEach((s) => expect(s.governmentLevel).toBe("central"));

    const stateSchemes = await governmentSchemesService.getSchemes({ filter: "state" });
    expect(stateSchemes.length).toBeGreaterThan(0);
    stateSchemes.forEach((s) => expect(s.governmentLevel).toBe("state"));
  });

  it("should search schemes in English and Telugu", async () => {
    const enMatch = await governmentSchemesService.getSchemes({ search: "Rythu Bharosa" });
    expect(enMatch.some((s) => s.id === "rythu-bharosa")).toBe(true);

    const teMatch = await governmentSchemesService.getSchemes({ search: "రైతు భరోసా" });
    expect(teMatch.some((s) => s.id === "rythu-bharosa")).toBe(true);

    const kccMatch = await governmentSchemesService.getSchemes({ search: "Kisan Credit" });
    expect(kccMatch.some((s) => s.id === "kcc")).toBe(true);
  });

  it("should include key Telangana & Central schemes with valid https websites", () => {
    const requiredIds = [
      "rythu-bharosa",
      "rythu-bima",
      "telangana-free-power",
      "pm-kisan",
      "pmfby",
      "pmksy",
      "kcc",
    ];

    requiredIds.forEach((id) => {
      const found = VERIFIED_GOVERNMENT_SCHEMES.find((s) => s.id === id);
      expect(found).toBeDefined();
      expect(found?.officialWebsite.startsWith("https://")).toBe(true);
    });
  });

  it("should not expose fake profile eligibility evaluation helpers", () => {
    const serviceRecord = governmentSchemesService as unknown as Record<string, unknown>;
    expect(serviceRecord.checkEligibility).toBeUndefined();
    expect(serviceRecord.getPotentialEligibleCount).toBeUndefined();
  });

  it("should have complete and aligned scheme & voice localization keys in en, te, and hi", () => {
    const en = require("../locales/en.json");
    const te = require("../locales/te.json");
    const hi = require("../locales/hi.json");

    expect(Object.keys(te.schemes).sort()).toEqual(Object.keys(en.schemes).sort());
    expect(Object.keys(hi.schemes).sort()).toEqual(Object.keys(en.schemes).sort());
    expect(Object.keys(te.voice).sort()).toEqual(Object.keys(en.voice).sort());
    expect(Object.keys(hi.voice).sort()).toEqual(Object.keys(en.voice).sort());
  });
});
