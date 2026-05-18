const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export function getResumeFileUrl(resumeId) {
  return `${API_BASE_URL}/resumes/${resumeId}/file`;
}

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail || "Request failed");
  }
  return response.json();
}

export async function uploadResume(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/upload-resume`, {
    method: "POST",
    body: formData,
  });

  return handleResponse(response);
}

export async function fetchResumes() {
  const response = await fetch(`${API_BASE_URL}/resumes`);
  return handleResponse(response);
}

export async function fetchJobs() {
  const response = await fetch(`${API_BASE_URL}/jobs`);
  return handleResponse(response);
}

export async function createJob(payload) {
  const response = await fetch(`${API_BASE_URL}/create-job`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
}

export async function sendMessage(payload) {
  const response = await fetch(`${API_BASE_URL}/send-message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
}

export async function fetchMessages(userId) {
  const response = await fetch(`${API_BASE_URL}/messages?user_id=${userId}`);
  return handleResponse(response);
}

export async function fetchMatchScore(resumeId, jobId) {
  const response = await fetch(`${API_BASE_URL}/match-score/${resumeId}/${jobId}`);
  return handleResponse(response);
}

export async function fetchReports() {
  const response = await fetch(`${API_BASE_URL}/reports`);
  return handleResponse(response);
}

export async function fetchRecommendations() {
  const response = await fetch(`${API_BASE_URL}/recommendations`);
  return handleResponse(response);
}
