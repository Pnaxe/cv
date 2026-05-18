import { useState } from "react";

export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onLogin({
      username: form.username,
      name: form.username || "Admin",
    });
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-logo" aria-label="Leadpulse">
          <svg viewBox="0 0 80 32" role="img" aria-hidden="true">
            <path d="M3 17h15l4-8 6 17 6-24 6 17 4-7 5 5h8" />
            <path className="login-pulse-soft" d="M44 17h3l2-4 3 8 3-12 4 9 2-4 3 3h6" />
          </svg>
          <span>Smart Resume Analyzer</span>
        </div>

        <p className="login-welcome">Welcome back, good to see you again!</p>

        <label className="login-field">
          <span>Username</span>
          <input
            name="username"
            type="text"
            value={form.username}
            onChange={handleChange}
            placeholder="Enter your username"
            autoComplete="username"
            required
          />
        </label>

        <label className="login-field">
          <span>Password</span>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />
        </label>

        <button type="submit" className="login-submit-btn">
          Log In
        </button>
      </form>
    </main>
  );
}
