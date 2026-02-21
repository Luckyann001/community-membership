"use client";

import { Role } from "@/lib/community/types";
import { useState } from "react";

type WeeklySummaryCardProps = {
  role: Role;
};

export function WeeklySummaryCard({ role }: WeeklySummaryCardProps) {
  const [summary, setSummary] = useState<string>("");
  const [generatedAt, setGeneratedAt] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  async function generateSummary() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/ai/summary", {
        headers: {
          "x-community-role": role
        }
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not generate summary.");
      setSummary(payload.summary);
      setGeneratedAt(payload.generatedAt);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate summary.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card stack">
      <div className="split">
        <h3>Weekly AI Summary</h3>
        <button className="button" onClick={generateSummary} disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>
      {error ? <p className="muted">{error}</p> : null}
      {summary ? <p>{summary}</p> : <p className="muted">No summary generated yet.</p>}
      {generatedAt ? (
        <small className="feed-meta">Generated at {new Date(generatedAt).toLocaleString()}</small>
      ) : null}
    </section>
  );
}
