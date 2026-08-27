import SectionHeading from "./SectionHeading";
import { site } from "@/data/site";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0 0-3.34 1.67 1.67 0 0 0 0 3.34M7.86 18.5V10.1H5.06v8.4h2.8z" />
    </svg>
  );
}


export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-content">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 items-start">
          <div>
            <SectionHeading
              eyebrow="Connect"
              title="Let’s Build Something Useful"
              description="Open to opportunities in AI Engineering, Agentic AI Systems, RAG Pipelines, and Full-Stack AI Development."
            />

            <div data-reveal className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-gray-950 shadow-lg shadow-black/40 hover:bg-gray-100 transition-all hover:scale-[1.02] active:scale-95"
              >
                <Mail className="h-4 w-4 text-rose-600" />
                <span>Email Me</span>
                <ArrowUpRight className="h-4 w-4 text-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={`tel:${site.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-raised px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-rose-500/40 hover:bg-rose-500/10"
              >
                <Phone className="h-4 w-4 text-rose-400" />
                <span>Call / WhatsApp</span>
              </a>
            </div>

            <div data-reveal className="mt-8 flex items-center gap-4">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-paper-raised/60 px-4 py-2 text-xs font-mono text-gray-300 hover:text-white hover:border-rose-500/40 transition-all"
              >
                <GithubIcon className="h-4 w-4" />
                <span>{site.githubUsername}</span>
              </a>

              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-paper-raised/60 px-4 py-2 text-xs font-mono text-gray-300 hover:text-white hover:border-rose-500/40 transition-all"
              >
                <LinkedinIcon className="h-4 w-4 text-blue-400" />
                <span>{site.linkedinName}</span>
              </a>
            </div>
          </div>

          <div
            data-reveal
            className="rounded-2xl border border-line bg-paper-raised/80 p-7 sm:p-9 shadow-xl"
          >
            <dl className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${site.email}`}
                      className="text-sm sm:text-base font-semibold text-ink hover:text-rose-400 transition-colors"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-line/60 pt-5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Phone / WhatsApp
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${site.phone.replace(/\s+/g, "")}`}
                      className="text-sm sm:text-base font-semibold text-ink hover:text-rose-400 transition-colors font-mono"
                    >
                      {site.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-line/60 pt-5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    Location
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-ink">
                    {site.location}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

