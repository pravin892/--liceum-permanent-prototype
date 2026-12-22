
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

export default function Login({
  onLogin,
  onDemoLogin,
  onSignup,
  onForgot,
  error
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [modal, setModal] = useState("");

  const demoAccounts = [
    { first: "Requester", last: "Account", email: "requester@demo.com", role: "Requester", country: "United States" },
    { first: "Worker", last: "Account", email: "worker@demo.com", role: "Worker", country: "India" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <Brand>
      <form className="form" onSubmit={handleSubmit}>
        <h2>Sign in to your account</h2>

        {error && <p className="error">{error}</p>}

        <label className="field">
          <span>Email Address</span>
          <input
            type="email"
            required
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <a className="forgot" onClick={onForgot}>
          Password forgotten?
        </a>

        <button className="primary">
          Sign in with Email
        </button>

        <div className="or">OR</div>

        <button
          type="button"
          className="social"
          onClick={() => setModal("google")}
        >
          🌐 &nbsp; Sign in with Google
        </button>

        <button
          type="button"
          className="social"
          onClick={() => setModal("apple")}
        >
          ● &nbsp; Sign in with Apple
        </button>

        <p className="switch">
          Do not have an account yet?{" "}
          <a onClick={onSignup}>Sign up</a>
        </p>
      </form>

      {modal && (
        <div className="backdrop">
          <div className="modal">
            <h2>
              {modal === "google"
                ? "Choose an account"
                : "Apple Account"}
            </h2>

            <p>Choose which Liceum demo profile you want to open.</p>

            {demoAccounts.map((account) => (
              <button
                className="account"
                key={account.role}
                onClick={() => {
                  setModal("");
                  onDemoLogin(account);
                }}
              >
                <strong>{account.role} Account</strong><br />
                {account.email}
              </button>
            ))}

            <button
              className="social"
              onClick={() => setModal("")}
            >
              Cancel
            </button>

            <small>
              Demo only. No external OAuth is performed.
            </small>
          </div>
        </div>
      )}
    </Brand>
  );
}
