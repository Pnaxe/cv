export const CV_NOTIFICATION_STORAGE_KEY = "incomingCvCount";
export const CV_NOTIFICATION_EVENT = "incoming-cv-count-updated";

export function getIncomingCvCount() {
  const storedCount = Number(window.localStorage.getItem(CV_NOTIFICATION_STORAGE_KEY) || 0);
  return Number.isFinite(storedCount) ? storedCount : 0;
}

export function addIncomingCvNotifications(count = 1) {
  const nextCount = getIncomingCvCount() + count;
  window.localStorage.setItem(CV_NOTIFICATION_STORAGE_KEY, String(nextCount));
  window.dispatchEvent(new Event(CV_NOTIFICATION_EVENT));
  return nextCount;
}

export function clearIncomingCvNotifications() {
  window.localStorage.setItem(CV_NOTIFICATION_STORAGE_KEY, "0");
  window.dispatchEvent(new Event(CV_NOTIFICATION_EVENT));
}
