"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Report } from "@/lib/types";
import { SAMPLES, getSample } from "@/lib/samples";
import { fileToText, ACCEPTED } from "@/lib/parse";
import { Button, SectionLabel } from "@/components/ui";

export default function AnalyzePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [context, setContext] = useState("");
  const [data, setData] = useState("");
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function loadSample(id: string) {
    const s = getSample(id);
    if (!s) return;
    setTitle(s.title);
    setContext(s.context);
    setData(s.data);
    setFileName(`${s.label} (sample)`);
    setError("");
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await fileToText(file);
      setData(text);
      setFileName(file.name);
      if (!title) setTitle(file.name.replace(/\.[^.]+$/, ""));
    } catch {
      setError("Could not read that file. Try CSV or TXT.");
    }
  }

  async function analyze() {
    if (!data.trim()) {
      setError("Add some data — load a sample, upload a file, or paste stats.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title, dataType: "artist", context, data }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error ?? "Analysis failed.");
      }
      const report = (await res.json()) as Report;
      router.push(`/reports/${report.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-[1240px] px-5 py-9 md:px-8 md:py-12">
      <div className="border-b border-white/10 pb-8">
        <div className="mono text-[10px] uppercase tracking-[.22em] text-violet">New analysis</div>
        <h1 className="display mt-3 text-5xl font-semibold leading-none text-bone md:text-6xl">Bring the evidence.</h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-fog">
          Load a sample, upload a file, or paste raw metrics. Cortex will map the behavior and prioritize what to do next.
        </p>
      </div>

      {/* Samples */}
      <div className="mt-10">
        <SectionLabel n="01">Start with an artist profile</SectionLabel>
        <div className="border-y border-white/10">
          {SAMPLES.map((s) => (
            <button
              key={s.id}
              onClick={() => loadSample(s.id)}
              className="group grid min-h-36 w-full gap-5 p-5 text-left hover:bg-white/[.025] sm:grid-cols-[180px_1fr_auto] sm:items-center"
            >
              <div><div className="mono text-[10px] uppercase tracking-wider text-violet">Artist profile</div><div className="mt-3 text-xl font-medium text-bone group-hover:text-violet">{s.label}</div></div>
              <div className="max-w-2xl text-sm leading-6 text-fog">{s.context}</div>
              <span className="text-xl text-fog group-hover:translate-x-1 group-hover:text-violet">→</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        {/* Left: type + meta */}
        <div className="space-y-6">
          <div>
            <SectionLabel n="02">Artist</SectionLabel>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Mira Sol"
              className="w-full rounded-xl border border-white/10 bg-panel px-4 py-3 text-sm text-bone placeholder:text-fog/50 focus:border-violet focus:outline-none"
            />
          </div>

          <div>
            <SectionLabel n="03">Growth question</SectionLabel>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={4}
              placeholder="What should this artist profile help you decide before the next release?"
              className="w-full resize-none rounded-xl border border-white/10 bg-panel px-4 py-3 text-sm text-bone placeholder:text-fog/50 focus:border-violet focus:outline-none"
            />
          </div>
        </div>

        {/* Right: data */}
        <div className="space-y-6">
          <div>
            <SectionLabel n="04">Artist profile data</SectionLabel>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-white/20 bg-panel px-4 py-5 text-sm hover:border-violet/60 hover:bg-panel2">
              <span className="text-fog">
                {fileName ? (
                  <span className="text-bone">{fileName}</span>
                ) : (
                  "Upload streaming and audience data"
                )}
              </span>
              <span className="mono rounded border border-line px-2 py-1 text-[10px] text-fog">BROWSE</span>
              <input type="file" accept={ACCEPTED} onChange={onFile} className="hidden" />
            </label>

            <div className="my-3 flex items-center gap-3 text-[10px] uppercase tracking-wider text-fog">
              <div className="h-px flex-1 bg-line" /> or paste <div className="h-px flex-1 bg-line" />
            </div>

            <textarea
              value={data}
              onChange={(e) => {
                setData(e.target.value);
                if (e.target.value && !fileName) setFileName("pasted data");
              }}
              rows={12}
              placeholder={"week,monthly_listeners,catalog_streams,saves,profile_visits,follows\n1,18200,7600,1320,2100,310\n..."}
              className="mono w-full resize-none rounded-xl border border-white/10 bg-panel px-4 py-4 text-xs leading-5 text-bone placeholder:text-fog/40 focus:border-violet focus:outline-none"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-6 rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-white/10 pt-8">
        <Button onClick={analyze} variant="primary" disabled={loading}>
          {loading ? "Analyzing…" : "Run analysis →"}
        </Button>
        {loading && <AnalyzingTrace />}
      </div>
    </div>
  );
}

// A little terminal-style trace so the wait feels like computation, not a spinner.
function AnalyzingTrace() {
  const steps = ["parsing input", "detecting signals", "clustering audience", "mapping behavior graph"];
  return (
    <div className="mono flex flex-col gap-0.5 text-[11px] text-fog">
      {steps.map((s, i) => (
        <span key={s} className="rise" style={{ animationDelay: `${i * 0.4}s` }}>
          <span className="text-signal">▸</span> {s}…
        </span>
      ))}
    </div>
  );
}
