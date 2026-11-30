"use client";
import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  CATEGORY_LABEL,
  DOCUMENT_ORDER,
  areas,
  listings,
  SNAPSHOT_DATE,
  totals,
  type Category,
} from "@/data/inventory";
import { find as copy } from "@/data/copy";
import {
  DEFAULT_FILTERS,
  setFilters,
  useFilters,
  type Filters,
  type ModeFilter,
} from "@/lib/filter-store";
import { waLink } from "@/lib/whatsapp";
import { Arrow, NewTab } from "@/components/ui/Icons";
import {
  applyFilters,
  bandsFor,
  isFiltered,
  SALE_BANDS,
  RENT_BANDS,
} from "./filters";
import FindRow from "./FindRow";
import "./find.css";

const PAGE = 10;
type FlipApi = typeof import("gsap/Flip").Flip;

export default function Find() {
  const f = useFilters();
  const results = useMemo(() => applyFilters(listings, f), [f]);
  const [shown, setShown] = useState(PAGE);
  const [lastFilters, setLastFilters] = useState(f);
  const [panelOpen, setPanelOpen] = useState(false);
  const uid = useId();

  // New filters → start again from the first page (derived during render, no effect).
  if (lastFilters !== f) {
    setLastFilters(f);
    setShown(PAGE);
  }

  /* ---------- FLIP: rows settle into their new order ---------- */
  const listRef = useRef<HTMLOListElement>(null);
  const flip = useRef<FlipApi | null>(null);
  const flipState = useRef<ReturnType<FlipApi["getState"]> | null>(null);
  const loadFlip = () => {
    if (
      flip.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    void Promise.all([import("gsap"), import("gsap/Flip")]).then(([g, m]) => {
      g.gsap.registerPlugin(m.Flip);
      flip.current = m.Flip;
      flipState.current = m.Flip.getState(listRef.current?.children ?? []);
    });
  };
  useLayoutEffect(() => {
    const F = flip.current;
    const rows = listRef.current?.children;
    if (!F || !rows) return;
    if (flipState.current) {
      F.from(flipState.current, {
        targets: rows,
        duration: 0.32,
        ease: "power2.out",
        absolute: false,
      });
    }
    flipState.current = F.getState(rows);
  }, [results, shown]);

  const visible = results.slice(0, shown);
  const filtered = isFiltered(f);
  const activeCount = [f.category, f.area, f.budget, f.papers].filter(
    Boolean,
  ).length;
  const bands = bandsFor(f.mode);
  const update = (next: Partial<Filters>) => setFilters(next);

  return (
    <section
      id="find"
      aria-labelledby="find-title"
      className="bg-paper py-[clamp(64px,9vw,128px)]"
    >
      <div className="wrap">
        <div className="grid grid-cols-4 gap-x-[var(--gutter)] md:grid-cols-6 lg:grid-cols-12">
          <h2
            id="find-title"
            tabIndex={-1}
            className="t-head col-span-4 outline-none md:col-span-6 lg:col-span-5"
          >
            {copy.title}
          </h2>
          <p className="t-lead text-ink-2 col-span-4 mt-4 max-w-[38ch] md:col-span-5 lg:col-span-5 lg:col-start-8 lg:mt-2">
            {copy.lead}
          </p>
        </div>

        {/* ---------- controls ---------- */}
        <form
          className="find-controls border-ink bg-paper mt-10 border-y py-4"
          onSubmit={(e) => e.preventDefault()}
          onPointerEnter={loadFlip}
          onFocus={loadFlip}
          aria-label="Filter listings"
        >
          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <fieldset className="shrink-0">
              <legend className="t-meta text-ink-2 mb-1.5">Looking to</legend>
              <div className="seg flex">
                {(
                  [
                    ["all", `All ${totals.all}`],
                    ["sale", `Buy ${totals.sale}`],
                    ["rent", `Rent ${totals.rent}`],
                  ] as [ModeFilter, string][]
                ).map(([value, label]) => (
                  <label key={value}>
                    <input
                      type="radio"
                      name={`${uid}-mode`}
                      value={value}
                      checked={f.mode === value}
                      onChange={() => update({ mode: value })}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <button
              type="button"
              className="act-line min-h-[44px] lg:hidden"
              aria-expanded={panelOpen}
              aria-controls={`${uid}-panel`}
              onClick={() => setPanelOpen((o) => !o)}
            >
              Filters{activeCount ? ` (${activeCount})` : ""}
            </button>

            <div
              id={`${uid}-panel`}
              className={`${panelOpen ? "grid" : "hidden"} w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:w-auto lg:flex-1 lg:flex-wrap lg:items-end lg:gap-x-6`}
            >
              <Select
                label="Kind"
                value={f.category}
                onChange={(v) => update({ category: v as Category | "" })}
                options={[
                  ["", "All kinds"],
                  ...(Object.keys(CATEGORY_LABEL) as Category[]).map(
                    (c) => [c, CATEGORY_LABEL[c]] as [string, string],
                  ),
                ]}
              />
              <Select
                label="Area"
                value={f.area}
                onChange={(v) => update({ area: v })}
                options={[
                  ["", "All 20 areas"],
                  ...areas
                    .slice()
                    .sort((a, b) => a.area.localeCompare(b.area))
                    .map(
                      (a) =>
                        [a.area, `${a.area} (${a.count})`] as [string, string],
                    ),
                ]}
              />
              <Select
                label="Budget"
                value={f.budget}
                disabled={f.mode === "all"}
                hint={f.mode === "all" ? "Choose buy or rent first" : undefined}
                onChange={(v) => update({ budget: v })}
                options={[
                  ["", "Any budget"],
                  ...bands.map((b) => [b.id, b.label] as [string, string]),
                ]}
              />
              <Select
                label="Title document"
                value={f.papers}
                onChange={(v) => update({ papers: v as Filters["papers"] })}
                options={[
                  ["", "Any, or not stated"],
                  ["stated", "Any document stated"],
                  ...DOCUMENT_ORDER.map((d) => [d, d] as [string, string]),
                ]}
              />
              <Select
                label="Sort"
                value={f.sort}
                onChange={(v) => update({ sort: v as Filters["sort"] })}
                options={[
                  ["price-asc", "Price, low to high"],
                  ["price-desc", "Price, high to low"],
                  ["newest", "Newest posted"],
                ]}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
            <p
              className="t-price text-[1.25rem]"
              aria-live="polite"
              aria-atomic="true"
            >
              {results.length} {results.length === 1 ? "listing" : "listings"}
              {f.mode === "all" && f.sort !== "newest" ? (
                <span className="t-meta text-ink-2 ml-2 font-normal">
                  lettings listed before sales
                </span>
              ) : null}
            </p>
            {filtered ? (
              <button
                type="button"
                className="link-quiet min-h-[44px] text-[0.9375rem]"
                onClick={() => setFilters(DEFAULT_FILTERS, { reset: true })}
              >
                Clear filters
              </button>
            ) : null}
          </div>
        </form>

        {/* ---------- register ---------- */}
        {results.length ? (
          <ol
            ref={listRef}
            className="find-list @container"
            aria-label="Listings"
          >
            {visible.map((l) => (
              <FindRow key={l.ref} listing={l} />
            ))}
          </ol>
        ) : (
          <Empty f={f} />
        )}

        {shown < results.length ? (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              className="act-line"
              onClick={() => setShown((s) => s + PAGE)}
            >
              Show {Math.min(PAGE, results.length - shown)} more
              <span className="text-ink-2 font-normal">
                ({results.length - shown} left)
              </span>
            </button>
          </div>
        ) : null}

        <p className="t-meta text-ink-2 mt-10 max-w-[70ch]">{copy.dataNote}</p>
      </div>
    </section>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
  disabled,
  hint,
}: {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (v: string) => void;
  disabled?: boolean;
  hint?: string;
}) {
  const id = useId();
  return (
    <div className="min-w-0 lg:min-w-[10.5rem]">
      <label htmlFor={id} className="t-meta text-ink-2 mb-1.5 block">
        {label}
      </label>
      <select
        id={id}
        value={value}
        disabled={disabled}
        aria-describedby={hint ? `${id}-hint` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className="field w-full"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
      {hint ? (
        <span id={`${id}-hint`} className="sr-only">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

function Empty({ f }: { f: Filters }) {
  const band = [...SALE_BANDS, ...RENT_BANDS].find((b) => b.id === f.budget);
  const want =
    `Hello Freedom Homes, I'm looking to ${f.mode === "rent" ? "rent" : f.mode === "sale" ? "buy" : "buy or rent"} ` +
    `${f.category ? CATEGORY_LABEL[f.category as Category].toLowerCase() : "a property"}` +
    `${f.area ? ` in ${f.area}` : " in Lagos"}${band ? `, budget ${band.label.toLowerCase()}` : ""}` +
    `${f.papers ? `, with ${f.papers === "stated" ? "a stated title document" : f.papers}` : ""}. ` +
    `Do you have anything suitable?`;
  return (
    <div className="border-ink/80 bg-wall mt-8 border p-[clamp(24px,4vw,48px)]">
      <p className="t-head text-[clamp(1.8rem,3.4vw,2.8rem)]">
        Nothing in the snapshot matches.
      </p>
      <p className="text-ink-2 mt-4 max-w-[52ch]">
        These are only the listings recorded on {SNAPSHOT_DATE}. Freedom Homes
        may have something that isn&apos;t listed. Send them exactly what
        you&apos;re looking for:
      </p>
      <blockquote className="border-ink mt-5 max-w-[60ch] border-l-2 pl-4 italic">
        {want}
      </blockquote>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a
          href={waLink(want)}
          target="_blank"
          rel="noopener"
          className="act-red"
        >
          Ask on WhatsApp <Arrow />
          <NewTab />
        </a>
        <button
          type="button"
          className="act-line"
          onClick={() => setFilters(DEFAULT_FILTERS, { reset: true })}
        >
          Clear filters
        </button>
      </div>
    </div>
  );
}
