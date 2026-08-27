import type { ExperienceEntry } from "@/data/experience";

export default function ExperienceItem({
  role,
  org,
  location,
  period,
  bullets,
}: ExperienceEntry) {
  return (
    <div
      data-reveal
      className="grid gap-4 border-t border-line/80 py-8 first:border-t-0 sm:grid-cols-[240px_1fr] sm:gap-8 sm:py-10"
    >
      <div>
        <span className="inline-block rounded-md border border-line bg-paper-raised/80 px-3 py-1 font-mono text-xs text-rose-400 font-medium">
          {period}
        </span>
        {location && (
          <p className="mt-2 font-mono text-xs text-muted">{location}</p>
        )}
      </div>

      <div>
        <h3 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
          {role}
        </h3>
        <p className="mt-1 text-sm font-semibold text-rose-400/90">{org}</p>

        <ul className="mt-5 space-y-3">
          {bullets.map((b) => (
            <li
              key={b}
              className="flex gap-3 text-[14px] leading-relaxed text-gray-300"
            >
              <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

