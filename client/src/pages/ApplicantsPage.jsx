import { useEffect, useMemo, useState } from "react";

import { fetchResumes, getResumeFileUrl } from "../services/api";
import MessageCompose from "../components/MessageCompose";
import UploadResumeForm from "../components/UploadResumeForm";

function inferRole(skills = []) {
  const skillSet = skills.map((skill) => skill.toLowerCase());

  if (skillSet.some((skill) => ["react", "javascript", "typescript", "tailwind"].includes(skill))) return "Frontend Engineer";
  if (skillSet.some((skill) => ["django", "postgresql", "rest apis", "testing"].includes(skill))) return "Backend Engineer";
  if (skillSet.some((skill) => ["sql", "power bi", "data visualization", "reporting"].includes(skill))) return "Data Analyst";
  if (skillSet.some((skill) => ["aws", "docker", "kubernetes", "terraform"].includes(skill))) return "DevOps Engineer";
  if (skillSet.some((skill) => ["figma", "user research", "prototyping"].includes(skill))) return "UX Designer";
  if (skillSet.some((skill) => ["agile", "roadmaps", "leadership", "jira"].includes(skill))) return "Product Manager";

  return "Applicant";
}

function inferStage(score) {
  if (score >= 84) return "Shortlisted";
  if (score >= 76) return "Interview";
  return "Review";
}

function mapResumeToApplicant(resume) {
  const atsScore = Math.round(resume.ats_score || 0);

  return {
    id: resume.id,
    name: resume.candidate_name || resume.file_name || "Imported Candidate",
    email: resume.email || "",
    cvFileName: resume.file_name || "CV uploaded",
    cvUrl: resume.id ? getResumeFileUrl(resume.id) : "",
    role: inferRole(resume.skills || []),
    match: atsScore,
    ats: atsScore,
    stage: inferStage(atsScore),
    skills: resume.skills || [],
    education: resume.education || [],
    experience: resume.experience || [],
  };
}

function StagePill({ stage }) {
  const tone =
    stage === "Shortlisted"
      ? "green"
      : stage === "Interview"
        ? "violet"
        : stage === "Review"
          ? "amber"
          : "slate";

  return <span className={`ap-stage-pill ${tone}`}>{stage}</span>;
}

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState([]);
  const [importedApplicants, setImportedApplicants] = useState([]);
  const [messageCompose, setMessageCompose] = useState(null); // { candidate, job }

  useEffect(() => {
    async function loadResumes() {
      try {
        const data = await fetchResumes();
        setApplicants(data.map(mapResumeToApplicant));
      } catch (err) {
        console.error("Failed to load resumes:", err);
      }
    }
    loadResumes();
  }, []);

  const allApplicants = useMemo(
    () => [
      ...importedApplicants,
      ...applicants,
    ],
    [applicants, importedApplicants],
  );

  function handleUploaded(resume) {
    setImportedApplicants((current) => [
      mapResumeToApplicant(resume),
      ...current,
    ]);
  }

  function handleSendMessage(candidate) {
    // For now, use the first job as example. In a real app, you'd select which job
    setMessageCompose({ candidate, job: { id: 1, title: "Software Engineer", company: "Tech Corp" } });
  }

  function handleOpenCv(candidate) {
    if (!candidate.cvUrl) return;
    window.open(candidate.cvUrl, "_blank", "noopener,noreferrer");
  }

  function handleMessageSent() {
    // Could show a success message or update the candidate status
    alert("Message sent successfully!");
  }

  return (
    <div className="ap-page">
      <section className="ap-head">
        <div className="ap-head-row">
          <h2 className="ap-title">Applicants Overview</h2>
          <button type="button" className="ra-table-view-all ap-export-btn">Export CSV ?</button>
        </div>
        <p className="ap-subtitle">Track candidate quality, screening stages, and recruitment readiness.</p>
      </section>

      <UploadResumeForm onUploaded={handleUploaded} />

      <section className="ra-panel ap-table-panel">
        <div className="ra-table-wrap">
          <table className="ra-table">
            <thead>
              <tr>
                <th>Candidate Name</th>
                <th>CV</th>
                <th>Job Role</th>
                <th>Match Score</th>
                <th>ATS Score</th>
                <th>Stage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {allApplicants.map((row, index) => (
                <tr key={row.id ? `resume-${row.id}` : `${row.name}-${row.cvFileName}-${index}`}>
                  <td className="ra-linkish">{row.name}</td>
                  <td>{row.cvFileName}</td>
                  <td>{row.role}</td>
                  <td>{row.match}%</td>
                  <td>{row.ats}%</td>
                  <td><StagePill stage={row.stage} /></td>
                  <td>
                    <div className="ap-actions">
                      <button
                        type="button"
                        className="ap-open-cv-btn"
                        onClick={() => handleOpenCv(row)}
                        disabled={!row.cvUrl}
                      >
                        Open CV
                      </button>
                      <button
                        type="button"
                        className="ap-message-btn"
                        onClick={() => handleSendMessage(row)}
                      >
                        Send Message
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {messageCompose && (
        <MessageCompose
          candidate={messageCompose.candidate}
          job={messageCompose.job}
          onClose={() => setMessageCompose(null)}
          onSent={handleMessageSent}
        />
      )}
    </div>
  );
}
