import Link from "next/link";
import { repo } from "@/lib/store";
import { Button, SectionLabel, TypeBadge } from "@/components/ui";
import { ClearHistoryButton, DeleteAnalysisButton } from "@/components/AnalysisActions";
import type { Report } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const reports = await repo.list();
  const avgConfidence = reports.length ? Math.round(reports.reduce((sum, report) => sum + report.result.confidence.score, 0) / reports.length) : 0;
  const interventions = reports.reduce((sum, report) => sum + report.result.recommendations.length, 0);
  const urgent = reports.reduce((sum, report) => sum + report.result.recommendations.filter((item) => item.priority === "high").length, 0);

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-9 md:px-8 md:py-12">
      <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <div className="mono text-[10px] uppercase tracking-[.22em] text-violet">Artist profiles</div>
          <h1 className="display mt-3 text-5xl font-semibold leading-none text-bone md:text-6xl">Fan conversion.</h1>
        </div>
        <Button href="/analyze">New analysis <span aria-hidden>→</span></Button>
      </div>

      <div className="grid grid-cols-2 divide-x divide-white/10 border-b border-white/10 md:grid-cols-4">
        <Stat label="Reports" value={reports.length} />
        <Stat label="Confidence" value={avgConfidence} suffix="/100" />
        <Stat label="Interventions" value={interventions} />
        <Stat label="Urgent" value={urgent} danger />
      </div>

      <div className="grid gap-14 py-12 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section>
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1"><SectionLabel n="01">Recent reports</SectionLabel></div>
            {reports.length > 0 && <ClearHistoryButton />}
          </div>
          {reports.length === 0 ? (
            <div className="flex min-h-[340px] flex-col items-start justify-end border-y border-white/10 py-10">
              <div className="mono text-[10px] uppercase tracking-[.18em] text-fog">No signal history yet</div>
              <h2 className="display mt-4 max-w-xl text-4xl font-semibold leading-[.95] text-bone">Your workspace starts with one dataset.</h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-fog">Load the Mira Sol profile or bring streaming, catalog, save, follow, and profile-visit data for an artist.</p>
              <div className="mt-7"><Button href="/analyze">Run the first analysis <span aria-hidden>→</span></Button></div>
            </div>
          ) : (
            <div className="divide-y divide-white/10 border-y border-white/10">{reports.map((report) => <ReportRow key={report.id} report={report} />)}</div>
          )}
        </section>

        <aside>
          <SectionLabel n="02">Latest signal</SectionLabel>
          {reports[0] ? (
            <Link href={`/reports/${reports[0].id}`} className="group block border-l border-violet/50 pl-5">
              <p className="text-base leading-7 text-bone group-hover:text-violet">{reports[0].result.observations[0]?.text}</p>
              <div className="mono mt-4 text-[9px] uppercase tracking-[.16em] text-fog">{reports[0].title}</div>
            </Link>
          ) : <p className="text-sm leading-6 text-fog">Your strongest observation will appear here after the first run.</p>}
          <div className="mt-12 border-t border-white/10 pt-6">
            <div className="mono text-[10px] uppercase tracking-[.18em] text-fog">Profile signals</div>
            <p className="mt-3 text-sm leading-6 text-bone">Discovery · catalog · saves · follows · repeat</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Stat({ label, value, suffix, danger }: { label: string; value: number; suffix?: string; danger?: boolean }) {
  return <div className="px-3 py-7 first:pl-0 md:px-6 md:py-9"><div className="mono text-[9px] uppercase tracking-[.18em] text-fog">{label}</div><div className={`display mt-2 text-4xl font-semibold md:text-5xl ${danger && value ? "text-danger" : "text-bone"}`}>{value}{suffix && <span className="ml-1 text-sm text-fog">{suffix}</span>}</div></div>;
}

function ReportRow({ report }: { report: Report }) {
  return (
    <div className="group grid gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_100px_130px] sm:items-center">
      <Link href={`/reports/${report.id}`} className="min-w-0">
        <div className="flex items-center gap-2"><TypeBadge type={report.dataType} /><span className="mono text-[9px] text-fog">{new Date(report.createdAt).toLocaleDateString()}</span></div>
        <h3 className="mt-3 truncate text-xl font-semibold text-bone group-hover:text-violet">{report.title}</h3>
        <p className="mt-1 line-clamp-1 text-sm text-fog">{report.result.summary}</p>
      </Link>
      <div><div className="mono text-[9px] uppercase tracking-[.14em] text-fog">Confidence</div><div className="mt-1 text-xl text-violet">{report.result.confidence.score}</div></div>
      <div className="justify-self-start sm:justify-self-end"><DeleteAnalysisButton id={report.id} /></div>
    </div>
  );
}
