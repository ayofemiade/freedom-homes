import { papers } from "@/data/copy";
import { DOCUMENT_ORDER, documentCounts, totals } from "@/data/inventory";
import FilterButton from "@/components/ui/FilterButton";
import { Arrow } from "@/components/ui/Icons";

/** Night field: ink ground, paper lettering. The action here is paper, never red (2.76:1). */
export default function Papers() {
  const rows = [
    ...DOCUMENT_ORDER.map((d) => ({
      key: d,
      name: d,
      meaning: papers.meanings[d],
      count: documentCounts[d],
      filter: { papers: d } as const,
    })),
    {
      key: "none",
      name: "Not stated",
      meaning: papers.meanings.none,
      count: totals.withoutDocument,
      filter: null,
    },
  ];

  return (
    <section
      id="papers"
      aria-labelledby="papers-title"
      className="bg-ink text-paper py-[clamp(72px,11vw,160px)]"
    >
      <div className="wrap grid grid-cols-4 gap-x-[var(--gutter)] md:grid-cols-6 lg:grid-cols-12">
        <div className="col-span-4 md:col-span-6 lg:col-span-6">
          <h2 id="papers-title" className="papers-statement t-board">
            <span className="sr-only">{papers.statement.join(" ")}</span>
            <span aria-hidden="true" className="hidden sm:block">
              {papers.statement.map((line, i) => (
                <span
                  key={line}
                  className={`block whitespace-nowrap ${i === 1 ? "papers-quote" : ""}`}
                >
                  {line}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="block sm:hidden">
              {papers.statementNarrow.map((line, i) => (
                <span
                  key={line}
                  className={`block whitespace-nowrap ${i === 2 || i === 3 ? "papers-quote" : ""}`}
                >
                  {line}
                </span>
              ))}
            </span>
          </h2>
          <p className="t-lead text-paper mt-8 max-w-[28ch]">{papers.lead}</p>
        </div>

        <div className="col-span-4 mt-12 md:col-span-6 lg:col-span-6 lg:mt-2">
          <p className="t-meta text-paper-dim mb-3">
            Title documents stated across the {totals.all} listings
          </p>
          <ul className="border-paper/60 border-t">
            {rows.map((r) => (
              <li
                key={r.key}
                className="border-paper/25 grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-b py-5"
              >
                <div>
                  <h3 className="t-price text-[1.35rem]">{r.name}</h3>
                  <p className="text-paper-dim mt-1 max-w-[46ch] text-[0.9375rem] leading-snug">
                    {r.meaning}
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="t-price text-[1.6rem] leading-none">
                    {r.count}
                  </span>
                  {r.filter ? (
                    <FilterButton
                      filters={r.filter}
                      hint={`: the ${r.count} listings that state ${r.name}`}
                      className="link-quiet mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-[0.875rem]"
                    >
                      Show these <Arrow />
                    </FilterButton>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="border-paper-dim/70 col-span-4 mt-14 border p-5 text-[1rem] leading-relaxed md:col-span-6 lg:col-span-10 lg:mt-20">
          <span className="font-semibold">Please read: </span>
          {papers.disclaimer}
        </p>
      </div>
    </section>
  );
}
