import Link from "next/link";
import { notFound } from "next/navigation";
import { repo } from "@/lib/store";
import { Button, Panel, PriorityTag, SectionLabel, TypeBadge } from "@/components/ui";
import { ConfidenceMeter } from "@/components/ConfidenceMeter";
import { BehaviorGraph } from "@/components/BehaviorGraph";
import { DeleteAnalysisButton } from "@/components/AnalysisActions";

export const dynamic = "force-dynamic";

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const report = await repo.get(id);
  if (!report) notFound();
  const r = report.result;

  return (
    <div className="mx-auto max-w-[1240px] px-5 py-9 md:px-8 md:py-12">
      {/* Header */}
      <div className="mb-2 flex items-center gap-2">
        <TypeBadge type={report.dataType} />
        <span className="mono text-[10px] text-fog">
          {new Date(report.createdAt).toLocaleString()} · {report.model}
        </span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
        <h1 className="display text-5xl font-semibold leading-none text-bone md:text-6xl">{report.title}</h1>
        <div className="flex gap-2">
          <div className="flex items-center px-2"><DeleteAnalysisButton id={report.id} redirectTo="/dashboard" /></div>
          <Button href={`/graph/${report.id}`} variant="ghost">
            View behavior graph →
          </Button>
          <Button href="/analyze" variant="primary">
            New analysis
          </Button>
        </div>
      </div>

      {/* Summary + confidence */}
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <Panel className="rise p-6 md:p-8 lg:col-span-2">
          <SectionLabel n="01">Strategic Summary</SectionLabel>
          <p className="text-xl leading-8 text-bone">{r.summary}</p>
        </Panel>
        <Panel className="rise p-6">
          <SectionLabel n="02">Confidence</SectionLabel>
          <ConfidenceMeter confidence={r.confidence} />
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {/* Observations */}
        <Panel className="rise p-6">
          <SectionLabel n="03">Key Observations</SectionLabel>
          <ul className="space-y-4">
            {r.observations.map((o, i) => (
              <li key={i} className="border-l-2 border-violet/40 pl-4">
                <p className="text-bone">{o.text}</p>
                <p className="mt-1 text-xs text-fog">
                  <span className="mono text-violet">evidence ·</span> {o.evidence}
                </p>
              </li>
            ))}
          </ul>
        </Panel>

        {/* Patterns */}
        <Panel className="rise p-6">
          <SectionLabel n="04">Behavioral Patterns</SectionLabel>
          <div className="space-y-3">
            {r.patterns.map((p, i) => (
              <div key={i} className="border-b border-white/10 py-4 first:pt-0 last:border-0 last:pb-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-azure">{p.name}</h4>
                </div>
                <p className="mt-1 text-sm text-bone">{p.description}</p>
                <p className="mt-1.5 text-xs text-fog">
                  <span className="mono text-azure">signal ·</span> {p.signal}
                </p>
              </div>
            ))}
          </div>
        </Panel>

        {/* Segments */}
        <Panel className="rise p-6">
          <SectionLabel n="05">Audience Segments</SectionLabel>
          <div className="space-y-3">
            {r.segments.map((s, i) => (
              <div key={i}>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-bone">{s.name}</span>
                  <span className="mono text-xs text-signal">{s.share}%</span>
                </div>
                <div className="my-2 h-1 overflow-hidden rounded-full bg-panel2">
                  <div className="h-full rounded-full bg-signal/70" style={{ width: `${s.share}%` }} />
                </div>
                <p className="text-xs text-fog">{s.description}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {s.traits.map((t) => (
                    <span key={t} className="mono rounded border border-line bg-ink px-1.5 py-0.5 text-[10px] text-fog">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Recommendations */}
        <Panel className="rise p-6">
          <SectionLabel n="06">Recommended Interventions</SectionLabel>
          <div className="space-y-3">
            {r.recommendations.map((rec, i) => (
              <div key={i} className="border-b border-white/10 py-4 first:pt-0 last:border-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium text-bone">{rec.action}</p>
                  <PriorityTag priority={rec.priority} />
                </div>
                <p className="mt-1 text-xs text-fog">{rec.rationale}</p>
                <div className="mono mt-2 text-[10px] uppercase tracking-wider text-fog">
                  effort · {rec.effort}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Next experiment — the punchline */}
      <Panel className="rise mt-4 border-violet/30 bg-violet/[.035] p-6 md:p-8">
        <SectionLabel n="07">Suggested Next Experiment</SectionLabel>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <div className="mono mb-1 text-[10px] uppercase tracking-wider text-violet">Hypothesis</div>
            <p className="text-sm text-bone">{r.nextExperiment.hypothesis}</p>
          </div>
          <div>
            <div className="mono mb-1 text-[10px] uppercase tracking-wider text-violet">Method</div>
            <p className="text-sm text-bone">{r.nextExperiment.method}</p>
          </div>
          <div>
            <div className="mono mb-1 text-[10px] uppercase tracking-wider text-violet">Metric</div>
            <p className="text-sm text-bone">{r.nextExperiment.metric}</p>
          </div>
        </div>
      </Panel>

      {/* Graph preview */}
      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <SectionLabel n="08">Behavior Graph</SectionLabel>
          <Link href={`/graph/${report.id}`} className="text-xs text-violet hover:underline">
            Open full view →
          </Link>
        </div>
        <BehaviorGraph result={r} height={420} />
      </div>
    </div>
  );
}
