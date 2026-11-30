import { areasCopy } from "@/data/copy";
import { areas } from "@/data/inventory";
import { nairaShort } from "@/lib/format";
import FilterButton from "@/components/ui/FilterButton";
import { Arrow } from "@/components/ui/Icons";

export default function Areas() {
  const major = areas.filter((a) => a.count >= 2);
  const minor = areas.filter((a) => a.count < 2);

  return (
    <section
      id="areas"
      aria-labelledby="areas-title"
      className="py-[clamp(64px,10vw,140px)]"
    >
      <div className="wrap grid grid-cols-4 gap-x-[var(--gutter)] md:grid-cols-6 lg:grid-cols-12">
        <div className="col-span-4 md:col-span-6 lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
            <h2 id="areas-title" className="t-head">
              {areasCopy.title}
            </h2>
            <p className="t-lead text-ink-2 mt-5 max-w-[30ch]">
              {areasCopy.lead}
            </p>
          </div>
        </div>

        <div className="col-span-4 mt-10 md:col-span-6 lg:col-span-8 lg:mt-0">
          <ul className="border-ink border-t">
            {major.map((a) => {
              const locs = Object.entries(a.localities)
                .sort((x, y) => y[1] - x[1])
                .slice(0, 3);
              return (
                <li key={a.area} className="area-row border-rule border-b">
                  <FilterButton
                    filters={{ area: a.area }}
                    hint=" listings: show them in the register"
                    className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 text-left md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto]"
                  >
                    <span className="t-head text-[clamp(1.7rem,3vw,2.6rem)] leading-none">
                      {a.area}
                    </span>
                    <span className="t-meta text-ink-2 col-span-2 row-start-2 md:col-span-1 md:row-start-auto">
                      {a.saleMin !== null
                        ? a.saleMin === a.saleMax
                          ? `For sale at ${nairaShort(a.saleMin)}`
                          : `For sale ${nairaShort(a.saleMin)} – ${nairaShort(a.saleMax!)}`
                        : "To let only"}
                      {locs.length ? (
                        <span className="block">
                          {locs
                            .map(([n, c]) =>
                              n === "Omole Phase 1"
                                ? `${n} ${c} (the office)`
                                : `${n} ${c}`,
                            )
                            .join(" · ")}
                        </span>
                      ) : null}
                    </span>
                    <span className="inline-flex items-center gap-2 font-semibold [font-stretch:90%]">
                      <span className="t-price text-[1.4rem]">{a.count}</span>
                      <Arrow className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </FilterButton>
                </li>
              );
            })}
          </ul>
          <p className="text-ink-2 mt-6 max-w-[64ch] text-[0.9375rem] leading-relaxed">
            <span className="text-ink font-semibold">One listing each: </span>
            {minor.map((a, i) => (
              <span key={a.area}>
                <FilterButton
                  filters={{ area: a.area }}
                  hint=": show the listing"
                  className="link-quiet text-ink min-h-[24px]"
                >
                  {a.area}
                  {a.state !== "Lagos" ? ` (${a.state} State)` : ""}
                </FilterButton>
                {i < minor.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
