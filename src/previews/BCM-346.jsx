import { useState } from "react";
import Inbox, { initialConversations } from "../pages/Inbox.jsx";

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
  last: "Requester",
  email: "requester@demo.com",
  role: "Requester",
  country: "India",
};

// One shared conversation store is used by both account views.
// Existing demo messages are assigned a sender role relative to Requester view.
const createSharedDemoConversations = () =>
  initialConversations.map((conversation) => ({
    ...conversation,
    messages: conversation.messages.map((item) => ({
      ...item,
      senderRole: item.senderRole || (item.incoming ? "Worker" : "Requester"),
    })),
  }));

export default function BCM346Preview() {
  const [activeView, setActiveView] = useState("requester");
  const [sharedConversations, setSharedConversations] = useState(
    createSharedDemoConversations
  );

  const user = activeView === "worker" ? workerDemo : requesterDemo;

  return (
    <div className="bcm346-preview">
      <div className="bcm346-preview-toolbar">
        <div>
          <strong>BCM-346 · Contextual Smart Reply Suggestions</strong>
          <span>Shared Requester ↔ Worker conversation · Interactive prototype demo</span>
        </div>

        <div className="bcm346-preview-switch">
          <button
            type="button"
            className={activeView === "requester" ? "active" : ""}
            onClick={() => setActiveView("requester")}
          >
            Requester account
          </button>
          <button
            type="button"
            className={activeView === "worker" ? "active" : ""}
            onClick={() => setActiveView("worker")}
          >
            Worker account
          </button>
        </div>
      </div>

      <div className="bcm346-preview-hint">
        {activeView === "requester"
          ? "Step 1: Send a message from Requester. Then switch to Worker account to receive it and use Smart Reply suggestions."
          : "Step 2: The Requester message appears here as incoming. Choose a suggested reply and press Send; then switch back to Requester."}
      </div>

      <Inbox
        key={activeView}
        user={user}
        onNavigate={() => {}}
        onLogout={() => {}}
        sharedConversations={sharedConversations}
        onSharedConversationsChange={setSharedConversations}
      />

      <style>{`
        .bcm346-preview { min-height: 100vh; background: #f5f6f4; }
        .bcm346-preview-toolbar {
          position: relative; z-index: 1000;
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px; flex-wrap: wrap; padding: 13px 22px;
          background: #22231f; color: #fff;
          box-shadow: 0 2px 10px rgba(0,0,0,.12);
        }
        .bcm346-preview-toolbar strong { display: block; font-size: 14px; }
        .bcm346-preview-toolbar span {
          display: block; margin-top: 3px; color: #c9cbc4; font-size: 12px;
        }
        .bcm346-preview-switch { display: flex; gap: 8px; }
        .bcm346-preview-switch button {
          border: 1px solid #77796f; border-radius: 8px; padding: 8px 13px;
          background: transparent; color: #fff; cursor: pointer; font-weight: 600;
        }
        .bcm346-preview-switch button.active {
          background: #15945a; border-color: #15945a;
        }
        .bcm346-preview-hint {
          padding: 9px 22px; background: #eaf5ee; color: #276443;
          border-bottom: 1px solid #d7e9dc; font-size: 12px;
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
