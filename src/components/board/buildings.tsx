/**
 * Elevation drawings of the five kinds of property in the inventory.
 * Drawn for illustration: they are property TYPES, never a specific listing.
 * Each building lives in its own box (0..w, 0..h) with the ground at y = h.
 * Used full size on the street (Street.tsx) and small in the register (Glyph.tsx).
 */
import type { Category } from "@/data/inventory";
import type { ReactNode } from "react";

type Part = { d: string };
const L = ({ d }: Part) => <path d={d} pathLength={1} />;

/** Rectangle as a path, so it can be drawn on with pathLength. */
const r = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y}h${w}v${h}h${-w}Z`;
/** Evenly spaced horizontal lines inside a box (slats, louvres). */
const slats = (x: number, y: number, w: number, h: number, gap: number) => {
  let d = "";
  for (let yy = y + gap; yy < y + h - 1; yy += gap) d += `M${x} ${yy}h${w}`;
  return d;
};

export interface BuildingDef {
  w: number;
  h: number;
  /** Closed outline, filled on hover/focus. */
  silhouette: string;
  parts: ReactNode;
}

const warehouse: BuildingDef = {
  w: 300,
  h: 124,
  silhouette: "M0 124V42L150 12L300 42V124Z",
  parts: (
    <>
      <L d="M0 124V42L150 12L300 42V124" />
      <L d="M0 42h300" />
      <L d={r(22, 50, 256, 9)} />
      <L d="M54 50v9M86 50v9M118 50v9M150 50v9M182 50v9M214 50v9M246 50v9" />
      <L d={r(36, 70, 74, 54)} />
      <L d={slats(36, 70, 74, 54, 7)} />
      <L d={r(128, 70, 74, 54)} />
      <L d={slats(128, 70, 74, 54, 7)} />
      <L d={r(236, 86, 24, 38)} />
    </>
  ),
};

const fillingStation: BuildingDef = {
  w: 230,
  h: 110,
  silhouette: "M0 12H186V30H172V58H230V110H0Z",
  parts: (
    <>
      {/* canopy */}
      <L d={r(0, 12, 186, 18)} />
      <L d="M0 21h186" />
      <L d="M46 30v80M140 30v80" />
      {/* pumps */}
      <L d={r(36, 78, 20, 32)} />
      <L d={r(40, 84, 12, 8)} />
      <L d={r(130, 78, 20, 32)} />
      <L d={r(134, 84, 12, 8)} />
      {/* kiosk */}
      <L d="M172 110V58H230V110" />
      <L d="M168 58h66" />
      <L d={r(182, 72, 22, 16)} />
      <L d={r(210, 80, 14, 30)} />
    </>
  ),
};

const flats: BuildingDef = {
  w: 172,
  h: 214,
  silhouette: "M0 214V34H120V12H146V34H172V214Z",
  parts: (
    <>
      {/* overhead water tank on its stand: a Lagos roofline */}
      <L d={r(120, 2, 26, 14)} />
      <L d="M124 16v18M142 16v18" />
      {/* block and parapet */}
      <L d={r(0, 34, 172, 180)} />
      <L d="M0 42h172" />
      <L d="M0 85h172M0 128h172M0 171h172" />
      {/* windows, three upper floors */}
      <L d={r(16, 54, 30, 20)} />
      <L d={r(16, 97, 30, 20)} />
      <L d={r(16, 140, 30, 20)} />
      <L d={r(64, 54, 22, 20)} />
      <L d={r(64, 97, 22, 20)} />
      <L d={r(64, 140, 22, 20)} />
      {/* balconies with railings */}
      <L d={r(104, 50, 52, 35)} />
      <L d="M100 70h60M108 70v15M118 70v15M128 70v15M138 70v15M148 70v15" />
      <L d={r(104, 93, 52, 35)} />
      <L d="M100 113h60M108 113v15M118 113v15M128 113v15M138 113v15M148 113v15" />
      <L d={r(104, 136, 52, 35)} />
      <L d="M100 156h60M108 156v15M118 156v15M128 156v15M138 156v15M148 156v15" />
      {/* ground floor: entrance and windows */}
      <L d={r(72, 182, 28, 32)} />
      <L d="M86 182v32" />
      <L d={r(16, 184, 30, 18)} />
      <L d={r(122, 184, 30, 18)} />
    </>
  ),
};

const house: BuildingDef = {
  w: 276,
  h: 172,
  silhouette: "M-8 62L34 22H156L198 62H190V172H0V62ZM206 172V122L270 112V172Z",
  parts: (
    <>
      {/* main house: hipped roof, two storeys */}
      <L d="M-8 62L34 22H156L198 62Z" />
      <L d={r(0, 62, 190, 110)} />
      <L d="M0 116h190" />
      {/* upper floor */}
      <L d={r(16, 76, 30, 26)} />
      <L d="M31 76v26" />
      <L d={r(144, 76, 30, 26)} />
      <L d="M159 76v26" />
      {/* balcony over the porch */}
      <L d={r(68, 72, 54, 32)} />
      <L d="M62 92h66M72 92v24M84 92v24M95 92v24M106 92v24M118 92v24" />
      {/* porch and door */}
      <L d="M60 116h70M66 116v56M124 116v56" />
      <L d={r(82, 130, 26, 42)} />
      <L d="M95 130v42" />
      {/* ground floor windows */}
      <L d={r(16, 130, 30, 24)} />
      <L d={r(144, 130, 30, 24)} />
      {/* BQ (boys' quarters): single storey, mono-pitch */}
      <L d="M206 172V122L270 112V172" />
      <L d={r(218, 136, 18, 14)} />
      <L d={r(246, 140, 14, 32)} />
    </>
  ),
};

const terrace: BuildingDef = {
  w: 246,
  h: 158,
  silhouette: "M0 158V24H82V18H164V24H246V158Z",
  parts: (
    <>
      <L d="M0 158V24H82V18H164V24H246V158" />
      <L d="M0 32h246" />
      <L d="M82 18V158M164 18V158" />
      <L d="M0 92h246" />
      {[0, 82, 164].map((x) => (
        <g key={x}>
          <L d={r(x + 12, 46, 24, 30)} />
          <L d={r(x + 46, 46, 24, 30)} />
          <L d={`M${x + 8} 76h66`} />
          <L d={r(x + 12, 108, 22, 50)} />
          <L d={`M${x + 23} 108v50`} />
          <L d={r(x + 44, 110, 26, 22)} />
        </g>
      ))}
    </>
  ),
};

const land: BuildingDef = {
  w: 250,
  h: 120,
  silhouette: "M0 120V86H250V120Z",
  parts: (
    <>
      {/* fence wall with piers */}
      <L d={r(0, 90, 250, 30)} />
      <L d="M0 86h250" />
      <L d="M50 86v34M100 86v34M150 86v34M200 86v34" />
      {/* the board itself */}
      <L d={r(70, 14, 112, 50)} />
      <L d="M88 64v22M164 64v22" />
      <text
        x="126"
        y="35"
        textAnchor="middle"
        className="street-sign"
        aria-hidden="true"
      >
        LAND
      </text>
      <text
        x="126"
        y="54"
        textAnchor="middle"
        className="street-sign"
        aria-hidden="true"
      >
        FOR SALE
      </text>
    </>
  ),
};

const office: BuildingDef = {
  w: 150,
  h: 150,
  silhouette: "M0 150V30H150V150Z",
  parts: (
    <>
      {/* roof terrace rail */}
      <L d="M0 30V18h150v12M20 18v12M45 18v12M70 18v12M95 18v12M120 18v12" />
      <L d={r(0, 30, 150, 120)} />
      {/* ribbon windows, three floors */}
      <L d={r(10, 42, 130, 18)} />
      <L d={r(10, 72, 130, 18)} />
      <L d={r(10, 102, 130, 18)} />
      <L d="M42 42v18M75 42v18M108 42v18M42 72v18M75 72v18M108 72v18M42 102v18M75 102v18M108 102v18" />
      <L d={r(58, 126, 34, 24)} />
      <L d="M75 126v24" />
    </>
  ),
};

/** The drawing that best matches a listing's NPC type (falls back to its category). */
export function glyphFor(type: string, category: Category): BuildingDef {
  if (/Filling Stations/.test(type)) return fillingStation;
  if (/Offices/.test(type)) return office;
  return GLYPH[category];
}

export const BUILDINGS: Record<Category, BuildingDef[]> = {
  commercial: [warehouse, fillingStation],
  flats: [flats],
  houses: [house],
  terraces: [terrace],
  land: [land],
};

/** The single building used to represent each kind in the register. */
export const GLYPH: Record<Category, BuildingDef> = {
  commercial: warehouse,
  flats,
  houses: house,
  terraces: terrace,
  land,
};

/** A coconut palm for scale between the houses: not a property. */
export const palm = (
  <>
    <L d="M14 120C12 92 16 62 24 36" />
    <L d="M24 36C14 26 4 26 -6 34" />
    <L d="M24 36C20 22 12 14 2 12" />
    <L d="M24 36C30 20 40 14 52 14" />
    <L d="M24 36C38 28 50 32 58 42" />
    <L d="M24 36C26 26 26 18 22 6" />
  </>
);
