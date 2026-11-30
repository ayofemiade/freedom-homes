/**
 * Freedom Homes inventory: a research snapshot, NOT live data.
 * Source: FreedomHomes_listings.xlsx (Nigeria Property Centre, 30 Nov 2026), converted to
 * listings.json by research tooling. To update: replace listings.json; everything below is derived.
 * A future CMS/database only needs to return Listing[].
 */
import raw from "./listings.json";

export const SNAPSHOT_DATE = "30 November 2026";

export type Mode = "sale" | "rent";
export type Category = "houses" | "terraces" | "flats" | "land" | "commercial";

export type TitleDocument =
  "C of O" | "Global C of O" | "Governor's Consent" | "Registered Conveyance";

type RawListing = (typeof raw)[number];

export interface Listing {
  /** Stable internal reference, derived from the NPC listing id. */
  ref: string;
  npcRef: string;
  title: string;
  mode: Mode;
  /** NPC property type, as listed (e.g. "Houses / Detached Duplexes"). */
  type: string;
  category: Category;
  state: string;
  area: string;
  locality: string | null;
  priceNaira: number;
  /** e.g. "per annum"; null for sale prices. */
  pricePeriod: string | null;
  /** Title document as stated in the listing (normalised), or null when none is stated. */
  titleDocument: TitleDocument | null;
  /** Parsed from the listing title only; null when the title does not say. */
  bedrooms: number | null;
  sizeSqm: number | null;
  posted: string;
  sourceUrl: string;
  /** Listing photographs. Empty until Freedom Homes supplies or approves them. */
  photos: string[];
}

export const CATEGORY_LABEL: Record<Category, string> = {
  houses: "Houses",
  terraces: "Terraces & semis",
  flats: "Flats",
  land: "Land",
  commercial: "Commercial",
};

/** Order the categories appear on the street, left to right. */
export const STREET_ORDER: Category[] = [
  "commercial",
  "flats",
  "houses",
  "terraces",
  "land",
];

/**
 * Category rule (documented in docs/RESEARCH.md):
 * Commercial/* and Land/* by NPC type; semi-detached or terraced → terraces;
 * flats, blocks of flats, mini flats → flats; unspecified "Houses" are read from the title;
 * detached duplexes and bungalows → houses.
 */
function categorise(type: string, title: string): Category {
  if (type.startsWith("Commercial")) return "commercial";
  if (type.startsWith("Land")) return "land";
  if (/semi[- ]?detached/i.test(title) || /Terraced|Semi Detached/.test(type))
    return "terraces";
  if (/Flats|Block Of Flats/.test(type)) return "flats";
  if (type === "Houses") {
    if (/flat/i.test(title)) return "flats";
    if (/terrace/i.test(title)) return "terraces";
  }
  return "houses";
}

/** Tidy NPC's lower-case locality slugs ("Gra" → "GRA", "Opic" → "OPIC"). */
function tidyPlace(place: string | null): string | null {
  if (!place) return null;
  return place.replace(/\bGra\b/g, "GRA").replace(/\bOpic\b/g, "OPIC");
}

function toListing(r: RawListing): Listing {
  return {
    ref: r.ref,
    npcRef: r.npcRef,
    title: r.title,
    mode: r.mode as Mode,
    type: r.type,
    category: categorise(r.type, r.title),
    state: r.state,
    area: tidyPlace(r.area) ?? r.state,
    locality: tidyPlace(r.locality),
    priceNaira: r.priceNaira,
    pricePeriod: r.pricePeriod,
    titleDocument: (r.titleDocument as TitleDocument | null) ?? null,
    bedrooms: r.bedroomsFromTitle,
    sizeSqm: r.sizeSqmFromTitle,
    posted: r.posted,
    sourceUrl: r.sourceUrl,
    photos: [],
  };
}

export const listings: Listing[] = raw.map(toListing);

export const byRef = (ref: string): Listing => {
  const found = listings.find((l) => l.ref === ref);
  if (!found) throw new Error(`Unknown listing ref ${ref}`);
  return found;
};

/* ---------- aggregates (computed, never typed by hand) ---------- */

export const totals = {
  all: listings.length,
  sale: listings.filter((l) => l.mode === "sale").length,
  rent: listings.filter((l) => l.mode === "rent").length,
  withDocument: listings.filter((l) => l.titleDocument).length,
  withoutDocument: listings.filter((l) => !l.titleDocument).length,
};

export const categoryCounts = Object.fromEntries(
  (Object.keys(CATEGORY_LABEL) as Category[]).map((c) => [
    c,
    listings.filter((l) => l.category === c).length,
  ]),
) as Record<Category, number>;

export const DOCUMENT_ORDER: TitleDocument[] = [
  "C of O",
  "Global C of O",
  "Governor's Consent",
  "Registered Conveyance",
];

export const documentCounts = Object.fromEntries(
  DOCUMENT_ORDER.map((d) => [
    d,
    listings.filter((l) => l.titleDocument === d).length,
  ]),
) as Record<TitleDocument, number>;

export interface AreaSummary {
  area: string;
  state: string;
  count: number;
  saleMin: number | null;
  saleMax: number | null;
  localities: Record<string, number>;
}

export const areas: AreaSummary[] = Object.values(
  listings.reduce<Record<string, AreaSummary>>((acc, l) => {
    const a = (acc[l.area] ??= {
      area: l.area,
      state: l.state,
      count: 0,
      saleMin: null,
      saleMax: null,
      localities: {},
    });
    a.count += 1;
    if (l.mode === "sale") {
      a.saleMin =
        a.saleMin === null ? l.priceNaira : Math.min(a.saleMin, l.priceNaira);
      a.saleMax =
        a.saleMax === null ? l.priceNaira : Math.max(a.saleMax, l.priceNaira);
    }
    if (l.locality)
      a.localities[l.locality] = (a.localities[l.locality] ?? 0) + 1;
    return acc;
  }, {}),
).sort((a, b) => b.count - a.count || a.area.localeCompare(b.area));
