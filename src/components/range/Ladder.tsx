"use client";
import { useEffect, useState } from "react";

export interface Rung {
  id: string;
  price: string;
  name: string;
}

/** The price ladder beside the boards: jump links that mark the board in view. */
export default function Ladder({ rungs }: { rungs: Rung[] }) {
  const [active, setActive] = useState(rungs[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    rungs.forEach((r) => {
      const el = document.getElementById(r.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [rungs]);

  return (
    <nav
      aria-label="Listings in the range, by price"
      className="mt-10 hidden lg:block"
    >
      <ol className="border-ink/30 border-l">
        {rungs.map((r) => {
          const on = r.id === active;
          return (
            <li key={r.id}>
              <a
                href={`#${r.id}`}
                aria-current={on ? "true" : undefined}
                className={`-ml-px flex items-baseline gap-3 border-l-2 py-2 pl-4 transition-colors duration-200 ${
                  on
                    ? "border-ink text-ink"
                    : "text-ink-2 hover:text-ink border-transparent"
                }`}
              >
                <span className="t-price w-[5.5ch] shrink-0 text-[1.05rem]">
                  {r.price}
                </span>
                <span className="text-[0.875rem] leading-snug">{r.name}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
