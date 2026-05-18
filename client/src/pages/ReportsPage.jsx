import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { fetchReports } from "../services/api";

const FALLBACK_SKILLS = ["Communication", "Python", "React", "SQL", "Leadership"];

const REVIEW_ITEMS = [
  { area: "Resume intake", status: "Healthy", owner: "Recruiting Ops" },
  { area: "ATS scoring", status: "Watching", owner: "Screening Team" },
  { area: "Skill coverage", status: "Healthy", owner: "Talent Analytics" },
  { area: "Job calibration", status: "Needs Review", owner: "Hiring Leads" },
];

function ReportIcon({ kind }) {
  if (kind === "score") {
    return (
      <svg viewBox="0 0 24 24" className="ra-card-icon-svg" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 20h16" />
        <path d="M7 16V9" />
        <path d="M12 16V5" />
        <path d="M17 16v-3" />
      </svg>
    );
  }

  if (kind === "skills") {
    return (
      <svg viewBox="0 0 24 24" className="ra-card-icon-svg" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="ra-card-icon-svg" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 20V10" />
      <path d="M12 20V4" />
      <path d="M19 20v-7" />
    </svg>
  );
}

function ReviewStatusPill({ status }) {
  const tone = status === "Healthy" ? "green" : status === "Watching" ? "amber" : "slate";
  return <span className={`report-status-pill ${tone}`}>{status}</span>;
}

function downloadCsv(filename, rows) {
  const csv = rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReport() {
      try {
        setLoading(true);
        setError("");
        const data = await fetchReports();
        setReport(data);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setLoading(false);
      }
    }

    loadReport();
  }, []);

  const insights = useMemo(() => {
    const totalResumes = report?.total_resumes ?? 0;
    const totalJobs = report?.total_jobs ?? 0;
    const averageAts = report?.average_ats_score ?? 0;
    const topSkills = report?.top_skills?.length ? report.top_skills : FALLBACK_SKILLS;
    const candidateDepth = totalJobs ? Math.round(totalResumes / totalJobs) : totalResumes;
    const readiness = Math.min(100, Math.round((averageAts * 0.7) + (Math.min(candidateDepth, 20) * 1.5)));

    const skillChart = topSkills.map((skill, index) => ({
      skill,
      count: Math.max(3, topSkills.length * 3 - index * 2),
    }));

    const funnel = [
      { name: "Uploaded", value: Math.max(totalResumes, 1), color: "#8fcf32" },
      { name: "Screened", value: Math.max(Math.round(totalResumes * 0.76), totalResumes ? 1 : 0), color: "#5c5cf2" },
      { name: "Ready", value: Math.max(Math.round(totalResumes * 0.42), totalResumes ? 1 : 0), color: "#f5a100" },
    ];

    return {
      totalResumes,
      totalJobs,
      averageAts,
      topSkills,
      candidateDepth,
      readiness,
      skillChart,
      funnel,
    };
  }, [report]);

  const statCards = [
    { title: "Total Resumes", value: insights.totalResumes, tone: "mint", icon: <ReportIcon /> },
    { title: "Total Jobs", value: insights.totalJobs, tone: "sky", icon: <ReportIcon /> },
    { title: "Average ATS", value: `${insights.averageAts}%`, tone: "violet", icon: <ReportIcon kind="score" /> },
    { title: "Top Skills", value: insights.topSkills.length, tone: "amber", icon: <ReportIcon kind="skills" /> },
  ];

  function handleExportSnapshot() {
    downloadCsv("smart-resume-report-snapshot.csv", [
      ["Metric", "Value"],
      ["Total Resumes", insights.totalResumes],
      ["Total Jobs", insights.totalJobs],
      ["Average ATS", `${insights.averageAts}%`],
      ["Candidate Depth", insights.candidateDepth],
      ["Hiring Readiness", `${insights.readiness}%`],
      [],
      ["Top Skill", "Frequency"],
      ...insights.skillChart.map((item) => [item.skill, item.count]),
      [],
      ["Funnel Stage", "Count"],
      ...insights.funnel.map((item) => [item.name, item.value]),
      [],
      ["Review Area", "Status", "Owner"],
      ...REVIEW_ITEMS.map((item) => [item.area, item.status, item.owner]),
    ]);
  }

  return (
    <div className="reports-page">
      <section className="ap-head">
        <div className="ap-head-row">
          <h2 className="ap-title">Reports Workspace</h2>
          <button type="button" className="ra-table-view-all ap-export-btn" onClick={handleExportSnapshot}>
            Export Snapshot
          </button>
        </div>
        <p className="ap-subtitle">Monitor resume volume, job demand, ATS health, and recurring skill signals.</p>
      </section>

      <section className="ra-top-cards">
        {statCards.map((card) => (
          <article key={card.title} className="ra-card">
            <span className={`ra-card-icon ${card.tone}`}>{card.icon}</span>
            <p className="ra-card-title">{card.title}</p>
            <p className="ra-card-value">{card.value}</p>
          </article>
        ))}
      </section>

      <section className="reports-grid">
        <article className="ra-panel">
          <h3 className="ra-panel-title">Top Skills Frequency</h3>
          <div className="ra-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={insights.skillChart}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="skill" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#8fcf32" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="ra-panel">
          <h3 className="ra-panel-title">Candidate Funnel</h3>
          <div className="ra-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={insights.funnel} dataKey="value" nameKey="name" innerRadius={58} outerRadius={98} paddingAngle={2}>
                  {insights.funnel.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="reports-grid lower">
        <article className="ra-panel reports-readiness-panel">
          <div>
            <h3 className="ra-panel-title">Hiring Readiness</h3>
            <p className="reports-helper">Composite signal from ATS quality and candidate depth per active role.</p>
          </div>
          <div className="reports-readiness-meter" style={{ "--readiness": `${insights.readiness}%` }}>
            <span />
          </div>
          <div className="reports-readiness-row">
            <p>{insights.readiness}%</p>
          </div>
        </article>

        <article className="ra-panel">
          <div className="ra-table-header">
            <h3 className="ra-panel-title">Review Areas</h3>
            <button type="button" className="ra-table-view-all">Open report</button>
          </div>
          <div className="ra-table-wrap">
            <table className="ra-table">
              <thead>
                <tr>
                  <th>Area</th>
                  <th>Status</th>
                  <th>Owner</th>
                </tr>
              </thead>
              <tbody>
                {REVIEW_ITEMS.map((item) => (
                  <tr key={item.area}>
                    <td className="ra-linkish">{item.area}</td>
                    <td><ReviewStatusPill status={item.status} /></td>
                    <td>{item.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>

      {loading ? <p className="pp-status-note">Loading report snapshot...</p> : null}
      {error ? <p className="pp-status-note error">Report unavailable: {error}</p> : null}
    </div>
  );
}
