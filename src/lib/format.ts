const naira = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });

/** Full figure, as buyers read it: ₦7,000,000,000 */
export function nairaFull(n: number): string {
  return `₦${naira.format(n)}`;
}

/** Short figure for ladders and ranges: ₦7bn, ₦4.5bn, ₦380m, ₦3m, ₦100k */
export function nairaShort(n: number): string {
  if (n >= 1e9) return `₦${trim(n / 1e9)}bn`;
  if (n >= 1e6) return `₦${trim(n / 1e6)}m`;
  if (n >= 1e3) return `₦${trim(n / 1e3)}k`;
  return `₦${n}`;
}

function trim(v: number): string {
  return v >= 100
    ? Math.round(v).toString()
    : (Math.round(v * 10) / 10).toString();
}

/** "per annum" stays as listed; anything unusual is flagged as "as listed". */
export function periodLabel(period: string | null): string | null {
  if (!period) return null;
  return period === "per annum" ? "per annum" : `${period} (as listed)`;
}

export function placeLine(locality: string | null, area: string): string {
  return locality ? `${locality}, ${area}` : area;
}
