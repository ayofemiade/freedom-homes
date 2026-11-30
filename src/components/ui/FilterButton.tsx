"use client";
import type { ReactNode } from "react";
import { showInRegister, type Filters } from "@/lib/filter-store";

/** Any "see these" control on the page: set the register's filters, then go there. */
export default function FilterButton({
  filters,
  children,
  className = "",
  hint,
}: {
  filters: Partial<Filters>;
  children: ReactNode;
  className?: string;
  /** Extra context for screen readers, read after the visible text (keeps WCAG 2.5.3). */
  hint?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => showInRegister(filters)}
    >
      {children}
      {hint ? <span className="sr-only">{hint}</span> : null}
    </button>
  );
}
