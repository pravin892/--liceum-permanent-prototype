
export default function ProfileDropdown({
  user,
  onNavigate,
  onLogout,
}) {
  const initials =
    (user?.first?.[0] || "D") +
    (user?.last?.[0] || "R");

  return (
    <div className="profile-wrapper">
      <details className="profile-details">
        <summary className="user">
          <i>{initials.toUpperCase()}</i>

          <span>{user?.email || "demo@example.com"}</span>

          <span className="profile-chevron" />
        </summary>

        <div className="profile-menu">
          <small>SIGNED IN AS</small>

          <strong>{user?.email}</strong>

          <button onClick={() => onNavigate("account-settings")}>
            Account Settings
          </button>

          <button onClick={() => onNavigate("account-settings")}>
            Your Profile
          </button>

          <button onClick={onLogout}>
            Sign Out
          </button>
        </div>
      </details>
    </div>
  );
}
