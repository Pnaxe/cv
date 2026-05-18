import { useEffect, useMemo, useState } from "react";

import { createJob, fetchJobs } from "../services/api";
import { saveCvTemplate } from "../utils/cvTemplate";

const STARTER_JOBS = [
  {
    id: "sample-1",
    title: "Frontend Engineer",
    company: "Lumin Systems",
    status: "Active",
    applicants: 28,
    match: 82,
    required_skills: ["React", "JavaScript", "Tailwind", "REST APIs"],
  },
  {
    id: "sample-2",
    title: "Backend Engineer",
    company: "Northstar Labs",
    status: "Active",
    applicants: 19,
    match: 78,
    required_skills: ["Python", "Django", "PostgreSQL", "APIs"],
  },
  {
    id: "sample-3",
    title: "Data Analyst",
    company: "Civic Metrics",
    status: "Review",
    applicants: 15,
    match: 74,
    required_skills: ["SQL", "Power BI", "Excel", "Reporting"],
  },
  {
    id: "sample-4",
    title: "DevOps Engineer",
    company: "Atlas Cloud",
    status: "Draft",
    applicants: 0,
    match: 0,
    required_skills: ["AWS", "Docker", "CI/CD", "Linux"],
  },
];

const initialForm = {
  title: "",
  company: "",
  description: "",
};

const DEFAULT_TABLE_ROWS = 25;
const TEMPLATE_HELPER = "Upload the CV template applicants should follow for this employer or role. TXT files show a preview; PDF and DOCX files are recorded as the required format.";

function JobStatusPill({ status }) {
  const tone = status === "Active" ? "green" : status === "Review" ? "amber" : "slate";
  return <span className={`job-status-pill ${tone}`}>{status}</span>;
}

function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="ra-card-icon-svg" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path d="M4 12h16" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="ra-card-icon-svg" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 20h16" />
      <path d="M7 16V9" />
      <path d="M12 16V5" />
      <path d="M17 16v-3" />
    </svg>
  );
}

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [pendingTemplate, setPendingTemplate] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadJobs() {
      try {
        const data = await fetchJobs();
        setJobs(data);
      } catch (err) {
        setError(err.message);
      }
    }
    loadJobs();
  }, []);

  const stats = useMemo(() => {
    const activeJobs = jobs.filter((job) => job.status === "Active").length;
    const totalApplicants = jobs.reduce((sum, job) => sum + job.applicants, 0);
    const averageMatch = jobs.length
      ? Math.round(jobs.reduce((sum, job) => sum + job.match, 0) / jobs.length)
      : 0;

    return [
      { title: "Total Jobs", value: jobs.length, tone: "sky", icon: <BriefcaseIcon /> },
      { title: "Active Listings", value: activeJobs, tone: "mint", icon: <BriefcaseIcon /> },
      { title: "Applicants Linked", value: totalApplicants, tone: "violet", icon: <ChartIcon /> },
      { title: "Avg Match Score", value: `${averageMatch}%`, tone: "amber", icon: <ChartIcon /> },
    ];
  }, [jobs]);

  const tableRows = useMemo(() => {
    const placeholders = Array.from(
      { length: Math.max(0, DEFAULT_TABLE_ROWS - jobs.length) },
      (_, index) => ({ id: `empty-${index}`, empty: true }),
    );
    return [...jobs, ...placeholders];
  }, [jobs]);

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function closeCreateModal() {
    setIsCreateModalOpen(false);
    setPendingTemplate(null);
    setError("");
  }

  function handleTemplateUpload(event) {
    const selectedTemplate = event.target.files?.[0];

    if (!selectedTemplate) return;

    const setTemplate = (content) => {
      setPendingTemplate({
        name: selectedTemplate.name,
        content,
        uploadedAt: new Date().toISOString(),
      });
    };

    if (!selectedTemplate.name.toLowerCase().endsWith(".txt")) {
      setTemplate("Preview is available for TXT templates only. This uploaded file will be saved as the employer's required CV template.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setTemplate(String(reader.result || ""));
    reader.readAsText(selectedTemplate);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");
      const createdJob = await createJob(form);
      setJobs((current) => [
        {
          ...createdJob,
          status: "Draft",
          applicants: 0,
          match: 0,
          required_skills: createdJob.required_skills?.length ? createdJob.required_skills : ["Screening", "Role Fit"],
        },
        ...current,
      ]);
      if (pendingTemplate) {
        saveCvTemplate(pendingTemplate);
      }
      setForm(initialForm);
      setPendingTemplate(null);
      setIsCreateModalOpen(false);
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="jobs-page">
      <section className="ap-head">
        <div className="ap-head-row">
          <h2 className="ap-title">Jobs Workspace</h2>
          <div className="jobs-head-actions">
            <button type="button" className="jobs-create-btn" onClick={() => setIsCreateModalOpen(true)}>
              Create Job
            </button>
            <button type="button" className="ra-table-view-all ap-export-btn">Export Jobs</button>
          </div>
        </div>
        <p className="ap-subtitle">Create roles, review skill signals, and keep hiring demand aligned with applicant quality.</p>
      </section>

      <section className="ra-top-cards">
        {stats.map((card) => (
          <article key={card.title} className="ra-card">
            <span className={`ra-card-icon ${card.tone}`}>{card.icon}</span>
            <p className="ra-card-title">{card.title}</p>
            <p className="ra-card-value">{card.value}</p>
          </article>
        ))}
      </section>

      {isCreateModalOpen ? (
        <div className="jobs-modal-overlay" role="presentation" onMouseDown={closeCreateModal}>
          <section
            className="jobs-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-job-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="jobs-modal-head">
              <div>
                <p className="jobs-panel-kicker">Recruiter setup</p>
                <h3 id="create-job-title">Create Job</h3>
              </div>
              <button type="button" className="jobs-modal-close" aria-label="Close create job modal" onClick={closeCreateModal}>
                x
              </button>
            </div>

            <form className="jobs-form" onSubmit={handleSubmit}>
              <label className="jobs-field">
                <span>Job Title</span>
                <input name="title" value={form.title} onChange={handleChange} placeholder="Frontend Engineer" />
              </label>
              <label className="jobs-field">
                <span>Company</span>
                <input name="company" value={form.company} onChange={handleChange} placeholder="Company name" />
              </label>
              <label className="jobs-field">
                <span>Description</span>
                <textarea name="description" value={form.description} onChange={handleChange} placeholder="Paste the role description, responsibilities, and must-have skills." rows="8" />
              </label>
              <div className="jobs-modal-template">
                <div className="jobs-modal-template-head">
                  <div>
                    <span>Employer CV Template</span>
                    <p>Upload the CV format applicants must follow for this job.</p>
                  </div>
                  <label className="cv-template-upload">
                    Upload Template
                    <input type="file" accept=".pdf,.docx,.txt" onChange={handleTemplateUpload} />
                  </label>
                </div>
                <pre className="employer-template-preview">{pendingTemplate?.content || TEMPLATE_HELPER}</pre>
                {pendingTemplate ? <p className="cv-import-success">Selected template: {pendingTemplate.name}</p> : null}
              </div>
              <div className="jobs-form-footer">
                <button type="submit" className="jobs-submit-btn" disabled={loading}>
                  {loading ? "Saving..." : "Create Job"}
                </button>
                <button type="button" className="cv-secondary-btn" onClick={closeCreateModal}>
                  Cancel
                </button>
                {error ? <p className="pp-status-note error">{error}</p> : null}
              </div>
            </form>
          </section>
        </div>
      ) : null}

      <section className="ra-panel jobs-table-panel">
        <div className="ra-table-header">
          <h3 className="ra-panel-title">Job Listings</h3>
          <button type="button" className="ra-table-view-all">View pipeline</button>
        </div>
        <div className="ra-table-wrap">
          <table className="ra-table">
            <thead>
              <tr>
                <th>Job Role</th>
                <th>Company</th>
                <th>Required Skills</th>
                <th>Applicants</th>
                <th>Avg Match</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((job) => (
                <tr key={job.id} className={job.empty ? "ra-empty-row" : ""}>
                  <td className={job.empty ? "" : "ra-linkish"}>{job.empty ? "-" : job.title}</td>
                  <td>{job.empty ? "-" : job.company}</td>
                  <td>{job.empty ? "-" : job.required_skills.join(", ")}</td>
                  <td>{job.empty ? "-" : job.applicants}</td>
                  <td>{job.empty ? "-" : job.match ? `${job.match}%` : "Pending"}</td>
                  <td>{job.empty ? "-" : <JobStatusPill status={job.status} />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
