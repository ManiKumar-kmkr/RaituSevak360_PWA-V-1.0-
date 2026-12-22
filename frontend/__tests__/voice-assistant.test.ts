import { matchVoiceCommand } from "../lib/voice-commands";

describe("AI Voice Navigation Assistant Command Matching (English & Telugu)", () => {
  test("matches all Farmer navigation commands in English", () => {
    expect(matchVoiceCommand("Open home dashboard", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard",
    });
    expect(matchVoiceCommand("Check mandi prices", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/market-prices",
    });
    expect(matchVoiceCommand("Go to marketplace", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/marketplace",
    });
    expect(matchVoiceCommand("Open farm equipment", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/machinery",
    });
    expect(matchVoiceCommand("Find farm labour", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/labour",
    });
    expect(matchVoiceCommand("Open farm services", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/farm-services",
    });
    expect(matchVoiceCommand("Open farm land", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/farm",
    });
    expect(matchVoiceCommand("Show government schemes", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/schemes",
    });
    expect(matchVoiceCommand("Open notifications", "farmer")).toBeNull();
    expect(matchVoiceCommand("Open my profile", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/profile",
    });
    expect(matchVoiceCommand("Switch to seller", "farmer")).toMatchObject({
      type: "switch_role",
      targetRole: "seller",
    });
  });

  test("matches Farmer navigation commands in Telugu", () => {
    expect(matchVoiceCommand("హోమ్", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard",
    });
    expect(matchVoiceCommand("మార్కెట్ ధరలు చూపించు", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/market-prices",
    });
    expect(matchVoiceCommand("మార్కెట్‌ప్లేస్ తెరవండి", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/marketplace",
    });
    expect(matchVoiceCommand("వ్యవసాయ యంత్రాలు", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/machinery",
    });
    expect(matchVoiceCommand("వ్యవసాయ కూలీలు", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/labour",
    });
    expect(matchVoiceCommand("వ్యవసాయ సేవలు", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/farm-services",
    });
    expect(matchVoiceCommand("వ్యవసాయ భూమి", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/farm",
    });
    expect(matchVoiceCommand("ప్రభుత్వ పథకాలు", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/schemes",
    });
    expect(matchVoiceCommand("నోటిఫికేషన్లు", "farmer")).toBeNull();
    expect(matchVoiceCommand("ప్రొఫైల్", "farmer")).toMatchObject({
      type: "navigate",
      href: "/dashboard/profile",
    });
    expect(matchVoiceCommand("విక్రేతగా మారు", "farmer")).toMatchObject({
      type: "switch_role",
      targetRole: "seller",
    });
  });

  test("matches all Seller navigation commands in English and Telugu using redesigned routes", () => {
    expect(matchVoiceCommand("Seller dashboard", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard",
    });
    expect(matchVoiceCommand("My products", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/products",
    });
    expect(matchVoiceCommand("Add product", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/products?action=add",
    });
    expect(matchVoiceCommand("Farmer produce", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/leads",
    });
    expect(matchVoiceCommand("Open my listings", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/listings",
    });
    expect(matchVoiceCommand("Equipment rental", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/equipment",
      labelKey: "seller.equipmentRental",
    });
    expect(matchVoiceCommand("Add equipment rental", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/equipment?action=add",
    });
    expect(matchVoiceCommand("Land management", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/land",
    });
    expect(matchVoiceCommand("Post land", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/land?action=add",
    });
    expect(matchVoiceCommand("Notifications", "seller")).toBeNull();
    expect(matchVoiceCommand("Profile", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/profile",
    });
    expect(matchVoiceCommand("Switch to farmer", "seller")).toMatchObject({
      type: "switch_role",
      targetRole: "farmer",
    });

    expect(matchVoiceCommand("నా ఉత్పత్తులు", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/products",
    });
    expect(matchVoiceCommand("రైతు ఉత్పత్తులు", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/leads",
    });
    expect(matchVoiceCommand("యంత్రాల నిర్వహణ", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/equipment",
    });
    expect(matchVoiceCommand("భూమి నిర్వహణ", "seller")).toMatchObject({
      type: "navigate",
      href: "/dashboard/seller/land",
    });
    expect(matchVoiceCommand("రైతుగా మారు", "seller")).toMatchObject({
      type: "switch_role",
      targetRole: "farmer",
    });
  });

  test("does not match removed modules (community, ai crop advisor)", () => {
    expect(matchVoiceCommand("Open community", "farmer")).toBeNull();
    expect(matchVoiceCommand("AI crop advisor", "farmer")).toBeNull();
    expect(matchVoiceCommand("Open community", "seller")).toBeNull();
  });
});
