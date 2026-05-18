import { useEffect, useState } from "react";

import { uploadResume } from "../services/api";
import { downloadCvTemplate, getStoredCvTemplate } from "../utils/cvTemplate";
import { addIncomingCvNotifications } from "../utils/cvNotifications";
import SectionCard from "./SectionCard";

export default function UploadResumeForm({ onUploaded }) {
  const [files, setFiles] = useState([]);
  const [template, setTemplate] = useState(() => getStoredCvTemplate());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imported, setImported] = useState([]);

  useEffect(() => {
    function syncTemplate() {
      setTemplate(getStoredCvTemplate());
    }

    window.addEventListener("storage", syncTemplate);
    window.addEventListener("employer-cv-template-updated", syncTemplate);
    return () => {
      window.removeEventListener("storage", syncTemplate);
      window.removeEventListener("employer-cv-template-updated", syncTemplate);
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!files.length) {
      setError("Select one or more PDF, DOCX, or TXT CV files first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const results = [];

      for (const selectedFile of files) {
        const result = await uploadResume(selectedFile);
        results.push(result);
        onUploaded?.(result);
      }

      setImported(results);
      addIncomingCvNotifications(results.length);
      setFiles([]);
      event.target.reset();
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SectionCard
      className="cv-import-section"
      title="Import CVs"
      subtitle="Import applicant CVs. Employer templates are managed from the Jobs page after job creation."
    >
      <div className="cv-import-grid">
        <form className="cv-import-form" onSubmit={handleSubmit}>
          <label className="cv-import-dropzone">
            <span className="cv-import-drop-title">Drop or select CV files</span>
            <span className="cv-import-drop-copy">Supports PDF, DOCX, and TXT. You can select multiple files at once.</span>
            <input
              type="file"
              accept=".pdf,.docx,.txt"
              multiple
              onChange={(event) => setFiles(Array.from(event.target.files || []))}
            />
          </label>

          {files.length ? (
            <div className="cv-file-list" aria-live="polite">
              {files.map((selectedFile) => (
                <span key={`${selectedFile.name}-${selectedFile.size}`}>{selectedFile.name}</span>
              ))}
            </div>
          ) : null}

          <div className="cv-import-actions">
            <button type="submit" disabled={loading} className="cv-primary-btn">
              {loading ? "Importing CVs..." : `Import ${files.length > 1 ? `${files.length} CVs` : "CV"}`}
            </button>
            {template ? (
              <button type="button" className="cv-secondary-btn" onClick={() => downloadCvTemplate(template)}>
                Download Employer Template
              </button>
            ) : null}
          </div>

          {error ? <p className="cv-import-error">{error}</p> : null}
          {imported.length ? (
            <p className="cv-import-success">
              Imported {imported.length} CV{imported.length === 1 ? "" : "s"} successfully.
            </p>
          ) : null}
        </form>

        <aside className="cv-template-card">
          <div className="cv-template-head">
            <p className="cv-template-kicker">Employer CV Template</p>
            <p>{template ? `Current template: ${template.name}` : "No template uploaded yet. Create a job, then upload the template from Jobs."}</p>
          </div>
          <pre>{template?.content || "Employer template will appear here after the main admin uploads it from the Jobs page."}</pre>
        </aside>
      </div>
    </SectionCard>
  );
}
