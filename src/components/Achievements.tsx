import SectionHeading from "./SectionHeading";
import { achievementStats, achievementHonors } from "@/data/certifications";
import { TrendingUp, Trophy } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-content">
        <SectionHeading eyebrow="Impact" title="Achievements & Measurable Impact" />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {achievementStats.map((stat) => (
            <div
              key={stat.label}
              data-reveal
              className="rounded-xl border border-line bg-paper-raised/80 px-5 py-8 text-center sm:px-6 hover:border-rose-500/30 transition-all duration-200"
            >
              <p className="text-3xl font-bold tracking-tight text-rose-400 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs leading-snug text-gray-300 font-mono">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {achievementHonors.map((h) => (
            <div
              key={h.title}
              data-reveal
              className="flex items-start gap-4 rounded-xl border border-line bg-paper-raised/80 px-6 py-5 hover:border-rose-500/30 transition-all duration-200"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 mt-0.5">
                <Trophy className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{h.title}</p>
                <p className="mt-1 text-xs text-muted font-mono">{h.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

