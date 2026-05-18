import { useState } from "react";

import { createJob } from "../services/api";
import SectionCard from "./SectionCard";

const initialForm = {
  title: "",
  company: "",
  description: "",
};

export default function CreateJobForm({ onCreated }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");
      const result = await createJob(form);
      onCreated(result);
      setForm(initialForm);
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SectionCard title="Recruiter Job Setup" subtitle="Recruiters can create job descriptions and generate matching criteria.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Job title"
          className="w-full rounded-2xl border border-slate-200 px-4 py-4 text-sm outline-none ring-0 focus:border-sky-500"
        />
        <input
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Company"
          className="w-full rounded-2xl border border-slate-200 px-4 py-4 text-sm outline-none ring-0 focus:border-sky-500"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Paste the job description here"
          rows="6"
          className="w-full rounded-2xl border border-slate-200 px-4 py-4 text-sm outline-none ring-0 focus:border-sky-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-2xl bg-sky-600 px-4 py-4 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:opacity-60"
        >
          {loading ? "Saving..." : "Create Job"}
        </button>
        {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      </form>
    </SectionCard>
  );
}
