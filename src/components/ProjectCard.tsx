import type { Project } from "@/data/projects";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import TechIcon from "./TechIcon";


function GithubIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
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

export default function ProjectCard({ project }: { project: Project }) {
  const { name, value, highlights, tech, liveDemo, repo, compact, needsInput } =
    project;

  return (
    <article
      data-reveal
      className={`group flex flex-col justify-between rounded-xl border border-line bg-paper-raised/80 p-6 transition-all duration-300 hover:border-rose-500/40 hover:shadow-xl hover:shadow-rose-950/20 sm:p-7 ${
        compact ? "" : ""
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold tracking-tight text-ink sm:text-xl group-hover:text-rose-400 transition-colors">
            {name}
          </h3>
          <Code2 className="h-5 w-5 shrink-0 text-muted group-hover:text-rose-400 transition-colors" />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted font-mono">{value}</p>

        {!compact && highlights.length > 0 && (
          <ul className="mt-5 space-y-2.5">
            {highlights.map((h) => (
              <li
                key={h}
                className="flex gap-3 text-[13px] leading-relaxed text-ink/80"
              >
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500 shadow-sm shadow-rose-500" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        {compact && highlights.length > 0 && (
          <p className="mt-4 text-[13px] leading-relaxed text-ink/80">
            {highlights[0]}
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-paper/60 px-2.5 py-1 font-mono text-[11px] text-muted group-hover:border-rose-500/20 transition-colors"
            >
              <TechIcon name={t} className="h-3 w-3" />
              <span>{t}</span>
            </span>
          ))}
        </div>

        {needsInput && needsInput.length > 0 && (
          <p className="mt-5 rounded-md bg-paper/80 border border-line/60 px-3 py-2 font-mono text-[11px] leading-relaxed text-muted">
            <span className="text-rose-400 font-semibold">Note:</span> {needsInput.join(", ")}
          </p>
        )}
      </div>

      <div className="mt-7 flex items-center gap-4 border-t border-line pt-5">
        {repo ? (
          <a
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink bg-white/5 hover:bg-white/15 px-3 py-1.5 rounded-lg border border-white/10 transition-all hover:text-white"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 text-muted" />
          </a>
        ) : (
          <span className="font-mono text-[11px] text-muted">
            Repo to be released
          </span>
        )}

        {liveDemo ? (
          <a
            href={liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 px-3 py-1.5 rounded-lg border border-rose-500/20 transition-all"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Live Demo</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        ) : (
          <span className="font-mono text-[11px] text-muted/60">
            Demo coming soon
          </span>
        )}
      </div>
    </article>
  );
}

