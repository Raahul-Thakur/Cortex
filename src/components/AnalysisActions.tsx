"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function DeleteAnalysisButton({ id, redirectTo }: { id: string; redirectTo?: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function remove() {
    setLoading(true);
    setError("");
    const response = await fetch(`/api/reports/${id}`, { method: "DELETE" });
    if (!response.ok) {
      setError("Could not remove this analysis.");
      setLoading(false);
      return;
    }
    if (redirectTo) router.push(redirectTo);
    router.refresh();
  }

  if (!confirming) return <button type="button" onClick={() => setConfirming(true)} className="mono text-[9px] uppercase tracking-[.14em] text-fog hover:text-danger">Remove</button>;

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <button type="button" onClick={() => setConfirming(false)} disabled={loading} className="mono text-[9px] uppercase tracking-[.14em] text-fog hover:text-bone">Cancel</button>
      <button type="button" onClick={remove} disabled={loading} className="rounded-full border border-danger/40 px-2.5 py-1 text-[10px] text-danger hover:bg-danger/10 disabled:opacity-50">{loading ? "Removing…" : "Confirm remove"}</button>
      {error && <span className="w-full text-right text-[10px] text-danger">{error}</span>}
    </div>
  );
}

export function ClearHistoryButton() {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function clear() {
    setLoading(true);
    setError("");
    const response = await fetch("/api/reports", { method: "DELETE" });
    if (!response.ok) {
      setError("Could not clear analysis history.");
      setLoading(false);
      return;
    }
    setConfirming(false);
    setLoading(false);
    router.refresh();
  }

  if (!confirming) return <button type="button" onClick={() => setConfirming(true)} className="mono whitespace-nowrap text-[9px] uppercase tracking-[.14em] text-fog hover:text-danger">Clear history</button>;

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <span className="text-xs text-fog">Delete every analysis?</span>
      <button type="button" onClick={() => setConfirming(false)} disabled={loading} className="text-xs text-fog hover:text-bone">Cancel</button>
      <button type="button" onClick={clear} disabled={loading} className="rounded-full border border-danger/40 px-3 py-1.5 text-xs text-danger hover:bg-danger/10 disabled:opacity-50">{loading ? "Clearing…" : "Delete all"}</button>
      {error && <span className="w-full text-right text-[10px] text-danger">{error}</span>}
    </div>
  );
}
