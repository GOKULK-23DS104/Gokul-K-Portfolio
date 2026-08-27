import { currentFocus } from "@/data/site";
import { Compass } from "lucide-react";

export default function CurrentFocus() {
  return (
    <section className="px-6 py-16 sm:px-8">
      <div className="mx-auto max-w-content rounded-2xl border border-line bg-paper-raised/60 px-7 py-10 sm:px-9 backdrop-blur-sm">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-[0.16em] font-semibold">
          <Compass className="h-4 w-4 animate-spin" style={{ animationDuration: "12s" }} />
          <span>Currently Exploring</span>
        </div>
        <p data-reveal className="mt-3 max-w-prose text-sm text-gray-300">
          Advanced research areas I’m actively developing and deepening hands-on engineering capabilities with:
        </p>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {currentFocus.map((topic) => (
            <li
              key={topic}
              data-reveal
              className="rounded-lg border border-line bg-paper-raised/80 px-3.5 py-1.5 font-mono text-xs text-rose-400 hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-white transition-all cursor-default"
            >
              {topic}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

