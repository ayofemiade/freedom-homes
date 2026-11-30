/** Two hairline arrows, drawn to match the street's line. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`inline-block h-[0.8em] w-[1.1em] shrink-0 ${className}`}
      viewBox="0 0 22 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M0 8h20M13 1l7 7-7 7" />
    </svg>
  );
}

export function ArrowOut({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`inline-block h-[0.75em] w-[0.75em] shrink-0 ${className}`}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M2 12L12 2M4 2h8v8" />
    </svg>
  );
}

export function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}
