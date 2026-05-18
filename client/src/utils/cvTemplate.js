export const CV_TEMPLATE_STORAGE_KEY = "employerCvTemplate";

export function getStoredCvTemplate() {
  try {
    const storedTemplate = window.localStorage.getItem(CV_TEMPLATE_STORAGE_KEY);
    return storedTemplate ? JSON.parse(storedTemplate) : null;
  } catch {
    return null;
  }
}

export function saveCvTemplate(template) {
  window.localStorage.setItem(CV_TEMPLATE_STORAGE_KEY, JSON.stringify(template));
  window.dispatchEvent(new Event("employer-cv-template-updated"));
}

export function downloadCvTemplate(template) {
  const blob = new Blob([template.content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = template.name || "employer-cv-template.txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
