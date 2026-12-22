import {
  normalizeIndianPhone,
  formatIndianPhone,
  buildTelUrl,
  getDefaultInquiryMessage,
  buildWhatsAppUrl,
} from "../lib/contact";
import { filterByLocation, sortByProximity, formatListingLocation } from "../lib/locations";

describe("Direct Contact Utilities (Call Now & WhatsApp)", () => {
  test("normalizes and formats valid 10-digit Indian mobile numbers", () => {
    expect(normalizeIndianPhone("9876543210")).toBe("9876543210");
    expect(normalizeIndianPhone("+91 98765 43210")).toBe("9876543210");
    expect(normalizeIndianPhone("09876543210")).toBe("9876543210");
    expect(normalizeIndianPhone("12345")).toBeNull();
    expect(normalizeIndianPhone("5123456789")).toBeNull();

    expect(formatIndianPhone("9876543210")).toBe("+91 98765 43210");
  });

  test("disables tel: and WhatsApp links for sample listings or missing consent", () => {
    expect(buildTelUrl("9876543210", { isSample: true })).toBeNull();
    expect(buildWhatsAppUrl("9876543210", "Hi", { isSample: true })).toBeNull();

    expect(buildTelUrl("9876543210", { consentGranted: false })).toBeNull();
    expect(buildWhatsAppUrl("9876543210", "Hi", { consentGranted: false })).toBeNull();

    expect(buildTelUrl("", { isSample: false })).toBeNull();
    expect(buildTelUrl("9876543210", { isSample: false, consentGranted: true })).toBe(
      "tel:+919876543210"
    );
  });

  test("builds encoded WhatsApp URL with English and Telugu inquiry messages", () => {
    const enMsg = getDefaultInquiryMessage("en", "John Deere Tractor");
    expect(enMsg).toContain("RaituSevak360");
    expect(enMsg).toContain("John Deere Tractor");

    const teMsg = getDefaultInquiryMessage("te", "వెర్మికంపోస్ట్");
    expect(teMsg).toContain("రైతుసేవక్360");

    const url = buildWhatsAppUrl("+91 98765 43210", enMsg, {
      isSample: false,
      consentGranted: true,
    });
    expect(url).toMatch(/^https:\/\/wa\.me\/919876543210\?text=/);
    expect(decodeURIComponent(url!.split("?text=")[1])).toBe(enMsg);
  });
});

describe("Realistic Location Discovery Utilities", () => {
  const listings = [
    {
      id: "1",
      state: "Telangana",
      district: "Warangal",
      mandal: "Narsampet",
      village: "Madannapet",
      coordinates: { lat: 17.928, lng: 79.894 },
    },
    {
      id: "2",
      state: "Andhra Pradesh",
      district: "Guntur",
      mandal: "Tenali",
      coordinates: { lat: 16.2428, lng: 80.6442 },
    },
    {
      id: "3",
      state: "Telangana",
      district: "Karimnagar",
      mandal: "Huzurabad",
    },
  ];

  test("filters accurately by state, district, and mandal", () => {
    expect(filterByLocation(listings, { state: "Telangana" }).map((i) => i.id)).toEqual(["1", "3"]);
    expect(filterByLocation(listings, { district: "Guntur" }).map((i) => i.id)).toEqual(["2"]);
    expect(filterByLocation(listings, { mandal: "Narsampet" }).map((i) => i.id)).toEqual(["1"]);
  });

  test("sorts by proximity only when GPS coordinates exist without fabricating distance", () => {
    const gunturUser = { lat: 16.3, lng: 80.4 };
    const sorted = sortByProximity(listings, gunturUser);
    expect(sorted[0].id).toBe("2");
    expect(sorted[1].id).toBe("1");
    expect(sorted[2].id).toBe("3");
  });

  test("formats clean non-duplicated location labels", () => {
    expect(
      formatListingLocation({ village: "Tenali", mandal: "Tenali", district: "Guntur", state: "Andhra Pradesh" })
    ).toBe("Tenali, Guntur, Andhra Pradesh");
    expect(formatListingLocation({})).toBe("Location Not Provided");
  });
});
