import { conceptStrip } from "@/data/copy";

export default function ConceptStrip() {
  return (
    <p className="bg-ink text-paper">
      <span className="wrap t-meta block py-2 font-normal">
        <span className="hidden md:inline">{conceptStrip.long}</span>
        <span className="md:hidden">{conceptStrip.short}</span>
      </span>
    </p>
  );
}
