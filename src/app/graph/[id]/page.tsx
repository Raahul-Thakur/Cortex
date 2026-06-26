import Link from "next/link";
import { notFound } from "next/navigation";
import { repo } from "@/lib/store";
import { Button, Panel, SectionLabel, TypeBadge } from "@/components/ui";
import { BehaviorGraph } from "@/components/BehaviorGraph";
import { NODE_COLORS } from "@/lib/graph";

export const dynamic = "force-dynamic";

export default async function GraphPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const report = await repo.get(id);
  if (!report) notFound();
  const r = report.result;

  const labelOf = (id: string) => r.entities.find((e) => e.id === id)?.label ?? id;

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-9 md:px-8 md:py-12">
      <div className="mb-2 flex items-center gap-2">
        <TypeBadge type={report.dataType} />
        <Link href={`/reports/${report.id}`} className="mono text-[10px] text-fog hover:text-bone">
          ← back to report
        </Link>
      </div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-8">
        <div>
          <h1 className="display text-5xl font-semibold leading-none text-bone md:text-6xl">Behavior graph</h1>
          <p className="mt-1 text-sm text-fog">{report.title}</p>
        </div>
        <Button href={`/reports/${report.id}`} variant="ghost">
          ← Full report
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <BehaviorGraph result={r} height={620} />
        </div>

        <div className="space-y-4">
          <Panel className="p-5">
            <SectionLabel n="01">Entities</SectionLabel>
            <ul className="space-y-2">
              {r.entities.map((e) => (
                <li key={e.id} className="flex items-center gap-2 text-sm">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ background: NODE_COLORS[e.kind] }}
                  />
                  <span className="text-bone">{e.label}</span>
                  <span className="mono ml-auto text-[10px] text-fog">{e.kind}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel className="p-5">
            <SectionLabel n="02">Relationship Flows</SectionLabel>
            <ul className="space-y-2 text-sm">
              {r.relationships.map((rel, i) => (
                <li key={i} className="flex items-center gap-1.5 text-fog">
                  <span className="text-bone">{labelOf(rel.source)}</span>
                  <span
                    className={`mono text-[10px] ${rel.kind === "drops off" ? "text-danger" : "text-violet"}`}
                  >
                    —{rel.kind}→
                  </span>
                  <span className="text-bone">{labelOf(rel.target)}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
