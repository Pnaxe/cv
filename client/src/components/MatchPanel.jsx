import { useState } from "react";

import { fetchMatchScore } from "../services/api";
import SectionCard from "./SectionCard";

export default function MatchPanel({ resume, job }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleMatch() {
    if (!resume || !job) {
      setError("Upload a resume and create a job first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const response = await fetchMatchScore(resume.id, job.id);
      setResult(response);
    } catch (matchError) {
      setError(matchError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SectionCard title="Job Matching Engine" subtitle="Compare the latest resume against the latest recruiter job post.">
      <button
        type="button"
        onClick={handleMatch}
        disabled={loading}
        className="rounded-2xl bg-emerald-600 px-4 py-4 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
      >
        {loading ? "Scoring..." : "Generate Match Score"}
      </button>
      {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
      {result ? (
        <div className="mt-4 space-y-3 text-sm text-slate-700">
          <p className="text-2xl font-bold text-emerald-700 lg:text-[1.7rem]">{result.score}% match</p>
          <p><span className="font-semibold text-slate-900">Matched skills:</span> {result.matched_skills.join(", ") || "None yet"}</p>
          <p><span className="font-semibold text-slate-900">Missing keywords:</span> {result.missing_keywords.join(", ") || "No missing keywords"}</p>
        </div>
      ) : null}
    </SectionCard>
  );
}
