import { commercial } from "@/data/copy";
import { COMMERCIAL_REFS, LAND_BOARD_REF } from "@/data/featured";
import { byRef, categoryCounts } from "@/data/inventory";
import { nairaFull } from "@/lib/format";
import { EnquireLink, SourceLink } from "@/components/ui/Action";
import FilterButton from "@/components/ui/FilterButton";
import { Arrow } from "@/components/ui/Icons";
import { ModeTag } from "@/components/range/Board";
import Glyph from "@/components/board/Glyph";
import FindRow from "@/components/find/FindRow";
import "@/components/find/find.css";

export default function Commercial() {
  const land = byRef(LAND_BOARD_REF);
  const rows = COMMERCIAL_REFS.map((r) => byRef(r));

  return (
    <section
      id="commercial"
      aria-labelledby="commercial-title"
      className="border-ink border-t py-[clamp(64px,10vw,140px)]"
    >
      <div className="wrap">
        <h2 id="commercial-title" className="t-head">
          {commercial.title}
        </h2>

        <div className="mt-10 grid grid-cols-4 gap-x-[var(--gutter)] gap-y-10 md:grid-cols-6 lg:grid-cols-12">
          {/* The board Lagos knows best. */}
          <article
            data-reveal
            aria-labelledby="land-board-title"
            className="board border-ink/80 bg-paper col-span-4 flex flex-col border md:col-span-6 lg:col-span-8"
          >
            <div className="flex items-center justify-between gap-4 px-[clamp(20px,3vw,44px)] pt-[clamp(20px,2.6vw,36px)]">
              <ModeTag mode={land.mode} />
              <span className="t-meta text-ink-2">Ref {land.ref}</span>
            </div>
            <h3
              id="land-board-title"
              className="land-board t-board flex-1 px-[clamp(20px,3vw,44px)] pt-[clamp(20px,3vw,40px)]"
            >
              <span className="sr-only">{land.title}, Eko Atlantic City: </span>
              <span aria-hidden="true">
                <span className="letter-line">Land</span>
                <span
                  className="letter-line"
                  style={{ "--i": 1 } as React.CSSProperties}
                >
                  3,356 sqm
                </span>
                <span
                  className="letter-line land-board-place"
                  style={{ "--i": 2 } as React.CSSProperties}
                >
                  Eko Atlantic City
                </span>
              </span>
            </h3>
            <dl className="border-rule mt-[clamp(24px,3vw,40px)] grid grid-cols-1 border-t sm:grid-cols-[1.3fr_1fr]">
              <div className="border-rule border-b px-[clamp(20px,3vw,44px)] py-4 sm:border-r sm:border-b-0">
                <dt className="t-meta text-ink-2">Asking price</dt>
                <dd className="t-price mt-1 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight">
                  {nairaFull(land.priceNaira)}
                </dd>
              </div>
              <div className="px-[clamp(20px,3vw,44px)] py-4">
                <dt className="t-meta text-ink-2">Title document</dt>
                <dd className="mt-1 font-semibold [font-stretch:90%]">
                  {land.titleDocument}{" "}
                  <span className="text-ink-2 font-normal">
                    (stated in listing)
                  </span>
                </dd>
              </div>
            </dl>
            <div className="border-ink/80 flex flex-wrap items-center justify-between gap-x-6 border-t px-[clamp(20px,3vw,44px)] py-2">
              <EnquireLink listing={land} />
              <SourceLink listing={land} className="text-ink-2" />
            </div>
          </article>

          <div className="col-span-4 flex flex-col md:col-span-6 lg:col-span-4">
            <p className="t-lead text-ink-2 max-w-[34ch]">{commercial.lead}</p>
            <div className="mt-auto pt-10">
              <div className="border-ink flex items-end gap-6 border-b pb-0">
                <Glyph category="commercial" className="commercial-glyph" />
                <Glyph category="land" className="commercial-glyph" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <FilterButton
                  filters={{ category: "commercial" }}
                  className="act-line justify-between"
                  hint=" listings: show them in the register"
                >
                  Commercial{" "}
                  <span className="t-price">{categoryCounts.commercial}</span>
                </FilterButton>
                <FilterButton
                  filters={{ category: "land" }}
                  className="act-line justify-between"
                  hint=" listings: show them in the register"
                >
                  Land <span className="t-price">{categoryCounts.land}</span>
                </FilterButton>
              </div>
            </div>
          </div>
        </div>

        <ol
          className="find-list border-ink @container mt-[clamp(40px,5vw,72px)] border-t"
          aria-label="More commercial property and land"
        >
          {rows.map((l) => (
            <FindRow key={l.ref} listing={l} />
          ))}
        </ol>
        <p className="mt-6">
          <FilterButton
            filters={{ category: "commercial" }}
            className="link-quiet inline-flex min-h-[44px] items-center gap-2 font-semibold [font-stretch:90%]"
          >
            See all commercial property in the register <Arrow />
          </FilterButton>
        </p>
      </div>
    </section>
  );
}
