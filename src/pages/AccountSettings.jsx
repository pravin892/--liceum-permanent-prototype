
import Header from "../components/Header.jsx";

export default function AccountSettings({
  user,
  onNavigate,
  onLogout
}) {
  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="settings-placeholder">
        <h1>Account Settings</h1>
        <p>
          Account Settings modules will be added here.
        </p>

        <button
          className="post"
          onClick={() => onNavigate("projects")}
        >
          Back to My Projects
        </button>
      </main>

      <button className="help">?</button>
    </div>
  );
}
