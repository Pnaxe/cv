import { useEffect, useState } from "react";

import { fetchReports } from "../services/api";
import SectionCard from "./SectionCard";

export default function ReportsPanel({ refreshKey }) {
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReports() {
      try {
        setError("");
        const response = await fetchReports();
        setReport(response);
      } catch (loadError) {
        setError(loadError.message);
      }
    }

    loadReports();
  }, [refreshKey]);

  return (
    <SectionCard title="Admin Reports" subtitle="Quick monitoring metrics for admins and recruiters.">
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      {report ? (
        <div className="space-y-2 text-sm text-slate-700">
          <p><span className="font-semibold text-slate-900">Total resumes:</span> {report.total_resumes}</p>
          <p><span className="font-semibold text-slate-900">Total jobs:</span> {report.total_jobs}</p>
          <p><span className="font-semibold text-slate-900">Average ATS score:</span> {report.average_ats_score}%</p>
          <p><span className="font-semibold text-slate-900">Top skills:</span> {report.top_skills.join(", ") || "No data yet"}</p>
        </div>
      ) : (
        <p className="text-sm text-slate-500">Loading report snapshot...</p>
      )}
    </SectionCard>
  );
}

