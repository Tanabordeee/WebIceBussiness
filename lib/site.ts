// Single source of truth for business facts used in UI, metadata and JSON-LD.
export const SITE = {
  url: "https://www.tpices.com",
  name: "ร้านโก๋น้ำแข็ง",
  phone: "089-444-8455",
  phoneIntl: "+66894448455",
  facebookUrl: "https://www.facebook.com/Koicesupplier",
  // Opened from the shop's LINE QR code. Customers can also add the shop by phone number.
  lineUrl: "https://line.me/ti/p/vw05pi37nf",
  opens: "05:00",
  closes: "20:00",
  address: {
    street: "50/5 หมู่2 ถนน 345",
    subdistrict: "บางคูวัด",
    district: "เมืองปทุมธานี",
    province: "ปทุมธานี",
    postalCode: "12000",
  },
  // Matches the Google Maps pin embedded on the site.
  geo: { latitude: 13.9578, longitude: 100.4996 },
  logo: "/android-chrome-512x512.png",
} as const;

export const FULL_ADDRESS = `${SITE.address.street} ต.${SITE.address.subdistrict} อ.${SITE.address.district} จ.${SITE.address.province} ${SITE.address.postalCode}`;

export const HOURS_TEXT = `${SITE.opens}–${SITE.closes} น.`;

export const lineUrl = SITE.lineUrl;

// The shop delivers ONLY within ต.บางคูวัด. Outside that area customers call first.
export const DELIVERY_AREA = "ตำบลบางคูวัด อำเภอเมืองปทุมธานี";
export const DELIVERY_NOTE = "ส่งถึงที่เฉพาะในตำบลบางคูวัด";

export const ICE_TYPES = [
  { name: "น้ำแข็งหลอดเล็ก", anchor: "small-tube-ice" },
  { name: "น้ำแข็งหลอดใหญ่", anchor: "large-tube-ice" },
  { name: "น้ำแข็งซอง", anchor: "bag-ice" },
  { name: "น้ำแข็งป่น", anchor: "crushed-ice" },
  { name: "น้ำแข็งแพ็ค", anchor: "pack-ice" },
] as const;
