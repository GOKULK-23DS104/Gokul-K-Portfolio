import type { SkillGroup as SkillGroupType } from "@/data/skills";
import TechIcon from "./TechIcon";

export default function SkillGroup({ label, skills }: SkillGroupType) {
  return (
    <div data-reveal className="border-t border-line/80 py-6 first:border-t-0 sm:py-7">
      <div className="grid gap-4 sm:grid-cols-[240px_1fr] sm:gap-8 items-start">
        <h3 className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.14em] text-rose-400 font-semibold">
          {label}
        </h3>
        <ul className="flex flex-wrap gap-2 sm:gap-2.5">
          {skills.map((skill) => (
            <li
              key={skill}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-paper-raised/70 px-3.5 py-1.5 font-mono text-xs text-gray-300 transition-all duration-200 hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-white group"
            >
              <TechIcon name={skill} className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110" />
              <span>{skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


