/**
 * All page copy. Lines marked `// pending` are MoyoCode's draft and need Freedom Homes' approval.
 * Figures are interpolated from inventory.ts, never typed by hand.
 */
import { SNAPSHOT_DATE, areas, totals } from "./inventory";

export const conceptStrip = {
  long:
    `Independent design concept by MoyoCode. Not the official Freedom Homes website. ` +
    `Listings from a ${SNAPSHOT_DATE} snapshot, not live.`,
  short:
    "Design concept by MoyoCode, not the official Freedom Homes site. Listings: 30 Nov 2026 snapshot.",
};

export const hero = {
  // pending: board lettering
  lines: [
    "Houses, flats, land",
    "and warehouses.",
    "For sale and to let",
    "across Lagos.",
  ],
  linesNarrow: [
    "Houses, flats,",
    "land and",
    "warehouses.",
    "For sale and",
    "to let across",
    "Lagos.",
  ],
  // pending
  lead:
    `Freedom Homes lists ${totals.all} properties across ${areas.length} areas of Lagos, ` +
    `from a ₦3m-a-year mini flat to development land at Eko Atlantic. ` +
    `Our office is on Adeyemo Akapo Street, Omole Phase 1.`,
  streetCaption:
    "Drawing of property types, not specific listings. Choose a building to see those listings.",
  streetHint: "Swipe along the street →",
};

export const range = {
  title: "The range",
  // pending
  lead: "Six listings from the inventory, cheapest first. Each gets the same board.",
};

export const find = {
  title: "Find a property",
  // pending
  lead: `All ${totals.all} listings in the snapshot. Filter, then enquire on WhatsApp.`,
  dataNote:
    `Listings as recorded on Nigeria Property Centre on ${SNAPSHOT_DATE}. ` +
    `Availability and prices may have changed. Confirm with Freedom Homes.`,
};

export const areasCopy = {
  title: "Areas",
  // pending
  lead: `The office is in Omole Phase 1. The listings reach ${areas.length} areas of Lagos.`,
};

export const commercial = {
  title: "Commercial and land",
  // pending
  lead:
    "Warehouses in Ikeja and Ilupeju, two filling stations in Ketu, land in Lekki and " +
    "Eko Atlantic, and an office to let in Omole.",
};

export const papers = {
  // pending
  statement: [
    "In Lagos, people paint",
    "“This house is not for sale”",
    "on their walls.",
  ],
  statementNarrow: [
    "In Lagos,",
    "people paint",
    "“This house",
    "is not for sale”",
    "on their walls.",
  ],
  // pending
  lead: "We’d rather letter what the papers say.",
  // pending legal wording: general descriptions, to be reviewed by a Nigerian property lawyer.
  meanings: {
    "C of O":
      "Certificate of Occupancy, issued by the state under the Land Use Act. It records a statutory right of occupancy.",
    "Global C of O":
      "One Certificate of Occupancy covering a larger parcel, such as an estate, from which plots are sold.",
    "Governor's Consent":
      "The governor’s consent to a transfer of an interest in land that already holds a title.",
    "Registered Conveyance":
      "A registered deed of conveyance, common for titles that predate the Land Use Act of 1978.",
    none: "The listing names no document. Ask which papers exist before you inspect.",
  },
  disclaimer:
    `Documents are as stated in each listing on ${SNAPSHOT_DATE}. This website does not verify them. ` +
    `Before you pay anything, have your own lawyer search the title at the Lagos State Lands Registry.`,
};

export const enquire = {
  // pending
  title: "The last line of every board is a phone number.",
  composerNote:
    "This opens WhatsApp with your message. Nothing is sent from this page.",
};
