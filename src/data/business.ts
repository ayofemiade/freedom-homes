/** Confirmed business facts only (docs/RESEARCH.md). Nothing here is invented. */
export const business = {
  name: "Freedom Homes",
  street: "Adeyemo Akapo Street",
  estate: "Omole Estate Phase 1",
  district: "Ikeja",
  city: "Lagos",
  country: "Nigeria",
  /** The number that replied during research. */
  whatsapp: {
    display: "0803 319 5765",
    e164: "+2348033195765",
    wa: "2348033195765",
  },
  phone: { display: "0802 896 5257", e164: "+2348028965257" },
  npcYears: 9,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Adeyemo+Akapo+Street%2C+Omole+Estate+Phase+1%2C+Ikeja%2C+Lagos",
} as const;

export const addressLine = `${business.street}, ${business.estate}, ${business.district}, ${business.city}`;
