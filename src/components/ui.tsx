import Link from "next/link";
import type { DataType, Priority } from "@/lib/types";

export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-white/10 bg-panel/82 ${className}`}>{children}</div>;
}

export function SectionLabel({ children, n }: { children: React.ReactNode; n?: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      {n && <span className="mono text-[10px] text-violet">{n}</span>}
      <h3 className="mono text-[10px] uppercase tracking-[.2em] text-fog">{children}</h3>
      <div className="h-px flex-1 bg-white/10" />
    </div>
  );
}

const DATA_TYPE_COLORS: Record<DataType, string> = {
  artist: "text-violet border-violet/30 bg-violet/5",
};

export function TypeBadge({ type }: { type: DataType }) {
  return <span className={`mono inline-block rounded-full border px-2.5 py-1 text-[9px] uppercase tracking-[.14em] ${DATA_TYPE_COLORS[type]}`}>{type}</span>;
}

const PRIORITY: Record<Priority, string> = {
  high: "text-danger border-danger/30", medium: "text-warn border-warn/30", low: "text-fog border-line",
};
export function PriorityTag({ priority }: { priority: Priority }) {
  return <span className={`mono rounded-full border px-2 py-1 text-[9px] uppercase tracking-wider ${PRIORITY[priority]}`}>{priority}</span>;
}

export function Button({ href, children, variant = "primary", onClick, type = "button", disabled }: {
  href?: string; children: React.ReactNode; variant?: "primary" | "ghost"; onClick?: () => void;
  type?: "button" | "submit"; disabled?: boolean;
}) {
  const base = "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-40";
  const styles = variant === "primary"
    ? "bg-violet text-ink hover:-translate-y-0.5 hover:shadow-glow"
    : "border border-white/15 text-bone hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[.04]";
  const cls = `${base} ${styles}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{children}</button>;
}
