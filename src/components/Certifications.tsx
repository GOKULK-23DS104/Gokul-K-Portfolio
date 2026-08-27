import SectionHeading from "./SectionHeading";
import { certifications } from "@/data/certifications";
import { Award, CheckCircle } from "lucide-react";

export default function Certifications() {
  return (
    <section id="certifications" className="px-6 py-24 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-content">
        <SectionHeading eyebrow="Credentials" title="Certifications" />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              data-reveal
              className="flex flex-col justify-between gap-4 rounded-xl border border-line bg-paper-raised/80 p-6 hover:border-rose-500/30 transition-all duration-200"
            >
              <div>
                <div className="flex items-center gap-2 text-rose-400 mb-2">
                  <Award className="h-4 w-4" />
                  <span className="font-mono text-xs text-muted">{cert.issuer}</span>
                </div>
                <h3 className="text-base font-semibold leading-snug text-ink">
                  {cert.name}
                </h3>
              </div>
              {cert.score && (
                <div className="mt-2 inline-flex items-center gap-1.5 self-start rounded-md bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 font-mono text-xs font-semibold text-rose-400">
                  <CheckCircle className="h-3.5 w-3.5" />
                  <span>{cert.score}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

