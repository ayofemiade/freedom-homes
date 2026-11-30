"use client";
import {
  CATEGORY_LABEL,
  STREET_ORDER,
  categoryCounts,
  type Category,
} from "@/data/inventory";
import { showInRegister } from "@/lib/filter-store";
import { BUILDINGS, palm } from "./buildings";
import "./street.css";

/* ---------- lay the street out once, at module load ---------- */
const MARGIN = 28;
const GAP = 64;
const GROUND = 226;

type Placed = {
  cat: Category | null;
  x: number;
  w: number;
  h: number;
  node: React.ReactNode;
  sil?: string;
};
const placed: Placed[] = [];
const spans: { cat: Category; x: number; w: number }[] = [];
let x = MARGIN;
STREET_ORDER.forEach((cat, ci) => {
  const start = x;
  BUILDINGS[cat].forEach((b, bi) => {
    if (bi > 0) x += 40;
    placed.push({ cat, x, w: b.w, h: b.h, node: b.parts, sil: b.silhouette });
    x += b.w;
  });
  spans.push({ cat, x: start, w: x - start });
  // A palm between the houses and the terraces, for scale.
  if (cat === "houses") {
    x += 26;
    placed.push({ cat: null, x, w: 60, h: 120, node: palm });
    x += 40;
  }
  x += ci < STREET_ORDER.length - 1 ? GAP : 0;
});
const W = x + MARGIN;
const H = GROUND + 2;

export default function Street({
  caption,
  hint,
}: {
  caption: string;
  hint: string;
}) {
  return (
    <div className="street-scroll" role="group" aria-labelledby="street-title">
      <p id="street-title" className="sr-only">
        Property types on Freedom Homes&apos; listings. Choose one to filter the
        property register.
      </p>
      <div className="street" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg
          className="street-svg draw"
          viewBox={`0 0 ${W} ${H}`}
          aria-hidden="true"
          focusable="false"
          preserveAspectRatio="xMidYMax meet"
        >
          {placed.map((p, i) => (
            <g
              key={i}
              data-cat={p.cat ?? undefined}
              transform={`translate(${p.x} ${GROUND - p.h})`}
              style={{ "--b": i } as React.CSSProperties}
            >
              {p.sil ? <path className="sil" d={p.sil} /> : null}
              {p.node}
            </g>
          ))}
          {/* The street carries on past the screen's edge on wide layouts. */}
          <path
            className="ground ground-bleed"
            d={`M${-W * 2} ${GROUND}H${W * 3}`}
            pathLength={1}
          />
          <path
            className="ground ground-local"
            d={`M0 ${GROUND}H${W}`}
            pathLength={1}
          />
        </svg>
        <ul className="street-buttons">
          {spans.map((s) => (
            <li
              key={s.cat}
              style={{
                left: `${(s.x / W) * 100}%`,
                width: `${(s.w / W) * 100}%`,
              }}
            >
              <button
                type="button"
                data-cat={s.cat}
                onClick={() => showInRegister({ category: s.cat })}
              >
                <span className="street-label">
                  <span>{CATEGORY_LABEL[s.cat]}</span>
                  <span className="street-count">{categoryCounts[s.cat]}</span>
                </span>
                <span className="sr-only">
                  {" "}
                  listings: show them in the property register
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p className="street-caption t-meta">
        <span className="street-hint" aria-hidden="true">
          {hint}
        </span>
        {caption}
      </p>
    </div>
  );
}
