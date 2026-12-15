
import { useMemo, useState } from "react";
import Header from "../components/Header.jsx";

const demoContracts = [
  {
    id: "CON-001",
    title: "AI Engineer",
    description: "AI-Powered Customer Support Assistant",
    worker: "arun shinde",
    workerRole: "AI Engineer",
    country: "India",
    status: "Active",
    type: "Hourly",
    started: "Sep 22, 2026",
    totalBudget: "$0.00",
    paid: "$17.50",
    billed: "$35.00",
    hourlyRate: "$5.00/hr",
    hours: "7.00h",
    spent: "$35.00",
    dueDate: "No due date",
    projectDescription:
      "Developed an AI-powered customer support assistant using Python, NLP, and Large Language Models (LLMs). The system understands user queries, generates relevant responses, retrieves information from a knowledge base, and helps automate common support tasks. Implemented data preprocessing, prompt engineering, API integration, and evaluation workflows to improve response accuracy and reliability.",
    settlement: "Dec 14, 2026 - Dec 20, 2026",
  },
  {
    id: "CON-002",
    title: "Full Stack Developer",
    description: "E-commerce Website Development",
    worker: "Rahul Patil",
    workerRole: "Full Stack Developer",
    country: "India",
    status: "Paused",
    type: "Hourly",
    started: "Oct 05, 2026",
    totalBudget: "$2,000.00",
    paid: "$450.00",
    billed: "$450.00",
    hourlyRate: "$25.00/hr",
    hours: "18.00h",
    spent: "$450.00",
    dueDate: "Dec 30, 2026",
    projectDescription:
      "Build and maintain a responsive e-commerce platform with product listings, shopping cart, secure checkout, and admin management features using React and Node.js.",
    settlement: "Not available",
  },
  {
    id: "CON-003",
    title: "UI/UX Designer",
    description: "Website Redesign and Prototyping",
    worker: "Priya Sharma",
    workerRole: "UI/UX Designer",
    country: "India",
    status: "Submitted for Review",
    type: "Fixed Price",
    started: "Nov 10, 2026",
    totalBudget: "$1,200.00",
    paid: "$0.00",
    billed: "$1,200.00",
    hourlyRate: "Fixed price",
    hours: "—",
    spent: "$1,200.00",
    dueDate: "Dec 18, 2026",
    projectDescription:
      "Create a complete website redesign including user flows, wireframes, high-fidelity screens, and an interactive Figma prototype.",
    settlement: "Under review",
  },
  {
    id: "CON-004",
    title: "Python Developer",
    description: "Data Automation and Reporting",
    worker: "Karan Mehta",
    workerRole: "Python Developer",
    country: "India",
    status: "Completed",
    type: "Hourly",
    started: "Aug 01, 2026",
    totalBudget: "$900.00",
    paid: "$900.00",
    billed: "$900.00",
    hourlyRate: "$30.00/hr",
    hours: "30.00h",
    spent: "$900.00",
    dueDate: "Nov 15, 2026",
    projectDescription:
      "Developed Python automation scripts and reporting workflows to reduce manual data processing and improve operational efficiency.",
    settlement: "Completed",
  },
  {
    id: "CON-005",
    title: "Mobile App Developer",
    description: "Cross-platform Mobile Application",
    worker: "Neha Joshi",
    workerRole: "Mobile App Developer",
    country: "India",
    status: "Terminated",
    type: "Fixed Price",
    started: "Jul 15, 2026",
    totalBudget: "$1,500.00",
    paid: "$300.00",
    billed: "$300.00",
    hourlyRate: "Fixed price",
    hours: "—",
    spent: "$300.00",
    dueDate: "Terminated",
    projectDescription:
      "Mobile application development using Flutter, including authentication, dashboard screens, API integration, and responsive layouts.",
    settlement: "Terminated",
  },
];

const tabs = [
  "All",
  "Active",
  "Paused",
  "Submitted for Review",
  "Completed",
  "Terminated",
];

const statusClass = (status) =>
  status.toLowerCase().replaceAll(" ", "-");

export default function AllContracts({
  user,
  onNavigate,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedContract, setSelectedContract] = useState(null);
  const [detailTab, setDetailTab] = useState("Overview");

  const visibleContracts = useMemo(() => {
    if (activeTab === "All") return demoContracts;

    return demoContracts.filter(
      (contract) => contract.status === activeTab
    );
  }, [activeTab]);

  const countFor = (tab) =>
    tab === "All"
      ? demoContracts.length
      : demoContracts.filter((c) => c.status === tab).length;

  const openDetails = (contract) => {
    setSelectedContract(contract);
    setDetailTab("Overview");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const messageWorker = () => {
    onNavigate("inbox");
  };

  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="contracts-page">
        {!selectedContract ? (
          <>
            <div className="contracts-heading">
              <h2>Contracts</h2>
              <p>
                View and manage all your contracts, including active,
                paused, submitted, and terminated contracts.
              </p>
            </div>

            <div className="contract-tabs">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                  <span>{countFor(tab)}</span>
                </button>
              ))}
            </div>

            <div className="contracts-list">
              {visibleContracts.length > 0 ? (
                visibleContracts.map((contract) => (
                  <ContractCard
                    key={contract.id}
                    contract={contract}
                    onView={() => openDetails(contract)}
                    onMessage={messageWorker}
                  />
                ))
              ) : (
                <div className="contract-empty">
                  <div className="contract-empty-icon">▤</div>
                  <h3>No {activeTab.toLowerCase()} contracts</h3>
                  <p>
                    You don't have any {activeTab.toLowerCase()} contracts.
                  </p>
                </div>
              )}
            </div>
          </>
        ) : (
          <ContractDetails
            contract={selectedContract}
            detailTab={detailTab}
            setDetailTab={setDetailTab}
            onBack={() => setSelectedContract(null)}
            onMessage={messageWorker}
          />
        )}
      </main>

      <button className="help">?</button>
    </div>
  );
}

function ContractCard({ contract, onView, onMessage }) {
  return (
    <article className="contract-card">
      <div className="contract-card-top">
        <div>
          <h3>{contract.title}</h3>
          <strong>{contract.description}</strong>
          <a className="contract-more" onClick={onView}>
            more
          </a>
        </div>

        <span className={`contract-status ${statusClass(contract.status)}`}>
          {contract.status}
        </span>

        <div className="contract-card-actions">
          <button onClick={onView}>◎ &nbsp;View details</button>
          <button onClick={onMessage}>▢ &nbsp;Message worker</button>
        </div>
      </div>

      <div className="contract-card-columns">
        <section>
          <h4>♟ &nbsp;Hired Talent</h4>
          <p>{contract.worker}</p>
        </section>

        <section>
          <h4>◉ &nbsp;Budget &amp; Payments</h4>
          <div className="contract-value">
            <span>Total Budget:</span>
            <span>{contract.totalBudget}</span>
          </div>
          <div className="contract-value">
            <span>Paid:</span>
            <span>{contract.paid}</span>
          </div>
          <div className="contract-value">
            <span>Billed:</span>
            <span>{contract.billed}</span>
          </div>
          <div className="contract-value">
            <span>Hourly Rate:</span>
            <span>{contract.hourlyRate}</span>
          </div>
        </section>

        <section>
          <h4>▦ &nbsp;Timeline</h4>
          <div className="contract-value">
            <span>Started:</span>
            <span>{contract.started}</span>
          </div>
        </section>
      </div>

      {contract.status === "Active" && (
        <>
          <div className="contract-separator" />

          <div className="upcoming-settlement">
            <div>
              <h4>▦ &nbsp;Upcoming Settlement</h4>
              <p>{contract.settlement}</p>
              <small>00:00 hrs (Opens on Next Monday)</small>
              <br />
              <button disabled>Review Settlement</button>
              <small className="settlement-note">
                ◷ Next settlement available on Monday at 00:00 IST
              </small>
            </div>
            <span className="settlement-progress">In Progress</span>
          </div>

          <div className="contract-separator" />

          <div className="contract-bottom-stats">
            <div>
              <h4>◉ &nbsp;Budget Usage</h4>
              <span>{contract.spent} spent</span>
            </div>
            <div>
              <strong>No budget limit</strong>
              <span>No limit</span>
            </div>
            <div>
              <h4>◷ &nbsp;Time Progress</h4>
              <span>{contract.dueDate}</span>
            </div>
          </div>
        </>
      )}
    </article>
  );
}

function ContractDetails({
  contract,
  detailTab,
  setDetailTab,
  onBack,
  onMessage,
}) {
  const detailTabs = [
    "Overview",
    "Time Tracking",
    "Analytics",
    "Team",
    "Activity Log",
  ];

  return (
    <div className="contract-details-page">
      <button className="contract-back" onClick={onBack}>
        ← &nbsp;Contract Details
      </button>
      <p className="contract-details-subtitle">
        View and manage your contract details.
      </p>

      <section className="contract-details-header">
        <div>
          <h3>{contract.title}</h3>
          <p>Started on {contract.started}</p>
          <span className={`contract-status ${statusClass(contract.status)}`}>
            {contract.status.toUpperCase()}
          </span>
          <span className="contract-type">{contract.type.toUpperCase()}</span>
        </div>

        <div className="contract-details-actions">
          <button onClick={onMessage}>▢ &nbsp;Message Worker</button>
          <button disabled>Review Settlement</button>
          <button disabled>Pause Contract</button>
          <button className="terminate-button" disabled>
            × &nbsp;Terminate Contract
          </button>
        </div>
      </section>

      <div className="contract-summary-cards">
        <div>
          <h4>◷ &nbsp;Time Tracking</h4>
          <p>{contract.hours} worked</p>
          <span>No limit</span>
        </div>
        <div>
          <h4>◉ &nbsp;Spending</h4>
          <p>{contract.spent} spent</p>
          <span>No budget limit</span>
        </div>
        <div>
          <h4>▦ &nbsp;Timeline</h4>
          <p>Project timeline</p>
          <span>{contract.dueDate}</span>
        </div>
      </div>

      <div className="contract-detail-tabs">
        {detailTabs.map((tab) => (
          <button
            key={tab}
            className={detailTab === tab ? "active" : ""}
            onClick={() => setDetailTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {detailTab === "Overview" && (
        <div className="contract-detail-grid">
          <div className="contract-detail-main">
            <section className="contract-detail-panel">
              <h3>Project Details</h3>
              <h4>Description</h4>
              <strong>{contract.description}</strong>
              <p>{contract.projectDescription}</p>

              <div className="contract-project-meta">
                <div>
                  <strong>Hourly Rate</strong>
                  <p>{contract.hourlyRate}</p>
                </div>
                <div>
                  <strong>Max Hours</strong>
                  <p>No limit hours</p>
                </div>
                <div>
                  <strong>Duration</strong>
                  <p>Ongoing</p>
                </div>
                <div>
                  <strong>Budget Limit</strong>
                  <p>{contract.totalBudget}</p>
                </div>
              </div>
            </section>

            <section className="contract-detail-panel">
              <h3>Hired Talent</h3>
              <p>♙ &nbsp;{contract.worker}</p>
              <span>{contract.workerRole} · {contract.country}</span>
            </section>
          </div>

          <aside className="contract-detail-sidebar">
            <section className="contract-detail-panel">
              <h3>▦ &nbsp;Upcoming Settlement</h3>
              <span className="settlement-progress">
                {contract.status === "Active" ? "In Progress" : contract.status}
              </span>
              <p>{contract.settlement}</p>
              <p>00:00 hrs (Opens on Next Monday)</p>
              <button disabled>Review Settlement</button>
              <small>Next settlement available on Monday at 00:00 IST</small>
            </section>

            <section className="contract-detail-panel">
              <h3>Contract Summary</h3>
              <SummaryRow label="Contract Type" value={contract.type.toUpperCase()} />
              <SummaryRow label="Total Hours" value={contract.hours} />
              <SummaryRow label="Hourly Rate" value={contract.hourlyRate} />
              <SummaryRow label="Total Paid" value={contract.paid} />
              <SummaryRow label="Total Billed" value={contract.billed} />
              <SummaryRow label="Status" value={contract.status} />
            </section>
          </aside>
        </div>
      )}

      {detailTab !== "Overview" && (
        <section className="contract-detail-panel contract-tab-placeholder">
          <h3>{detailTab}</h3>
          <p>
            {detailTab} information for {contract.title} will be displayed here.
          </p>
        </section>
      )}
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="contract-summary-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
