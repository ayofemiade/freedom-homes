import { range } from "@/data/copy";
import { RANGE_REFS } from "@/data/featured";
import { CATEGORY_LABEL, byRef } from "@/data/inventory";
import { nairaShort } from "@/lib/format";
import Board from "./Board";
import Ladder from "./Ladder";

export default function Range() {
  const boards = RANGE_REFS.map((ref) => byRef(ref));
  const rungs = boards.map((l) => ({
    id: `board-${l.ref}`,
    price: nairaShort(l.priceNaira) + (l.mode === "rent" ? "/yr" : ""),
    name: `${CATEGORY_LABEL[l.category]}, ${l.locality ?? l.area}`,
  }));

  return (
    <section
      id="range"
      aria-labelledby="range-title"
      className="border-ink border-t py-[clamp(64px,10vw,140px)]"
    >
      <div className="wrap grid grid-cols-4 gap-x-[var(--gutter)] md:grid-cols-6 lg:grid-cols-12">
        <div className="col-span-4 md:col-span-6 lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
            <h2 id="range-title" className="t-head">
              {range.title}
            </h2>
            <p className="t-lead text-ink-2 mt-5 max-w-[30ch]">{range.lead}</p>
            <Ladder rungs={rungs} />
          </div>
        </div>
        <div className="col-span-4 mt-10 space-y-[clamp(24px,3vw,40px)] md:col-span-6 lg:col-span-8 lg:mt-0">
          {boards.map((l) => (
            <Board key={l.ref} listing={l} id={`board-${l.ref}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
