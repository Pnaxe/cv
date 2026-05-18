import SectionCard from "./SectionCard";

export default function ResumeResultCard({ resume }) {
  if (!resume) {
    return (
      <SectionCard title="Resume Analysis" subtitle="ATS results appear here after an upload.">
        <p className="text-sm text-slate-500">No resume analyzed yet.</p>
      </SectionCard>
    );
  }

  return (
    <SectionCard title="Resume Analysis" subtitle={`Parsed results for ${resume.candidate_name}`}>
      <div className="space-y-4 text-sm text-slate-700">
        <div>
          <p className="font-semibold text-slate-900">ATS Score</p>
          <p className="mt-1 text-2xl font-bold text-sky-700 lg:text-[1.7rem]">{resume.ats_score}%</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Skills</p>
          <p className="mt-1">{resume.skills.join(", ") || "No skills detected yet."}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Suggestions</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {resume.suggestions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
}
