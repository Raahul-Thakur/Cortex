import type { AnalysisResult, AnalyzeRequest } from "@/lib/types";
import type { AnalystProvider } from "./provider";

interface Signals { rows: number; firstListeners: number; lastListeners: number; peakSingle: number; lastSingle: number; firstCatalog: number; lastCatalog: number; lastPlaylistShare: number; lastFollows: number; }

function value(row: string[], headers: string[], name: string): number {
  const index = headers.indexOf(name);
  return index < 0 ? 0 : Number(row[index]?.replace(/,/g, "")) || 0;
}

function readSignals(data: string): Signals {
  const lines = data.split(/\r?\n/).filter((line) => line.trim());
  const headers = (lines[0] ?? "").split(",").map((item) => item.trim().toLowerCase());
  const rows = lines.slice(1).map((line) => line.split(","));
  const first = rows[0] ?? [];
  const last = rows.at(-1) ?? [];
  const singles = rows.map((row) => value(row, headers, "tidelines_streams") || value(row, headers, "lead_track_streams"));
  return {
    rows: rows.length,
    firstListeners: value(first, headers, "monthly_listeners"), lastListeners: value(last, headers, "monthly_listeners"),
    peakSingle: Math.max(0, ...singles), lastSingle: singles.at(-1) ?? 0,
    firstCatalog: value(first, headers, "catalog_streams"), lastCatalog: value(last, headers, "catalog_streams"),
    lastPlaylistShare: value(last, headers, "playlist_share_pct"), lastFollows: value(last, headers, "follows"),
  };
}

const compact = (number: number) => number >= 1000 ? `${(number / 1000).toFixed(1)}K` : String(number);
const growth = (first: number, last: number) => first > 0 ? Math.round(((last - first) / first) * 100) : 0;

export class MockProvider implements AnalystProvider {
  readonly model = "mock";

  async analyze(req: AnalyzeRequest): Promise<AnalysisResult> {
    const s = readSignals(req.data);
    const listenerGrowth = growth(s.firstListeners, s.lastListeners);
    const catalogGrowth = growth(s.firstCatalog, s.lastCatalog);
    const singleCooling = s.peakSingle > 0 ? Math.round(((s.peakSingle - s.lastSingle) / s.peakSingle) * 100) : 0;
    const confidence = Math.min(90, 55 + s.rows * 2);

    return {
      summary: `This artist profile shows discovery converting into early catalog depth, but owned fandom is still forming. Monthly listeners grew ${listenerGrowth}% while catalog streams grew ${catalogGrowth}%; the next release should deepen profile-to-follow and multi-track behavior rather than chase reach alone.${req.context ? ` The analysis is prioritized around: ${req.context.slice(0, 150)}` : ""}`,
      observations: [
        { text: "Listener growth is holding even as the lead single cools.", evidence: `Monthly listeners moved from ${compact(s.firstListeners)} to ${compact(s.lastListeners)} while the lead single fell ${singleCooling}% from peak.` },
        { text: "Catalog exploration is becoming the strongest durability signal.", evidence: `Catalog streams grew from ${compact(s.firstCatalog)} to ${compact(s.lastCatalog)} (${catalogGrowth}%).` },
        { text: "The profile is still dependent on rented discovery.", evidence: `${s.lastPlaylistShare || "A majority of"}% of latest streams are playlist-sourced.` },
        { text: "Follow conversion trails listening volume.", evidence: `${compact(s.lastFollows)} cumulative follows against ${compact(s.lastListeners)} monthly listeners in the latest period.` },
      ],
      patterns: [
        { name: "Catalog Hand-off", description: "Attention is beginning to move from the lead single into the wider artist profile.", signal: `Catalog growth of ${catalogGrowth}% across the observed window.` },
        { name: "Rented Reach", description: "Discovery is strong, but much of the audience relationship still belongs to playlists.", signal: `${s.lastPlaylistShare || "High"}% playlist share in the latest period.` },
        { name: "Follow Gap", description: "Listening intent is not yet converting proportionally into an owned audience.", signal: "Monthly listeners materially outnumber profile follows." },
      ],
      segments: [
        { name: "Core fans", share: 18, description: "Follow, save, repeat, and explore beyond the lead track.", traits: ["followed", "multi-track", "repeat"] },
        { name: "Catalog explorers", share: 27, description: "Move beyond the single but have not committed to following yet.", traits: ["multi-track", "high potential", "unowned"] },
        { name: "Playlist passers-by", share: 55, description: "Arrive through playlists and leave after one listening session.", traits: ["playlist-led", "single-track", "low return"] },
      ],
      recommendations: [
        { action: "Rebuild the artist profile around a three-track path from 'Tidelines' into the catalog.", rationale: "Catalog explorers are already emerging; make the next listen obvious.", priority: "high", effort: "low" },
        { action: "Give every campaign asset one consistent follow-and-save action.", rationale: "Convert rented playlist attention into an audience the artist can reach again.", priority: "high", effort: "low" },
        { action: "Release the next single as a bridge into the EP, not a separate campaign.", rationale: "The strongest growth signal is catalog exploration, so continuity matters more than another isolated spike.", priority: "medium", effort: "medium" },
      ],
      confidence: { score: confidence, rationale: "A clean time series supports a strong directional profile; source-level cohorts would sharpen fan-segment sizing.", factors: { dataVolume: Math.min(95, 45 + s.rows * 3), recency: 84, coverage: 78 } },
      nextExperiment: { hypothesis: "A sequenced three-track artist profile will lift catalog tracks per new listener by at least 25%.", method: "Compare new-listener sessions for two weeks before and after updating the profile path.", metric: "Catalog tracks per new listener." },
      entities: [
        { id: "artist", kind: "Artist", label: req.title || "Artist profile", weight: 90 },
        { id: "lead", kind: "Content", label: "Lead single", weight: 82 },
        { id: "catalog", kind: "Content", label: "Catalog", weight: 68 },
        { id: "passers", kind: "Audience", label: "Playlist passers-by", weight: 70 },
        { id: "explorers", kind: "Audience", label: "Catalog explorers", weight: 62 },
        { id: "follow", kind: "Behavior", label: "Follow + save", weight: 54 },
        { id: "fandom", kind: "Outcome", label: "Durable fandom", weight: 48 },
      ],
      relationships: [
        { source: "artist", target: "lead", kind: "influences", weight: 86 },
        { source: "lead", target: "passers", kind: "engages", weight: 78 },
        { source: "passers", target: "catalog", kind: "drops off", weight: 55 },
        { source: "lead", target: "explorers", kind: "converts", weight: 58 },
        { source: "catalog", target: "follow", kind: "engages", weight: 64 },
        { source: "follow", target: "fandom", kind: "converts", weight: 72 },
      ],
    };
  }
}
