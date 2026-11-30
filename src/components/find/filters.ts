import type { Listing } from "@/data/inventory";
import type { Filters, ModeFilter } from "@/lib/filter-store";

export interface Band {
  id: string;
  label: string;
  min: number;
  max: number;
}

export const SALE_BANDS: Band[] = [
  { id: "s1", label: "Under ₦100m", min: 0, max: 99_999_999 },
  { id: "s2", label: "₦100m – ₦300m", min: 100_000_000, max: 300_000_000 },
  { id: "s3", label: "₦300m – ₦1bn", min: 300_000_001, max: 1_000_000_000 },
  { id: "s4", label: "Over ₦1bn", min: 1_000_000_001, max: Infinity },
];

export const RENT_BANDS: Band[] = [
  { id: "r1", label: "Under ₦5m a year", min: 0, max: 4_999_999 },
  { id: "r2", label: "₦5m – ₦15m a year", min: 5_000_000, max: 15_000_000 },
  { id: "r3", label: "Over ₦15m a year", min: 15_000_001, max: Infinity },
];

export function bandsFor(mode: ModeFilter): Band[] {
  if (mode === "sale") return SALE_BANDS;
  if (mode === "rent") return RENT_BANDS;
  return [];
}

const posted = (l: Listing) => Date.parse(l.posted);

export function applyFilters(all: Listing[], f: Filters): Listing[] {
  const band = [...SALE_BANDS, ...RENT_BANDS].find((b) => b.id === f.budget);
  const out = all.filter(
    (l) =>
      (f.mode === "all" || l.mode === f.mode) &&
      (!f.category || l.category === f.category) &&
      (!f.area || l.area === f.area) &&
      (!band ||
        (l.mode === (band.id.startsWith("s") ? "sale" : "rent") &&
          l.priceNaira >= band.min &&
          l.priceNaira <= band.max)) &&
      (!f.papers ||
        (f.papers === "stated"
          ? l.titleDocument !== null
          : l.titleDocument === f.papers)),
  );
  // Annual rents and sale prices are not comparable: lettings group apart from sales.
  const group = (l: Listing) => (l.mode === "rent" ? 0 : 1);
  const cmp: Record<Filters["sort"], (a: Listing, b: Listing) => number> = {
    "price-asc": (a, b) => group(a) - group(b) || a.priceNaira - b.priceNaira,
    "price-desc": (a, b) => group(b) - group(a) || b.priceNaira - a.priceNaira,
    newest: (a, b) => posted(b) - posted(a),
  };
  return out.sort(cmp[f.sort]);
}

export function isFiltered(f: Filters): boolean {
  return (
    f.mode !== "all" || !!f.category || !!f.area || !!f.budget || !!f.papers
  );
}
