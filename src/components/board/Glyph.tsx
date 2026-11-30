import type { Category } from "@/data/inventory";
import { GLYPH, glyphFor } from "./buildings";

/** The street's drawing of a kind, small: used in register rows. Decorative. */
export default function Glyph({
  category,
  type,
  className = "",
}: {
  category: Category;
  /** NPC type: picks the filling station or office drawing where it applies. */
  type?: string;
  className?: string;
}) {
  const b = type ? glyphFor(type, category) : GLYPH[category];
  const pad = 10;
  return (
    <svg
      className={`glyph ${className}`}
      viewBox={`${-pad} ${-pad} ${b.w + pad * 2} ${b.h + pad * 2}`}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMax meet"
    >
      {b.parts}
      <path d={`M${-pad} ${b.h}H${b.w + pad}`} />
    </svg>
  );
}
