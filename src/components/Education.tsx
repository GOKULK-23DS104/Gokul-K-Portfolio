import SectionHeading from "./SectionHeading";
import { education } from "@/data/education";
import { GraduationCap, Award, CheckCircle2 } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-content">
        <SectionHeading eyebrow="Foundation" title="Education" />

        <div
          data-reveal
          className="mt-12 grid gap-8 rounded-xl border border-line bg-paper-raised/80 p-7 sm:grid-cols-[1fr_auto] sm:p-9"
        >
          <div>
            <div className="flex items-center gap-3">
              <GraduationCap className="h-6 w-6 text-rose-400" />
              <h3 className="text-xl font-bold tracking-tight text-ink">
                {education.degree}
              </h3>
            </div>
            <p className="mt-2 text-sm text-gray-300 font-medium">
              {education.school}
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              {education.period}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 text-xs font-semibold text-rose-400">
              <Award className="h-4 w-4" />
              <span>{education.result}</span>
            </div>
            <p className="mt-2 text-[13px] text-muted flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>{education.note}</span>
            </p>
          </div>

          <dl className="flex gap-8 sm:flex-col sm:gap-5 sm:border-l sm:border-line sm:pl-8 justify-center">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                CGPA
              </dt>
              <dd className="mt-1 text-lg font-bold text-rose-400">
                {education.cgpa}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                Percentage
              </dt>
              <dd className="mt-1 text-lg font-bold text-ink">
                {education.percentage}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

