import { useState } from "react";

import { sendMessage } from "../services/api";

export default function MessageCompose({ candidate, job, onClose, onSent }) {
  const [form, setForm] = useState({
    subject: `Interview Invitation - ${job?.title || 'Position'}`,
    body: `Dear ${candidate.name},

Thank you for applying for the ${job?.title || 'position'} at ${job?.company || 'our company'}. After reviewing your resume, we are impressed with your background and would like to invite you for an interview.

Your skills in ${candidate.skills?.join(', ') || 'your field'} align well with our requirements. We believe you would be a great fit for our team.

Please let us know your availability for next week. We look forward to speaking with you.

Best regards,
Recruitment Team`,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!candidate.email) {
      setError("This CV does not include a parsed email address, so a message cannot be sent yet.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const payload = {
        sender_id: 1, // Assuming admin user ID 1, you might want to get this from auth context
        recipient_email: candidate.email,
        recipient_name: candidate.name,
        subject: form.subject,
        body: form.body,
        resume_id: candidate.id,
        job_id: job?.id,
      };

      await sendMessage(payload);
      onSent?.();
      onClose?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="message-compose-overlay" onClick={onClose}>
      <div className="message-compose-modal" onClick={(e) => e.stopPropagation()}>
        <div className="message-compose-header">
          <h3>Send Message to {candidate.name}</h3>
          <button type="button" className="message-compose-close" onClick={onClose}>
            ×
          </button>
        </div>

        <form className="message-compose-form" onSubmit={handleSubmit}>
          <div className="message-compose-field">
            <label>To:</label>
            <span>{candidate.name} ({candidate.email || "No email found"})</span>
          </div>

          <div className="message-compose-field">
            <label htmlFor="subject">Subject:</label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="message-compose-field">
            <label htmlFor="body">Message:</label>
            <textarea
              id="body"
              name="body"
              value={form.body}
              onChange={handleChange}
              rows={12}
              required
            />
          </div>

          {error && <div className="message-compose-error">{error}</div>}

          <div className="message-compose-actions">
            <button type="button" className="message-compose-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="message-compose-send" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
