import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";

const AVAILABILITY_KEY = "liceum-worker-availability";

const retentionPolicies = [
  {
    category: "Worker Account & Identity",
    data: "Name, photo, title, overview, address, ZIP, badge",
    purpose: "Account management, marketplace profile, contracting, payouts",
    retention: "Active + 30 days; retain only fields required for financial/legal records for applicable statutory period",
    action: "Revoke access; delete unnecessary profile PII; pseudonymize retained transaction/audit references",
    status: "Field-level legal mapping required",
    tone: "warning",
  },
  {
    category: "Portfolio & Qualifications",
    data: "Employment history, work history, education, language",
    purpose: "Marketplace profile and matching",
    retention: "Active + 30 days",
    action: "HARD DELETE unless a separate documented purpose requires retention",
    status: "Strong recommendation",
    tone: "success",
  },
  {
    category: "Proposals & Offers Submitted",
    data: "Applied proposals, cover letters, files, offers",
    purpose: "Marketplace matching, negotiation, contract formation, dispute defense",
    retention: "Rejected/withdrawn: 90 days after project closure; accepted: retain with contract",
    action: "Hard-delete rejected attachments; accepted proposal retained only as necessary contractual evidence",
    status: "Business recommendation; legal period needs jurisdiction mapping",
    tone: "warning",
  },
  {
    category: "Work Submissions & Deliverables",
    data: "Milestone submissions, revisions, deliverable files",
    purpose: "Contract performance, acceptance, payment/escrow evidence, dispute defense",
    retention: "7 years only where documented contractual/legal/accounting need supports it",
    action: "Delete physical files when no longer required; retain minimum metadata/evidence where justified",
    status: "Needs contract/accounting justification",
    tone: "warning",
  },
  {
    category: "Skill Assessment Telemetry",
    data: "Assessment, Tensoract user ID, Tensoract session ID",
    purpose: "Skills verification, matching, fraud prevention",
    retention: "Active profile + 1 year after assessment",
    action: "Hard-delete detailed telemetry; retain genuinely anonymous aggregate statistics",
    status: "Reasonable operational policy",
    tone: "success",
  },
  {
    category: "Payout & Withdrawal Data",
    data: "Bank details, PayPal email, tax ID, tax forms, withdrawal records",
    purpose: "Payment, tax, AML/KYC, fraud prevention",
    retention: "Retain required tax/accounting/KYC records for the applicable statutory period; raw banking credentials should be much shorter-lived",
    action: "Delete/revoke raw bank/payment credentials when no longer necessary; retain minimum transaction/tax evidence",
    status: "Original legal citation requires substantial verification",
    tone: "danger",
  },
  {
    category: "Worker Balance & Financial Metrics",
    data: "Worker balance, total earnings, held balance",
    purpose: "Accounting, reconciliation, payout calculation",
    retention: "Applicable statutory period; 8 years only if verified for the specific records",
    action: "Preserve accounting ledger where required; remove unnecessary worker identifiers or pseudonymize",
    status: "Needs exact accounting/tax mapping",
    tone: "warning",
  },
  {
    category: "Reviews & Ratings Received",
    data: "Ratings, hiring history, feedback comments",
    purpose: "Marketplace reputation and trust",
    retention: "Remove worker/reviewer identifiers where feasible; retain genuinely anonymous aggregate statistics where justified",
    action: "Anonymize only if true anonymization is achieved; otherwise pseudonymize",
    status: "Privacy analysis required",
    tone: "warning",
  },
  {
    category: "Saved & Hidden Projects",
    data: "Saved projects, hidden projects",
    purpose: "Personalization",
    retention: "30 days after account deletion",
    action: "HARD DELETE",
    status: "Strong recommendation",
    tone: "success",
  },
];

const policyTabs = [
  "Retention Controls",
  "Grace Recovery Queue",
  "Deletion Audit Trail",
  "DSR & Consent Records",
];

export default function WorkerAccountSettings({ user, onNavigate, onLogout }) {
  const workerKey = user?.email?.toLowerCase() || "worker-demo";
  const [name, setName] = useState(
    [user?.first, user?.last].filter(Boolean).join(" ") || ""
  );
  const [photo, setPhoto] = useState("");
  const [availability, setAvailability] = useState("available");
  const [activeTab, setActiveTab] = useState(0);
  const [policySearch, setPolicySearch] = useState("");
  const [showDevices, setShowDevices] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(AVAILABILITY_KEY) || "{}");
      setAvailability(saved[workerKey] || "available");
    } catch {
      setAvailability("available");
    }
  }, [workerKey]);

  const notify = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const saveAvailability = (value) => {
    setAvailability(value);
    try {
      const saved = JSON.parse(localStorage.getItem(AVAILABILITY_KEY) || "{}");
      saved[workerKey] = value;
      localStorage.setItem(AVAILABILITY_KEY, JSON.stringify(saved));
      notify("Your availability has been updated.");
    } catch {
      notify("Unable to save availability.", "error");
    }
  };

  const saveName = () => {
    try {
      const storedUser = JSON.parse(
        localStorage.getItem("liceum-demo-requester") || "{}"
      );
      storedUser.first = name.trim();
      localStorage.setItem("liceum-demo-requester", JSON.stringify(storedUser));
      notify("Profile name updated in this demo.");
    } catch {
      notify("Unable to update profile name.", "error");
    }
  };

  const savePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notify("Please select an image file.", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(reader.result);
      notify("Profile picture preview updated.");
    };
    reader.readAsDataURL(file);
  };

  const updatePassword = () => {
    if (!newPassword || !repeatPassword) {
      notify("Please enter and repeat your new password.", "error");
      return;
    }
    if (newPassword !== repeatPassword) {
      notify("Passwords do not match.", "error");
      return;
    }
    if (newPassword.length < 8) {
      notify("Password must contain at least 8 characters.", "error");
      return;
    }
    notify(
      "Password UI validated. Backend integration is required to change the actual password."
    );
    setNewPassword("");
    setRepeatPassword("");
  };

  const filteredPolicies = retentionPolicies.filter((item) =>
    [item.category, item.data, item.purpose, item.retention, item.action, item.status]
      .join(" ")
      .toLowerCase()
      .includes(policySearch.toLowerCase())
  );

  const cardStyle = {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "16px",
    padding: "26px",
    marginBottom: "12px",
  };
  const headingStyle = {
    margin: "0 0 10px",
    fontSize: "17px",
    fontWeight: 650,
    color: "#202124",
  };
  const descriptionStyle = {
    margin: "0 0 24px",
    color: "#737373",
    fontSize: "15px",
  };
  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #dedede",
    borderRadius: "7px",
    fontSize: "15px",
    boxSizing: "border-box",
    marginTop: "7px",
  };
  const darkButton = {
    background: "#343330",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "12px 17px",
    fontWeight: 600,
    cursor: "pointer",
  };

  return (
    <div className="app">
      <Header user={user} onNavigate={onNavigate} onLogout={onLogout} />

      <main
        style={{
          maxWidth: "1450px",
          margin: "0 auto",
          padding: "40px 30px 70px",
        }}
      >
        {message && (
          <div
            style={{
              ...cardStyle,
              padding: "13px 18px",
              color: messageType === "error" ? "#b42318" : "#168653",
            }}
          >
            {message}
          </div>
        )}

        {/* PROFILE PICTURE */}
        <section style={cardStyle}>
          <h3 style={headingStyle}>Your Profile Picture</h3>
          <p style={descriptionStyle}>
            Please choose a photo to upload as your profile picture.
          </p>
          <label
            style={{ display: "flex", alignItems: "center", gap: "20px", cursor: "pointer" }}
          >
            <span
              style={{
                width: "86px",
                height: "86px",
                borderRadius: "50%",
                border: "1px solid #eeeeee",
                display: "grid",
                placeItems: "center",
                overflow: "hidden",
                fontSize: "30px",
                color: "#555",
                flexShrink: 0,
              }}
            >
              {photo ? (
                <img
                  src={photo}
                  alt="Profile"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                "▧"
              )}
            </span>
            <span>
              <strong style={{ fontWeight: 500 }}>Upload a Profile Picture</strong>
              <small style={{ display: "block", marginTop: "7px" }}>
                Choose a photo to upload as your profile picture.
              </small>
              <input
                type="file"
                accept="image/*"
                onChange={savePhoto}
                style={{ display: "block", marginTop: "10px" }}
              />
            </span>
          </label>
        </section>

        {/* NAME + AVAILABILITY SIDE BY SIDE */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
            gap: "12px",
            marginBottom: "12px",
            alignItems: "stretch",
          }}
        >
          <section style={{ ...cardStyle, marginBottom: 0 }}>
            <h3 style={headingStyle}>Your Name</h3>
            <p style={descriptionStyle}>
              Update your name to be displayed on your profile.
            </p>
            <p style={{ marginBottom: "8px" }}>Current Username</p>
            <p style={{ color: "#737373", marginTop: 0 }}>
              {user?.username || name || "Worker"}
            </p>
            <label>
              Your Name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
                placeholder="Enter your name"
              />
            </label>
            <button
              style={{ ...darkButton, marginTop: "17px" }}
              onClick={saveName}
            >
              Update Profile
            </button>
          </section>

          <section style={{ ...cardStyle, marginBottom: 0 }}>
            <h3 style={headingStyle}>Your Availability</h3>
            <p style={descriptionStyle}>
              Let requesters know whether you are currently available for new projects.
            </p>
            <strong>
              {availability === "available" ? "🟢 Available Now" : "⚪ Not Available"}
            </strong>
            <p style={{ color: "#737373", marginTop: "8px" }}>
              {availability === "available"
                ? "Your profile can be shown as available to requesters."
                : "Your profile will be shown as not available to requesters."}
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button
                onClick={() => saveAvailability("available")}
                style={{
                  padding: "12px 16px",
                  borderRadius: "8px",
                  border: "1px solid #08a34b",
                  background: availability === "available" ? "#08a34b" : "#fff",
                  color: availability === "available" ? "#fff" : "#087c40",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Available Now
              </button>
              <button
                onClick={() => saveAvailability("unavailable")}
                style={{
                  padding: "12px 16px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  background: availability === "unavailable" ? "#343330" : "#fff",
                  color: availability === "unavailable" ? "#fff" : "#343330",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Not Available
              </button>
            </div>
          </section>
        </div>

        {/* EMAIL */}
        <section style={cardStyle}>
          <h3 style={headingStyle}>Update your Email</h3>
          <p style={descriptionStyle}>
            Update your email address you use to login to your account.
          </p>
          <p style={{ marginBottom: 0 }}>
            Current Email: <strong>{user?.email || "Not available"}</strong>
          </p>
          <p style={{ color: "#888", fontSize: "13px" }}>
            Email change requires account verification.
          </p>
        </section>

        {/* PASSWORD */}
        <section style={cardStyle}>
          <h3 style={headingStyle}>Change password</h3>
          <div
            style={{
              border: "1px solid #9bb8ec",
              color: "#2865c7",
              padding: "13px 17px",
              borderRadius: "8px",
              margin: "24px 0",
            }}
          >
            You signed in using Google/Apple OAuth and have not set a password yet.
            Set a password to enable signing in with your email and password.
          </div>
          <label>
            New Password
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter your new password"
              style={inputStyle}
            />
          </label>
          <label style={{ display: "block", marginTop: "20px" }}>
            Repeat New Password
            <input
              type="password"
              value={repeatPassword}
              onChange={(e) => setRepeatPassword(e.target.value)}
              placeholder="Enter your new password again"
              style={inputStyle}
            />
          </label>
          <p style={{ color: "#888", fontSize: "13px" }}>
            Please repeat your new password to confirm it.
          </p>
          <button
            style={{ ...darkButton, marginTop: "12px" }}
            onClick={updatePassword}
          >
            Update password
          </button>
        </section>

        {/* ACTIVE DEVICES */}
        <section style={cardStyle}>
          <h3 style={headingStyle}>Active Devices</h3>
          <p style={descriptionStyle}>
            Manage the devices that are currently logged into our account.
          </p>
          <button
            onClick={() => setShowDevices(!showDevices)}
            style={{
              ...darkButton,
              background: "#f3f3f0",
              color: "#222",
              border: "1px solid #e0e0dc",
            }}
          >
            ▣ &nbsp; {showDevices ? "Hide Devices" : "View all Devices"}
          </button>
          {showDevices && (
            <p style={{ color: "#737373", marginTop: "18px" }}>
              Current browser session · Device management requires backend session integration.
            </p>
          )}
        </section>

        {/* IDENTITY VERIFICATION */}
        <section style={cardStyle}>
          <h3 style={headingStyle}>Identity Verification</h3>
          <p style={descriptionStyle}>
            Verify your identity by taking part in the verification process.
          </p>
          <div
            style={{
              background: "#08a34b",
              color: "#fff",
              borderRadius: "9px",
              padding: "18px 24px",
            }}
          >
            <strong>✓ &nbsp; Identity Verification Successful</strong>
            <div style={{ marginTop: "6px" }}>
              Your account has been verified successfully
            </div>
          </div>
        </section>

        {/* PAYMENT METHODS */}
        <section style={cardStyle}>
          <h3 style={headingStyle}>Payment Methods</h3>
          <p style={descriptionStyle}>
            Add and verify payment methods for making payments or receiving payouts.
          </p>
          <button
            style={darkButton}
            onClick={() => notify("Payment Methods integration is coming soon.")}
          >
            ▤ &nbsp; Manage Payment Methods
          </button>
        </section>

        {/* DANGER ZONE */}
        <section style={{ ...cardStyle, border: "1px solid #e36b6b" }}>
          <h3 style={headingStyle}>Danger Zone</h3>
          <p style={descriptionStyle}>
            Some actions cannot be undone. Please be careful.
          </p>
          <strong>Delete your Account</strong>
          <p style={{ color: "#737373", margin: "8px 0 18px" }}>
            This will deactivate your account. Your profile will no longer be active,
            and you will be signed out immediately.
          </p>
          <button
            style={{ ...darkButton, background: "#e74747" }}
            onClick={() =>
              notify("Account deletion requires a secure backend confirmation.", "error")
            }
          >
            Delete your Account
          </button>
        </section>

        {/* DATA RETENTION HEADER */}
        <section
          style={{
            background: "#08a34b",
            color: "#fff",
            borderRadius: "17px 17px 0 0",
            padding: "26px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2 style={{ margin: "0 0 8px", fontSize: "21px" }}>
              ◈ &nbsp; Data Retention & Compliance Controls
            </h2>
            <p style={{ margin: 0, lineHeight: 1.6 }}>
              Enforce GDPR & DPDP Act compliance policies across worker identity,
              portfolio, proposal, deliverable, time tracking, payout, and preference
              data categories.
            </p>
          </div>
          <button
            onClick={() => notify("Retention policy view refreshed.")}
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "8px",
              padding: "12px 18px",
              cursor: "pointer",
            }}
          >
            ↻ &nbsp; Refresh
          </button>
        </section>

        {/* DATA RETENTION TABLE */}
        <section
          style={{
            ...cardStyle,
            borderRadius: "0 0 16px 16px",
            overflow: "hidden",
            padding: "22px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: "14px",
              marginBottom: "25px",
            }}
          >
            {[
              ["ACTIVE RETENTION POLICIES", "10", "#eff6ff"],
              ["IN GRACE RECOVERY QUEUE", "0", "#fffbeb"],
              ["PROOF-OF-DELETION LOGS", "0", "#ecfdf3"],
              ["DSR COMPLIANCE REQUESTS", "0", "#f5f0ff"],
            ].map(([label, value, background]) => (
              <div
                key={label}
                style={{
                  background,
                  border: "1px solid #e5e7eb",
                  borderRadius: "16px",
                  padding: "18px",
                }}
              >
                <small style={{ fontWeight: 700 }}>{label}</small>
                <div style={{ fontSize: "28px", fontWeight: 700 }}>{value}</div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "12px",
              marginBottom: "25px",
            }}
          >
            {policyTabs.map((tab, index) => (
              <button
                key={tab}
                onClick={() => setActiveTab(index)}
                style={{
                  padding: "13px 5px",
                  background: "#fff",
                  border: "none",
                  borderBottom: activeTab === index ? "4px solid #08a34b" : "4px solid #dedede",
                  color: activeTab === index ? "#07964a" : "#737373",
                  fontWeight: 650,
                  cursor: "pointer",
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 0 ? (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "15px",
                  flexWrap: "wrap",
                  marginBottom: "15px",
                }}
              >
                <div>
                  <h3 style={{ margin: 0 }}>Data Retention Policy Table</h3>
                  <p style={{ color: "#737373", margin: "5px 0" }}>
                    Configured retention periods and compliance requirements for Worker platform data.
                  </p>
                </div>
                <input
                  value={policySearch}
                  onChange={(e) => setPolicySearch(e.target.value)}
                  placeholder="⌕ Search categories or data points..."
                  style={{ ...inputStyle, maxWidth: "330px", margin: 0 }}
                />
              </div>

              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    minWidth: "1150px",
                    fontSize: "13px",
                    lineHeight: 1.6,
                  }}
                >
                  <thead>
                    <tr style={{ background: "#f8f8f8", textAlign: "left" }}>
                      {[
                        "DATA CATEGORY",
                        "KEY DATA POINTS",
                        "PURPOSE",
                        "RECOMMENDED RETENTION",
                        "ACTION & HANDLING",
                        "VERIFICATION STATUS",
                        "ACTIONS",
                      ].map((heading) => (
                        <th
                          key={heading}
                          style={{ padding: "14px 10px", borderBottom: "1px solid #e5e5e5" }}
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPolicies.map((item) => (
                      <tr key={item.category}>
                        <td style={{ padding: "15px 10px", fontWeight: 700 }}>{item.category}</td>
                        <td style={{ padding: "15px 10px" }}>{item.data}</td>
                        <td style={{ padding: "15px 10px", color: "#737373" }}>{item.purpose}</td>
                        <td style={{ padding: "15px 10px", color: "#2458bd", fontWeight: 600 }}>{item.retention}</td>
                        <td style={{ padding: "15px 10px", color: "#737373" }}>{item.action}</td>
                        <td style={{ padding: "15px 10px" }}>
                          <span
                            style={{
                              display: "inline-block",
                              padding: "7px 9px",
                              borderRadius: "7px",
                              background:
                                item.tone === "success" ? "#ecfdf3" : item.tone === "danger" ? "#fff1f1" : "#fffbeb",
                              color:
                                item.tone === "success" ? "#087653" : item.tone === "danger" ? "#b4234b" : "#925b08",
                            }}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td style={{ padding: "15px 10px" }}>
                          <button
                            onClick={() => notify(`${item.category}: details view is a demo.`)}
                            style={{ border: "none", background: "transparent", cursor: "pointer", whiteSpace: "nowrap" }}
                          >
                            ⓘ Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredPolicies.length === 0 && (
                  <p style={{ padding: "20px", color: "#737373" }}>
                    No matching data categories found.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div style={{ padding: "30px 10px", color: "#737373" }}>
              {policyTabs[activeTab]} will be connected to the compliance backend.
            </div>
          )}
        </section>
      </main>

      <button className="help">?</button>
    </div>
  );
}
