"use client";
/**
 * One tiny external store shared by the islands that steer the register
 * (street, areas, papers, commercial) and the register itself (Find).
 */
import { useSyncExternalStore } from "react";
import type { Category, Mode, TitleDocument } from "@/data/inventory";

export type ModeFilter = "all" | Mode;
export type Sort = "price-asc" | "price-desc" | "newest";

export interface Filters {
  mode: ModeFilter;
  category: Category | "";
  area: string;
  budget: string;
  /** "" = any, "stated" = any stated document, or one specific document */
  papers: "" | "stated" | TitleDocument;
  sort: Sort;
}

export const DEFAULT_FILTERS: Filters = {
  mode: "all",
  category: "",
  area: "",
  budget: "",
  papers: "",
  sort: "newest",
};

let state: Filters = DEFAULT_FILTERS;
const listeners = new Set<() => void>();

export function setFilters(next: Partial<Filters>, { reset = false } = {}) {
  state = { ...(reset ? DEFAULT_FILTERS : state), ...next };
  if ("mode" in next && !("budget" in next)) state = { ...state, budget: "" };
  listeners.forEach((l) => l());
}

export function useFilters(): Filters {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
    () => DEFAULT_FILTERS,
  );
}

/** Set filters from anywhere on the page, then bring the register into view. */
export function showInRegister(next: Partial<Filters>) {
  setFilters(next, { reset: true });
  const target = document.getElementById("find");
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  });
  // Move focus to the register heading so keyboard and screen-reader users land there too.
  const heading = document.getElementById("find-title");
  heading?.focus({ preventScroll: true });
}
