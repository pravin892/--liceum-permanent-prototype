
import { useState } from "react";
import ProfileDropdown from "./ProfileDropdown.jsx";

export default function Header({
  user,
  onNavigate,
  onLogout,
}) {
  const [activeMenu, setActiveMenu] = useState("");

  const isWorker = user?.role === "Worker";

  const menus = isWorker ? {
    projects: [["Projects", "projects"], ["Bids", "worker-bids"]],
    contracts: [["Active Contracts", "worker-active-contracts"], ["Contract History", "worker-contract-history"]],
    financials: [["Financial Summary", "worker-financial-summary"], ["Transaction History", "worker-transaction-history"]],
  } : {
    freelancers: [
      ["My Job Posts", "my-job-posts"],
      ["Offers", "offers"],
      ["Search Talent", "search-talent"],
      ["Past Hires", "past-hires"],
      ["Saved Freelancers", "saved-freelancers"],
    ],
    projects: [
      ["All Contracts", "all-contracts"],
      ["Admin Projects", "admin-projects"],
    ],
    insights: [
      ["Charges", "charges"],
      ["Transactions", "transactions"],
    ],
  };

  const handleNavigate = (page) => {
    setActiveMenu("");
    onNavigate(page);
  };

  const renderMenu = (label, key) => (
    <div className="nav-dropdown" key={key}>
      <button
        className="nav-item"
        onClick={() =>
          setActiveMenu(activeMenu === key ? "" : key)
        }
      >
        {label}
        <span className={`nav-chevron ${
          activeMenu === key ? "rotated" : ""
        }`} />
      </button>

      {activeMenu === key && (
        <div className="nav-dropdown-menu">
          {menus[key].map(([name, page]) => (
            <button
              key={page}
              onClick={() => handleNavigate(page)}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <header className="top">
      <button
        className="mini-logo"
        onClick={() => handleNavigate("projects")}
      >
        ✦
      </button>

      <nav className="main-nav">
        {isWorker ? (
          <>
            {renderMenu("Projects", "projects")}
            {renderMenu("Contracts", "contracts")}
            {renderMenu("Financials", "financials")}
          </>
        ) : (
          <>
            {renderMenu("Find Freelancers", "freelancers")}
            {renderMenu("My Projects", "projects")}
            {renderMenu("Insights", "insights")}
          </>
        )}

        <button
          className="nav-item no-chevron"
          onClick={() => handleNavigate("inbox")}
        >
          Inbox
        </button>
      </nav>

      <div className="grow" />

      <div className="talent">
        <span className="search-icon">⌕</span>
        <input placeholder={isWorker ? "Search projects" : "Search talent"} />
        <select aria-label="Search category">
          {isWorker ? <option>Projects</option> : <><option>Talent</option><option>Projects</option></>}
        </select>
      </div>

      <button
        className="notification-button"
        aria-label="Notifications"
        onClick={() => alert("Notifications coming soon")}
      >
        <span>♟</span>
        <small>10</small>
      </button>

      <ProfileDropdown
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />
    </header>
  );
}
