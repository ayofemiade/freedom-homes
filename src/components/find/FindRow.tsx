import type { Listing } from "@/data/inventory";
import { CATEGORY_LABEL } from "@/data/inventory";
import { nairaFull, periodLabel, placeLine } from "@/lib/format";
import { EnquireLink } from "@/components/ui/Action";
import Glyph from "@/components/board/Glyph";
import { ArrowOut, NewTab } from "@/components/ui/Icons";

export default function FindRow({ listing: l }: { listing: Listing }) {
  const period = periodLabel(l.pricePeriod);
  return (
    <li data-flip-id={l.ref} className="find-row">
      <Glyph category={l.category} type={l.type} className="find-glyph" />
      <div className="find-title min-w-0">
        <h3 className="text-[1.0625rem] leading-snug font-semibold [font-stretch:92%]">
          <a
            href={l.sourceUrl}
            target="_blank"
            rel="noopener"
            className="inline-block py-[3px] hover:underline hover:decoration-1 hover:underline-offset-4"
          >
            {l.title}
            <ArrowOut className="text-ink-2 ml-1.5" />
            <span className="sr-only">
              {" "}
              (source listing on Nigeria Property Centre)
            </span>
            <NewTab />
          </a>
        </h3>
        <p className="t-meta text-ink-2 mt-0.5">
          {placeLine(l.locality, l.area)} · {CATEGORY_LABEL[l.category]}
          {l.bedrooms ? ` · ${l.bedrooms} bed` : ""}
          {l.sizeSqm ? ` · ${l.sizeSqm.toLocaleString("en-NG")} sqm` : ""}
        </p>
      </div>
      <p className="find-mode">
        <span className="t-label">
          {l.mode === "sale" ? "For sale" : "To let"}
        </span>
      </p>
      <p className="find-price t-price text-[1.125rem]">
        {nairaFull(l.priceNaira)}
        {period ? (
          <span className="t-meta text-ink-2 block font-normal">{period}</span>
        ) : null}
      </p>
      <p className="find-papers text-[0.9375rem]">
        {l.titleDocument ? (
          <>
            <span className="font-semibold [font-stretch:90%]">
              {l.titleDocument}
            </span>
            <span className="t-meta text-ink-2 block">stated in listing</span>
          </>
        ) : (
          <span className="text-ink-2">Papers not stated</span>
        )}
      </p>
      <div className="find-act">
        <EnquireLink listing={l} label="Enquire" />
      </div>
    </li>
  );
}
