
import { useState } from "react";

function Brand({ children }) {
  return (
    <main className="auth-shell">
      <section className="brand">
        <div>
          <h1>Welcome to Liceum.ai</h1>
          <p>
            A human-centered moderation platform that
            <br />
            turns AI signals into clear, auditable decisions.
          </p>
        </div>
        <div className="symbol">✦</div>
        <div className="globe" />
      </section>
      <section className="auth-panel">{children}</section>
    </main>
  );
}

export default function Signup({
  onSignup,
  onLogin,
  error,
  setError
}) {
  const [form, setForm] = useState({
    first: "",
    last: "",
    email: "",
    password: "",
    repeat: "",
    role: "Requester",
    country: "India"
  });

  const update = (key, value) => {
    setForm((old) => ({ ...old, [key]: value }));
  };

  const submit = (e) => {
    e.preventDefault();

    if (form.password !== form.repeat) {
      setError("Passwords do not match.");
      return;
    }

    if (form.role !== "Requester") {
      setError("This prototype currently supports Requester.");
      return;
    }

    setError("");
    onSignup({ ...form });
  };

  return (
    <Brand>
      <form className="form" onSubmit={submit}>
        <div className="two">
          <label className="field">
            <span>First Name *</span>
            <input
              required
              placeholder="Enter your first name"
              value={form.first}
              onChange={(e) => update("first", e.target.value)}
            />
          </label>

          <label className="field">
            <span>Last Name *</span>
            <input
              required
              placeholder="Enter your last name"
              value={form.last}
              onChange={(e) => update("last", e.target.value)}
            />
          </label>
        </div>

        <label className="field">
          <span>Email Address *</span>
          <input
            type="email"
            required
            placeholder="your@email.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </label>

        <label className="field">
          <span>Password *</span>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => update("password", e.target.value)}
          />
        </label>

        <label className="field">
          <span>Repeat password *</span>
          <input
            type="password"
            required
            value={form.repeat}
            onChange={(e) => update("repeat", e.target.value)}
          />
        </label>

        <div className="two">
          <label className="field">
            <span>Role *</span>
            <select
              value={form.role}
              onChange={(e) => update("role", e.target.value)}
            >
              <option>Requester</option>
              <option>Worker</option>
            </select>
          </label>

          <label className="field">
            <span>Country *</span>
            <select
              value={form.country}
              onChange={(e) => update("country", e.target.value)}
            >
              <option>India</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
            </select>
          </label>
        </div>

        {error && <p className="error">{error}</p>}

        <button className="primary">Sign up with Email</button>

        <div className="or">OR</div>

        <button type="button" className="social">
          🌐 &nbsp; Sign up with Google
        </button>

        <button type="button" className="social">
          ● &nbsp; Sign up with Apple
        </button>

        <p className="switch">
          Already have an account?{" "}
          <a onClick={onLogin}>Sign in</a>
        </p>
      </form>
    </Brand>
  );
}
