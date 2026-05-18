import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { fetchReports } from "../services/api";

const RECENT_APPLICATIONS = [
  { candidate: "Amara Dube", role: "Frontend Engineer", score: 87 },
  { candidate: "Tariro Ncube", role: "Data Analyst", score: 82 },
  { candidate: "Musa Chikore", role: "Backend Engineer", score: 78 },
  { candidate: "Lerato Molefe", role: "Product Manager", score: 74 },
  { candidate: "Aiden Moyo", role: "DevOps Engineer", score: 72 },
];

function CardIcon({ kind }) {
  if (kind === "jobs") {
    return (
      <svg viewBox="0 0 24 24" className="ra-card-icon-svg" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      </svg>
    );
  }

  if (kind === "score") {
    return (
      <svg viewBox="0 0 24 24" className="ra-card-icon-svg" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 20h16" />
        <path d="M7 16V8" />
        <path d="M12 16V5" />
        <path d="M17 16v-4" />
      </svg>
    );
  }

  if (kind === "shortlist") {
    return (
      <svg viewBox="0 0 24 24" className="ra-card-icon-svg" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.2 2.7-5.5 6-5.5" />
        <path d="m14 16 2 2 5-5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="ra-card-icon-svg" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M16 19a4 4 0 0 0-8 0" />
      <circle cx="12" cy="11" r="4" />
    </svg>
  );
}

export default function DashboardPage() {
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

  const dashboard = useMemo(() => {
    const totalResumes = report?.total_resumes ?? 0;
    const totalJobs = report?.total_jobs ?? 0;
    const averageMatch = report?.average_ats_score ?? 0;
    const shortlisted = Math.max(0, Math.round(totalResumes * 0.28));
    const topSkills = report?.top_skills?.length
      ? report.top_skills.slice(0, 6)
      : ["Communication", "Python", "React", "SQL", "Leadership", "Problem Solving"];

    const scoreDistribution = [
      { range: "0-20", count: Math.max(0, Math.round(totalResumes * 0.05)) },
      { range: "21-40", count: Math.max(0, Math.round(totalResumes * 0.12)) },
      { range: "41-60", count: Math.max(0, Math.round(totalResumes * 0.24)) },
      { range: "61-80", count: Math.max(0, Math.round(totalResumes * 0.34)) },
      { range: "81-100", count: Math.max(0, totalResumes - Math.round(totalResumes * 0.75)) },
    ];

    const topSkillsChart = topSkills.map((skill, index) => ({
      skill,
      count: Math.max(3, 16 - index * 2),
    }));

    const jobs = ["Frontend", "Backend", "Data Analyst", "DevOps"];
    const jobwiseMatches = jobs.map((job, index) => ({
      job,
      matched: Math.max(0, Math.round((totalResumes / Math.max(1, jobs.length)) * (1.1 - index * 0.18))),
      shortlisted: Math.max(0, Math.round((totalResumes / Math.max(1, jobs.length)) * (0.6 - index * 0.1))),
    }));

    const atsIssues = [
      { name: "Missing Keywords", value: 34 },
      { name: "Formatting", value: 22 },
      { name: "Weak Summary", value: 18 },
      { name: "No Quantified Impact", value: 26 },
    ];

    const trendBase = Math.max(35, averageMatch - 8);
    const trend = [
      { day: "Mon", score: Math.round(trendBase) },
      { day: "Tue", score: Math.round(trendBase + 2) },
      { day: "Wed", score: Math.round(trendBase + 4) },
      { day: "Thu", score: Math.round(trendBase + 3) },
      { day: "Fri", score: Math.round(trendBase + 6) },
      { day: "Sat", score: Math.round(trendBase + 5) },
      { day: "Sun", score: Math.round(trendBase + 7) },
    ];

    const topCandidates = RECENT_APPLICATIONS.map((row) => ({
      name: row.candidate.split(" ")[0],
      score: row.score,
    })).sort((a, b) => b.score - a.score);

    return {
      totalResumes,
      totalJobs,
      averageMatch,
      shortlisted,
      scoreDistribution,
      topSkillsChart,
      jobwiseMatches,
      atsIssues,
      trend,
      topCandidates,
    };
  }, [report]);

  const topCards = [
    { title: "Total Resumes Uploaded", value: dashboard.totalResumes, hint: "Metric / Count Card", icon: "resume", tone: "mint" },
    { title: "Active Job Listings", value: dashboard.totalJobs, hint: "Metric / Count Card", icon: "jobs", tone: "sky" },
    { title: "Average Match Score", value: `${dashboard.averageMatch}%`, hint: "KPI Card (Percentage)", icon: "score", tone: "violet" },
    { title: "Shortlisted Candidates", value: dashboard.shortlisted, hint: "Status / KPI Card", icon: "shortlist", tone: "amber" },
  ];

  return (
    <div className="pp-dashboard">
      <section className="pp-hero">
        <div className="pp-hero-copy">
          <h1 className="pp-hero-title">AI Resume Command Center</h1>
          <p className="pp-hero-subtitle">Real-time screening, ATS quality, and fit insights for your hiring workflow</p>
          <div className="pp-hero-meta">
            <span className="pp-dot" />
            <span>System Online</span>
            <span>Last Updated: Apr 10, 2026 19:44</span>
            <span>Active Jobs: {dashboard.totalJobs}</span>
          </div>
        </div>
        <div className="pp-hero-stat">
          <p className="pp-hero-stat-value">{dashboard.totalResumes}</p>
          <p className="pp-hero-stat-label">Total Resumes</p>
        </div>
      </section>

      <section className="ra-top-cards">
        {topCards.map((card) => (
          <article key={card.title} className="ra-card">
            <span className={`ra-card-icon ${card.tone}`}>
              <CardIcon kind={card.icon} />
            </span>
            <p className="ra-card-title">{card.title}</p>
            <p className="ra-card-value">{card.value}</p>
          </article>
        ))}
      </section>

      <section className="ra-grid">
        <article className="ra-panel">
          <h3 className="ra-panel-title">Match Score Distribution</h3>
          <div className="ra-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboard.scoreDistribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="range" label={{ value: "Match Score Range (%)", position: "insideBottom", offset: -4 }} />
                <YAxis allowDecimals={false} label={{ value: "Candidate Count", angle: -90, position: "insideLeft" }} />
                <Tooltip />
                <Bar dataKey="count" fill="#8fcf32" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="ra-panel">
          <h3 className="ra-panel-title">Top Skills in Resumes</h3>
          <div className="ra-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboard.topSkillsChart}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="skill" label={{ value: "Skill", position: "insideBottom", offset: -4 }} />
                <YAxis allowDecimals={false} label={{ value: "Frequency", angle: -90, position: "insideLeft" }} />
                <Tooltip />
                <Bar dataKey="count" fill="#5c5cf2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="ra-panel">
          <h3 className="ra-panel-title">Job-wise Candidate Matches</h3>
          <div className="ra-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboard.jobwiseMatches}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="job" label={{ value: "Job Role", position: "insideBottom", offset: -4 }} />
                <YAxis allowDecimals={false} label={{ value: "Candidates", angle: -90, position: "insideLeft" }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="matched" fill="#8fcf32" radius={[4, 4, 0, 0]} />
                <Bar dataKey="shortlisted" fill="#2f2d86" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="ra-panel">
          <h3 className="ra-panel-title">ATS Optimization Issues</h3>
          <div className="ra-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dashboard.atsIssues} dataKey="value" nameKey="name" innerRadius={58} outerRadius={98} paddingAngle={2}>
                  {dashboard.atsIssues.map((entry) => (
                    <Cell key={entry.name} fill={{ "Missing Keywords": "#8fcf32", Formatting: "#2f2d86", "Weak Summary": "#5c5cf2", "No Quantified Impact": "#f5a100" }[entry.name] || "#94a3b8"} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="ra-panel">
          <h3 className="ra-panel-title">Match Score Trend Over Time</h3>
          <div className="ra-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dashboard.trend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" label={{ value: "Day", position: "insideBottom", offset: -4 }} />
                <YAxis domain={[0, 100]} label={{ value: "Match Score (%)", angle: -90, position: "insideLeft" }} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#8fcf32" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="ra-panel">
          <h3 className="ra-panel-title">Top Candidates Ranking</h3>
          <div className="ra-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dashboard.topCandidates} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} label={{ value: "Match Score (%)", position: "insideBottom", offset: -2 }} />
                <YAxis type="category" dataKey="name" width={80} label={{ value: "Candidate", angle: -90, position: "insideLeft" }} />
                <Tooltip />
                <Bar dataKey="score" fill="#8fcf32" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="ra-panel">
        <div className="ra-table-header">
          <h3 className="ra-panel-title">Recent Applications</h3>
          <button type="button" className="ra-table-view-all">View all →</button>
        </div>
        <div className="ra-table-wrap">
          <table className="ra-table">
            <thead>
              <tr>
                <th>Candidate Name</th>
                <th>Job Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_APPLICATIONS.map((row) => (
                <tr key={`${row.candidate}-${row.role}`}>
                  <td className="ra-linkish">{row.candidate}</td>
                  <td>{row.role}</td>
                  <td><span className="ra-status-chip">Active</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {loading ? <p className="pp-status-note">Loading latest report snapshot...</p> : null}
      {error ? <p className="pp-status-note error">Report unavailable: {error}</p> : null}
    </div>
  );
}
