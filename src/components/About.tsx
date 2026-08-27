import SectionHeading from "./SectionHeading";
import CapabilityGrid from "./CapabilityGrid";
import { site } from "@/data/site";
import { Sparkles, Brain, Cpu, Database } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="Profile"
          title="About Me"
          description="Transforming raw data, knowledge, and model capabilities into robust AI systems."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 items-start">
          <div data-reveal className="space-y-6">
            <div className="rounded-xl border border-line bg-paper-raised/60 p-6 sm:p-7 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-ink leading-snug">
                {site.taglineBold}
              </h3>
              <p className="mt-3 text-sm text-muted font-mono leading-relaxed">
                {site.taglineUnderstated}
              </p>
            </div>

            <p className="text-[15px] leading-[1.85] text-ink/90 sm:text-base">
              {site.summary}
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent font-semibold mb-4">
                Core Capabilities &amp; Workflows
              </p>
              <CapabilityGrid />
            </div>

            <div
              data-reveal
              className="grid grid-cols-2 gap-4 rounded-xl border border-line bg-paper-raised/40 p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Brain className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink">Agentic Workflows</p>
                  <p className="text-[11px] text-muted">LangGraph &amp; Tools</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Database className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink">Advanced RAG</p>
                  <p className="text-[11px] text-muted">Pinecone &amp; FAISS</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink">Intelligent BI</p>
                  <p className="text-[11px] text-muted">Insights &amp; Forecasts</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink">AI Security</p>
                  <p className="text-[11px] text-muted">Heuristic + LLM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

