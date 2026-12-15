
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

export default function ForgotPassword({
  onBack,
  onSuccess,
  showSuccess = false
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  return (
    <Brand>
      {showSuccess ? (
        <div className="form simple center">
          <div className="mail">✉</div>
          <h2>Check your email</h2>
          <p className="muted">
            We've sent a password reset link to your email address.
          </p>
          <p>
            Please check your email and click the link to reset
            your password. The link will expire in 15 minutes.
          </p>
          <button className="social" onClick={onBack}>
            ← &nbsp; Back to Sign In
          </button>
        </div>
      ) : (
        <form
          className="form simple"
          onSubmit={(e) => {
            e.preventDefault();

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
              setError("Please enter a valid email address.");
              return;
            }

            setError("");
            onSuccess();
          }}
        >
          <h2>Forgot your password?</h2>

          <p className="muted">
            Enter your email address and we'll send you a link
            to reset your password.
          </p>

          <label className="field">
            <span>Email Address</span>
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          {error && <p className="error">{error}</p>}

          <button className="primary">Send Reset Link</button>

          <p className="switch">
            <a onClick={onBack}>Back to Sign In</a>
          </p>
        </form>
      )}
    </Brand>
  );
}
