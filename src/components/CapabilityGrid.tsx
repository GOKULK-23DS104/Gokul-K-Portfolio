import { capabilities } from "@/data/site";

export default function CapabilityGrid() {
  return (
    <ul data-reveal className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line/80 sm:grid-cols-2">
      {capabilities.map((item, i) => (
        <li
          key={item}
          className="flex items-center gap-3 bg-paper-raised/90 px-4 py-3.5 text-sm text-ink hover:bg-paper-raised transition-colors"
        >
          <span className="font-mono text-[11px] font-bold text-rose-500">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="font-medium text-xs sm:text-sm">{item}</span>
        </li>
      ))}
    </ul>
  );
}

