import { useState } from "react";
import Inbox from "../pages/Inbox.jsx";

const workerDemo = {
  id: "worker-demo-001",
  first: "Arun",
  last: "Shinde",
  email: "worker@demo.com",
  role: "Worker",
  country: "India",
};

const requesterDemo = {
  id: "requester-demo-001",
  first: "Priya",
  last: "Account",
  email: "requester@demo.com",
  role: "Requester",
  country: "India",
};

export default function BCM346Preview() {
  const [activeView, setActiveView] = useState("worker");
  const user = activeView === "worker" ? workerDemo : requesterDemo;

  return (
    <div className="bcm346-preview">
      <div className="bcm346-preview-toolbar">
        <div>
          <strong>BCM-346 · Contextual Smart Reply Suggestions</strong>
          <span>Actual Liceum Inbox prototype · Interactive demo</span>
        </div>

        <div className="bcm346-preview-switch">
          <button
            type="button"
            className={activeView === "worker" ? "active" : ""}
            onClick={() => setActiveView("worker")}
          >
            Worker view
          </button>
          <button
            type="button"
            className={activeView === "requester" ? "active" : ""}
            onClick={() => setActiveView("requester")}
          >
            Requester view
          </button>
        </div>
      </div>

      <div className="bcm346-preview-hint">
        {activeView === "worker"
          ? "Worker demo: select an incoming message, click a suggested reply, edit it if needed, then press Send."
          : "Requester demo: same Inbox experience from the Requester dashboard. Smart replies appear only below incoming messages."}
      </div>

      <Inbox
        user={user}
        onNavigate={() => {}}
        onLogout={() => setActiveView("requester")}
      />

      <style>{`
        .bcm346-preview {
          min-height: 100vh;
          background: #f5f6f4;
        }
        .bcm346-preview-toolbar {
          position: relative;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          padding: 13px 22px;
          background: #22231f;
          color: #fff;
          box-shadow: 0 2px 10px rgba(0,0,0,.12);
        }
        .bcm346-preview-toolbar strong {
          display: block;
          font-size: 14px;
        }
        .bcm346-preview-toolbar span {
          display: block;
          margin-top: 3px;
          color: #c9cbc4;
          font-size: 12px;
        }
        .bcm346-preview-switch {
          display: flex;
          gap: 8px;
        }
        .bcm346-preview-switch button {
          border: 1px solid #77796f;
          border-radius: 8px;
          padding: 8px 13px;
          background: transparent;
          color: #fff;
          cursor: pointer;
          font-weight: 600;
        }
        .bcm346-preview-switch button.active {
          background: #15945a;
          border-color: #15945a;
        }
        .bcm346-preview-hint {
          padding: 9px 22px;
          background: #eaf5ee;
          color: #276443;
          border-bottom: 1px solid #d7e9dc;
          font-size: 12px;
        }
        @media (max-width: 600px) {
          .bcm346-preview-toolbar { padding: 12px; }
          .bcm346-preview-hint { padding: 9px 12px; }
          .bcm346-preview-switch { width: 100%; }
          .bcm346-preview-switch button { flex: 1; }
        }
      `}</style>
    </div>
  );
}
