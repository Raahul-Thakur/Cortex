import type { Confidence } from "@/lib/types";

// Confidence is defensible, not decorative: a score, a one-line why, and the
// three factors that produced it. A sharp founder can interrogate it.
export function ConfidenceMeter({ confidence }: { confidence: Confidence }) {
  const { score, rationale, factors } = confidence;
  const color = score >= 75 ? "#C8FF3D" : score >= 55 ? "#FFCB66" : "#FF6B6B";
  const r = 34;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;

  return (
    <div className="flex items-center gap-5">
      <div className="relative grid place-items-center">
        <svg width="92" height="92" className="-rotate-90">
          <circle cx="46" cy="46" r={r} fill="none" stroke="#282C25" strokeWidth="6" />
          <circle
            cx="46"
            cy="46"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
          />
        </svg>
        <div className="absolute text-center">
          <div className="mono text-xl font-semibold" style={{ color }}>
            {score}
          </div>
          <div className="mono text-[9px] text-fog">/ 100</div>
        </div>
      </div>

      <div className="flex-1">
        <p className="mb-2 text-sm text-bone">{rationale}</p>
        <div className="space-y-1.5">
          {(
            [
              ["Data volume", factors.dataVolume],
              ["Recency", factors.recency],
              ["Coverage", factors.coverage],
            ] as const
          ).map(([label, val]) => (
            <div key={label} className="flex items-center gap-2">
              <span className="mono w-24 text-[10px] uppercase tracking-wider text-fog">{label}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-panel2">
                <div className="h-full rounded-full bg-fog/60" style={{ width: `${val}%` }} />
              </div>
              <span className="mono w-7 text-right text-[10px] text-fog">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
