import { useState } from "react";
import WorkerAccountSettings from "../pages/WorkerAccountSettings.jsx";
import SearchTalent from "../pages/SearchTalent.jsx";

const workerDemo = {
  id: "worker-demo-001",
  first: "Worker",
  last: "Account",
  email: "worker@demo.com",
  role: "Worker",
  country: "India",
};

const requesterDemo = {
  id: "requester-demo-001",
  first: "Requester",
  last: "Account",
  email: "requester@demo.com",
  role: "Requester",
};

export default function BCM345Preview() {
  const [activeView, setActiveView] = useState("worker");
  const [workerPage, setWorkerPage] = useState("account-settings");

  const handleNavigate = (page) => {
    setWorkerPage(page);
    if (page === "search-talent") setActiveView("requester");
  };

  const handleLogout = () => {
    setActiveView("requester");
  };

  return (
    <div className="bcm345-preview">
      <div className="bcm345-preview-toolbar">
        <div>
          <strong>BCM-345 · Worker Availability</strong>
          <span>Interactive grooming preview</span>
        </div>
        <div className="bcm345-preview-switch">
          <button
            className={activeView === "worker" ? "active" : ""}
            onClick={() => setActiveView("worker")}
          >
            Worker view
          </button>
          <button
            className={activeView === "requester" ? "active" : ""}
            onClick={() => setActiveView("requester")}
          >
            Requester view
          </button>
        </div>
      </div>

      <div className="bcm345-preview-hint">
        {activeView === "worker"
          ? "Worker: change Your Availability in Account Settings, then switch to Requester view to review the badge and filter."
          : "Requester: view worker availability badges and use Filters → Available Now."}
      </div>

      {activeView === "worker" ? (
        <WorkerAccountSettings
          user={workerDemo}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      ) : (
        <SearchTalent
          user={requesterDemo}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      )}

      <style>{`
        .bcm345-preview { min-height: 100vh; background: #f5f6f4; }
        .bcm345-preview-toolbar {
          position: sticky; top: 0; z-index: 10000;
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px; flex-wrap: wrap; padding: 14px 24px;
          background: #22231f; color: #fff;
          box-shadow: 0 2px 10px rgba(0,0,0,.14);
        }
        .bcm345-preview-toolbar strong { display: block; font-size: 15px; }
        .bcm345-preview-toolbar span { display: block; margin-top: 3px; color: #c9cbc4; font-size: 12px; }
        .bcm345-preview-switch { display: flex; gap: 8px; }
        .bcm345-preview-switch button {
          border: 1px solid #77796f; border-radius: 8px; padding: 9px 14px;
          background: transparent; color: #fff; cursor: pointer; font-weight: 600;
        }
        .bcm345-preview-switch button.active { background: #16a05b; border-color: #16a05b; }
        .bcm345-preview-hint {
          padding: 10px 24px; background: #eaf5ee; color: #276443;
          font-size: 13px; border-bottom: 1px solid #d7e9dc;
        }
        @media (max-width: 600px) {
          .bcm345-preview-toolbar { padding: 12px; }
          .bcm345-preview-hint { padding: 10px 12px; }
          .bcm345-preview-switch { width: 100%; }
          .bcm345-preview-switch button { flex: 1; }
        }
      `}</style>
    </div>
  );
}
