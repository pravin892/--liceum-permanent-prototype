
import { useMemo, useState } from "react";
import Header from "../components/Header.jsx";

// ==========================================
// HELPERS
// ==========================================

const money = (amount) =>
  "$" +
  Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const transactionBase = [
  {
    date: "Dec 12, 2026",
    time: "02:30 PM",
    type: "Escrow Payment",
    project: "AI Development Platform",
    contract: "CNT-1046",
    description: "Escrow funded for contract CNT-1046",
    amount: -500,
    fee: 0,
    status: "Completed",
  },
  {
    date: "Nov 28, 2026",
    time: "11:20 AM",
    type: "Payment Release",
    project: "AI Development Platform",
    contract: "CNT-1045",
    description: "Payment released to worker",
    amount: -2500,
    fee: 0,
    status: "Completed",
  },
  {
    date: "Nov 10, 2026",
    time: "04:15 PM",
    type: "Escrow Payment",
    project: "Website Redesign",
    contract: "CNT-1012",
    description: "Escrow funded for contract CNT-1012",
    amount: -500,
    fee: 0,
    status: "Completed",
  },
  {
    date: "Oct 22, 2026",
    time: "01:40 PM",
    type: "Payment Release",
    project: "Website Redesign",
    contract: "CNT-1012",
    description: "Payment released to worker",
    amount: -1500,
    fee: 0,
    status: "Completed",
  },
  {
    date: "Oct 05, 2026",
    time: "10:05 AM",
    type: "Fee Charged",
    project: "AI Development Platform",
    contract: "CNT-1045",
    description: "Platform fee (4%)",
    amount: -200,
    fee: 0,
    status: "Completed",
  },
  {
    date: "Sep 18, 2026",
    time: "03:25 PM",
    type: "Refund",
    project: "Mobile App Development",
    contract: "CNT-0988",
    description: "Refund for cancelled contract",
    amount: 350,
    fee: 0,
    status: "Refunded",
  },
];

const transactions = Array.from({ length: 156 }, (_, index) => {
  const item = transactionBase[index % transactionBase.length];

  return {
    ...item,
    id: `TXN-2026-${String(index + 1).padStart(4, "0")}`,
  };
});

const invoiceBase = [
  {
    number: "INV-2026-0048",
    type: "Invoice",
    project: "AI Development Platform",
    contract: "CNT-1046",
    date: "Dec 12, 2026",
    amount: 2500,
    status: "Paid",
  },
  {
    number: "INV-2026-0047",
    type: "Invoice",
    project: "AI Development Platform",
    contract: "CNT-1045",
    date: "Nov 28, 2026",
    amount: 500,
    status: "Paid",
  },
  {
    number: "INV-2026-0046",
    type: "Receipt",
    project: "Website Redesign",
    contract: "CNT-1012",
    date: "Nov 10, 2026",
    amount: 1500,
    status: "Paid",
  },
  {
    number: "INV-2026-0045",
    type: "Invoice",
    project: "Mobile App Development",
    contract: "CNT-0988",
    date: "Oct 22, 2026",
    amount: 2000,
    status: "Pending",
  },
  {
    number: "INV-2026-0044",
    type: "Receipt",
    project: "AI Development Platform",
    contract: "CNT-1045",
    date: "Oct 05, 2026",
    amount: 200,
    status: "Paid",
  },
  {
    number: "INV-2026-0043",
    type: "Invoice",
    project: "Data Analysis & Reporting",
    contract: "CNT-0975",
    date: "Sep 18, 2026",
    amount: 750,
    status: "Cancelled",
  },
];

const invoices = Array.from({ length: 24 }, (_, index) => {
  const item = invoiceBase[index % invoiceBase.length];

  return {
    ...item,
    number: `INV-2026-${String(48 - index).padStart(4, "0")}`,
  };
});

const financialProjects = [
  {
    id: "PRJ-0012",
    name: "AI Development Platform",
    total: 5000,
    paid: 4000,
    pending: 1000,
    contracts: 2,
    status: "Active",
  },
  {
    id: "PRJ-0011",
    name: "Website Redesign",
    total: 3450,
    paid: 3450,
    pending: 0,
    contracts: 1,
    status: "Completed",
  },
  {
    id: "PRJ-0009",
    name: "Mobile App Development",
    total: 2500,
    paid: 1750,
    pending: 750,
    contracts: 2,
    status: "Active",
  },
  {
    id: "PRJ-0007",
    name: "Data Analysis & Reporting",
    total: 1500,
    paid: 1000,
    pending: 500,
    contracts: 1,
    status: "Active",
  },
  ...Array.from({ length: 8 }, (_, index) => ({
    id: `PRJ-${String(index + 1).padStart(4, "0")}`,
    name: [
      "E-commerce Development",
      "AI Chatbot Integration",
      "UI/UX Design",
      "Cloud Migration",
      "CRM Development",
      "Mobile UI Design",
      "Marketing Dashboard",
      "Data Automation",
    ][index],
    total: 0,
    paid: 0,
    pending: 0,
    contracts: 1,
    status: index % 2 === 0 ? "Active" : "Completed",
  })),
];

const analyticsMonths = [
  { month: "Jan", completed: 900, pending: 350 },
  { month: "Feb", completed: 750, pending: 300 },
  { month: "Mar", completed: 1500, pending: 500 },
  { month: "Apr", completed: 1200, pending: 450 },
  { month: "May", completed: 1900, pending: 500 },
  { month: "Jun", completed: 1300, pending: 450 },
  { month: "Jul", completed: 1800, pending: 600 },
  { month: "Aug", completed: 2200, pending: 700 },
  { month: "Sep", completed: 2300, pending: 750 },
  { month: "Oct", completed: 3600, pending: 900 },
  { month: "Nov", completed: 2300, pending: 650 },
  { month: "Dec", completed: 4300, pending: 700 },
];

// ==========================================
// MAIN PAGE
// ==========================================

export default function Charges({ user, onNavigate, onLogout }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [dateRange, setDateRange] = useState("Last 12 Months");

  const tabs = [
    "Overview",
    "Analytics",
    "Projects",
    "Transactions",
    "Invoices & Receipts",
  ];

  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="financial-page">
        <div className="financial-heading">
          <div>
            <h1>Financials</h1>
            <p>
              Manage your spending, payments, projects and financial records.
            </p>
          </div>

          <select
            className="financial-date-select"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option>Last 30 Days</option>
            <option>Last 3 Months</option>
            <option>Last 6 Months</option>
            <option>Last 12 Months</option>
            <option>This Year</option>
            <option>All Time</option>
          </select>
        </div>

        <div className="financial-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Overview" && <OverviewView onNavigate={setActiveTab} />}
        {activeTab === "Analytics" && <AnalyticsView />}
        {activeTab === "Projects" && <ProjectsView />}
        {activeTab === "Transactions" && <TransactionsView />}
        {activeTab === "Invoices & Receipts" && <InvoicesView />}
      </main>

      <button className="help">?</button>
    </div>
  );
}

// ==========================================
// SHARED SUMMARY CARD
// ==========================================

function SummaryCard({ icon, label, amount, note, tone = "" }) {
  return (
    <article className={`financial-summary-card ${tone}`}>
      <div className="financial-summary-top">
        <span>{label}</span>
        <i>{icon}</i>
      </div>
      <strong>{amount}</strong>
      {note && <small>{note}</small>}
    </article>
  );
}

// ==========================================
// OVERVIEW
// ==========================================

function OverviewView({ onNavigate }) {
  return (
    <>
      <div className="financial-section-heading">
        <div>
          <h2>Financial Overview</h2>
          <p>Your financial summary and recent activity</p>
        </div>
      </div>

      <div className="financial-summary-grid">
        <SummaryCard icon="↗" label="Total Spent" amount={money(12450)} note="Across all projects" />
        <SummaryCard icon="✓" label="Completed Payments" amount={money(10200)} note="Successfully processed" />
        <SummaryCard icon="◷" label="Pending / Escrow" amount={money(2250)} note="Awaiting processing" />
        <SummaryCard icon="◈" label="Total Fees" amount={money(510)} note="Platform service fees" />
        <SummaryCard icon="↩" label="Total Refunds" amount={money(350)} note="Refunded transactions" />
      </div>

      <div className="financial-chart-grid">
        <section className="financial-panel spending-panel">
          <div className="financial-panel-heading">
            <div>
              <h3>Spending Trend</h3>
              <p>Monthly spending over time</p>
            </div>
            <span>USD ($)</span>
          </div>

          <div className="spending-chart">
            <div className="chart-y-labels">
              {[6000, 4500, 3000, 1500, 0].map((v) => (
                <span key={v}>${v.toLocaleString("en-US")}</span>
              ))}
            </div>

            <div className="chart-bars">
              {analyticsMonths.slice(6).map((item) => (
                <div className="chart-bar-column" key={item.month}>
                  <div className="chart-bar-track">
                    <div
                      className="chart-bar"
                      style={{
                        height: `${((item.completed + item.pending) / 6000) * 100}%`,
                      }}
                      title={`${item.month}: ${money(item.completed + item.pending)}`}
                    />
                  </div>
                  <span>{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="financial-panel breakdown-panel">
          <div className="financial-panel-heading">
            <div>
              <h3>Spending Breakdown</h3>
              <p>Distribution by category</p>
            </div>
          </div>

          <div className="breakdown-content">
            <div className="breakdown-donut">
              <div>
                <strong>{money(12450)}</strong>
                <span>Total Spent</span>
              </div>
            </div>

            <div className="breakdown-legend">
              <Legend color="dark" label="Completed Payments" value="81.9%" />
              <Legend color="muted" label="Pending / Escrow" value="18.1%" />
            </div>
          </div>
        </section>
      </div>

      <section className="financial-panel recent-transactions">
        <div className="financial-panel-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Your latest financial transactions</p>
          </div>
          <button className="financial-view-all" onClick={() => onNavigate("Transactions")}>
            View All →
          </button>
        </div>
        <TransactionTable data={transactions.slice(0, 5)} />
      </section>
    </>
  );
}

// ==========================================
// ANALYTICS
// ==========================================

function AnalyticsView() {
  const totalSpent = 12450;
  const maxSpending = 6000;

  return (
    <div className="analytics-content">
      <div className="analytics-summary-grid">
        <SummaryCard icon="↗" label="Total Spent" amount={money(12450)} note="↑ 24.6% vs previous 12 months" />
        <SummaryCard icon="✓" label="Completed Payments" amount={money(10200)} note="↑ 18.2% vs previous 12 months" />
        <SummaryCard icon="◷" label="Pending / Escrow" amount={money(2250)} note="↑ 42.1% vs previous 12 months" />
        <SummaryCard icon="◈" label="Total Fees" amount={money(510)} note="↑ 12.4% vs previous 12 months" />
        <SummaryCard icon="↩" label="Total Refunds" amount={money(350)} note="↑ 67.0% vs previous 12 months" />
      </div>

      <div className="analytics-main-grid">
        <section className="financial-panel analytics-monthly">
          <div className="financial-panel-heading">
            <div>
              <h3>Monthly Spending</h3>
              <p>Your total spending over time</p>
            </div>
            <span>USD ($)</span>
          </div>

          <div className="analytics-chart">
            <div className="analytics-y-axis">
              {[6000, 5000, 4000, 3000, 2000, 1000, 0].map((v) => (
                <span key={v}>${v.toLocaleString("en-US")}</span>
              ))}
            </div>

            <div className="analytics-bars-area">
              <div className="analytics-grid-lines">
                {[0, 1, 2, 3, 4, 5].map((v) => <span key={v} />)}
              </div>

              <div className="analytics-bars">
                {analyticsMonths.map((item) => (
                  <div className="analytics-bar-column" key={item.month}>
                    <div className="analytics-bar-stack">
                      <div
                        className="analytics-pending-bar"
                        style={{ height: `${(item.pending / maxSpending) * 100}%` }}
                        title={`Pending: ${money(item.pending)}`}
                      />
                      <div
                        className="analytics-completed-bar"
                        style={{ height: `${(item.completed / maxSpending) * 100}%` }}
                        title={`Completed: ${money(item.completed)}`}
                      />
                    </div>
                    <span>{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="analytics-chart-legend">
            <span><i className="analytics-legend-completed" />Completed Payments</span>
            <span><i className="analytics-legend-pending" />Pending / Escrow</span>
          </div>
        </section>

        <section className="financial-panel analytics-breakdown">
          <div className="financial-panel-heading">
            <div>
              <h3>Spending Breakdown</h3>
              <p>How your total spending is distributed</p>
            </div>
          </div>

          <div className="analytics-donut-layout">
            <div className="analytics-donut">
              <div className="analytics-donut-center">
                <strong>{money(totalSpent)}</strong>
                <span>Total Spent</span>
              </div>
            </div>

            <div className="analytics-breakdown-list">
              <BreakdownItem color="completed-dot" label="Completed Payments" amount="$10,200.00" percent="81.9%" />
              <BreakdownItem color="pending-dot" label="Pending / Escrow" amount="$2,250.00" percent="18.1%" />
              <BreakdownItem color="fee-dot" label="Platform Fees" amount="$510.00" percent="4.1%" />
              <BreakdownItem color="refund-dot" label="Refunds" amount="-$350.00" percent="-2.8%" />
            </div>
          </div>
        </section>
      </div>

      <section className="financial-panel analytics-projects">
        <div className="financial-panel-heading">
          <div>
            <h3>Spending by Project</h3>
            <p>Total spending across your projects</p>
          </div>
        </div>

        <div className="analytics-project-list">
          {financialProjects.slice(0, 4).map((project) => (
            <div className="analytics-project-row" key={project.id}>
              <span className="analytics-project-icon">▱</span>
              <strong className="analytics-project-name">{project.name}</strong>
              <div className="analytics-project-track">
                <div
                  className="analytics-project-fill"
                  style={{ width: `${(project.total / 5000) * 100}%` }}
                />
              </div>
              <strong className="analytics-project-amount">{money(project.total)}</strong>
              <span className="analytics-project-percent">
                {((project.total / totalSpent) * 100).toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Legend({ color, label, value }) {
  return (
    <div className="breakdown-legend-item">
      <span className={`legend-dot ${color}`} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function BreakdownItem({ color, label, amount, percent }) {
  return (
    <div className="analytics-breakdown-item">
      <i className={`analytics-dot ${color}`} />
      <span>{label}</span>
      <strong>{amount}</strong>
      <small>{percent}</small>
    </div>
  );
}

// ==========================================
// PROJECTS
// ==========================================

function ProjectsView() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Projects");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [sortOrder, setSortOrder] = useState("desc");

  const pageSize = 4;

  const totalAmount = financialProjects.reduce((sum, p) => sum + p.total, 0);
  const totalPaid = financialProjects.reduce((sum, p) => sum + p.paid, 0);
  const totalPending = financialProjects.reduce((sum, p) => sum + p.pending, 0);

  const filtered = financialProjects
    .filter((p) => {
      const matchesSearch = `${p.name} ${p.id}`.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "All Projects" || p.status === filter;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => sortOrder === "desc" ? b.total - a.total : a.total - b.total);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const start = filtered.length ? (currentPage - 1) * pageSize + 1 : 0;
  const end = Math.min(currentPage * pageSize, filtered.length);

  return (
    <div className="project-financial-content">
      <div className="project-financial-summary">
        <SummaryCard icon="▱" label="Total Projects" amount="12" />
        <SummaryCard icon="◈" label="Total Amount Spent" amount={money(totalAmount)} />
        <SummaryCard icon="✓" label="Payments Made" amount={money(totalPaid)} />
        <SummaryCard icon="◷" label="Pending / Escrow" amount={money(totalPending)} />
        <SummaryCard icon="▤" label="Total Fees" amount={money(510)} />
      </div>

      <section className="financial-panel project-breakdown-panel">
        <div className="project-breakdown-heading">
          <div>
            <h3>Project-wise Financial Breakdown</h3>
            <p>View financial summary for each project, including total spending, payments, pending amount, and associated contracts.</p>
          </div>

          <div className="project-table-controls">
            <div className="project-search-box">
              <span>⌕</span>
              <input
                placeholder="Search projects"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              />
            </div>

            <select
              className="project-filter-select"
              value={filter}
              onChange={(e) => { setFilter(e.target.value); setPage(1); }}
            >
              <option>All Projects</option>
              <option>Active</option>
              <option>Completed</option>
            </select>
          </div>
        </div>

        <div className="financial-table-wrapper">
          <table className="financial-table project-breakdown-table">
            <thead>
              <tr>
                <th>
                  <button className="project-sort-button" onClick={() => setSortOrder(sortOrder === "desc" ? "asc" : "desc")}>
                    Project Name ↕
                  </button>
                </th>
                <th>Total Amount Spent ⓘ</th>
                <th>Payments Made ⓘ</th>
                <th>Pending Amount ⓘ</th>
                <th>Associated Contracts</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="project-name-cell">
                      <span className="project-folder-icon">▱</span>
                      <div><strong>{p.name}</strong><small>{p.id}</small></div>
                    </div>
                  </td>
                  <td><strong>{money(p.total)}</strong></td>
                  <td><strong className="project-paid-amount">{money(p.paid)}</strong></td>
                  <td><strong className={p.pending ? "project-pending-amount" : ""}>{money(p.pending)}</strong></td>
                  <td><span className="project-contract-badge">{p.contracts} {p.contracts === 1 ? "Contract" : "Contracts"}</span></td>
                  <td><button className="project-view-details" onClick={() => setSelected(p)}>◉ View Details</button></td>
                </tr>
              ))}
              {!visible.length && <tr><td colSpan="6"><div className="project-empty-state">No projects found.</div></td></tr>}
            </tbody>
          </table>
        </div>

        <Pagination page={currentPage} totalPages={totalPages} start={start} end={end} total={filtered.length} onChange={setPage} label="projects" />
      </section>

      {selected && (
        <DetailModal title={selected.name} subtitle={selected.id} onClose={() => setSelected(null)}>
          <div className="project-detail-grid">
            <div><span>Total Amount Spent</span><strong>{money(selected.total)}</strong></div>
            <div><span>Payments Made</span><strong className="project-paid-amount">{money(selected.paid)}</strong></div>
            <div><span>Pending Amount</span><strong className="project-pending-amount">{money(selected.pending)}</strong></div>
            <div><span>Associated Contracts</span><strong>{selected.contracts}</strong></div>
            <div><span>Status</span><strong>{selected.status}</strong></div>
          </div>
        </DetailModal>
      )}
    </div>
  );
}

// ==========================================
// TRANSACTIONS
// ==========================================

function TransactionsView() {
  const [date, setDate] = useState("All Time");
  const [type, setType] = useState("All Types");
  const [status, setStatus] = useState("All Statuses");
  const [project, setProject] = useState("All Projects");
  const [contract, setContract] = useState("All Contracts");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const q = search.toLowerCase();
      return (
        (type === "All Types" || t.type === type) &&
        (status === "All Statuses" || t.status === status) &&
        (project === "All Projects" || t.project === project) &&
        (contract === "All Contracts" || t.contract === contract) &&
        (`${t.id} ${t.project} ${t.contract} ${t.description}`.toLowerCase().includes(q))
      );
    }).sort((a, b) => sort === "newest" ? b.id.localeCompare(a.id) : a.id.localeCompare(b.id));
  }, [type, status, project, contract, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / 6));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * 6, currentPage * 6);

  const exportCSV = () => {
    const headers = ["Transaction ID", "Date", "Type", "Project", "Contract", "Description", "Amount", "Fee", "Status"];
    const rows = filtered.map((t) => [t.id, t.date, t.type, t.project, t.contract, t.description, t.amount, t.fee, t.status]);
    downloadCSV("liceum-transactions.csv", [headers, ...rows]);
  };

  return (
    <div className="ledger-content">
      <div className="ledger-summary-grid">
        <SummaryCard icon="◈" label="Total Transactions" amount="156" />
        <SummaryCard icon="✓" label="Completed" amount="138" />
        <SummaryCard icon="◷" label="Pending / Escrow" amount="12" />
        <SummaryCard icon="×" label="Failed" amount="3" />
        <SummaryCard icon="↻" label="Refunded" amount="3" />
        <SummaryCard icon="▤" label="Total Fees" amount={money(510)} />
      </div>

      <section className="financial-panel ledger-panel">
        <div className="ledger-heading">
          <div>
            <h3>Transaction History</h3>
            <p>View all your payments, escrow, refunds and fees.</p>
          </div>
          <button className="financial-export" onClick={exportCSV}>↓ Export CSV</button>
        </div>

        <div className="ledger-filters">
          <FilterField label="Date range">
            <select value={date} onChange={(e) => { setDate(e.target.value); setPage(1); }}>
              <option>All Time</option><option>Last 30 Days</option><option>Last 3 Months</option><option>Last 12 Months</option>
            </select>
          </FilterField>

          <FilterField label="Transaction type">
            <select value={type} onChange={(e) => { setType(e.target.value); setPage(1); }}>
              <option>All Types</option>
              {[...new Set(transactions.map((t) => t.type))].map((v) => <option key={v}>{v}</option>)}
            </select>
          </FilterField>

          <FilterField label="Status">
            <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              <option>All Statuses</option><option>Completed</option><option>Pending</option><option>Refunded</option><option>Failed</option>
            </select>
          </FilterField>

          <FilterField label="Project">
            <select value={project} onChange={(e) => { setProject(e.target.value); setPage(1); }}>
              <option>All Projects</option>
              {[...new Set(transactions.map((t) => t.project))].map((v) => <option key={v}>{v}</option>)}
            </select>
          </FilterField>

          <FilterField label="Contract ID">
            <select value={contract} onChange={(e) => { setContract(e.target.value); setPage(1); }}>
              <option>All Contracts</option>
              {[...new Set(transactions.map((t) => t.contract))].map((v) => <option key={v}>{v}</option>)}
            </select>
          </FilterField>

          <FilterField label="Search">
            <input placeholder="Search transaction, project or worker" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </FilterField>
        </div>

        <div className="financial-table-wrapper">
          <table className="financial-table transaction-ledger-table">
            <thead>
              <tr>
                <th><button className="project-sort-button" onClick={() => setSort(sort === "newest" ? "oldest" : "newest")}>Date & Time ↕</button></th>
                <th>Transaction Type</th>
                <th>Project / Contract</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Fee</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((t) => (
                <tr key={t.id}>
                  <td>{t.date}, {t.time}</td>
                  <td><strong>{t.type}</strong></td>
                  <td><strong>{t.project}</strong><small>{t.contract}</small></td>
                  <td>{t.description}</td>
                  <td><strong className={t.amount > 0 ? "project-paid-amount" : ""}>{t.amount > 0 ? "+" : ""}{money(t.amount)}</strong></td>
                  <td>{t.fee ? money(t.fee) : "—"}</td>
                  <td><StatusBadge status={t.status} /></td>
                  <td>
                    <div className="ledger-actions">
                      <button title="View details" onClick={() => setSelected(t)}>◉</button>
                      <button title="Download CSV" onClick={() => downloadCSV(`${t.id}.csv`, [["Transaction ID", "Date", "Type", "Project", "Contract", "Description", "Amount", "Fee", "Status"], [t.id, t.date, t.type, t.project, t.contract, t.description, t.amount, t.fee, t.status]])}>↓</button>
                    </div>
                  </td>
                </tr>
              ))}
              {!visible.length && <tr><td colSpan="8"><div className="project-empty-state">No transactions found.</div></td></tr>}
            </tbody>
          </table>
        </div>

        <Pagination page={currentPage} totalPages={totalPages} start={filtered.length ? (currentPage - 1) * 6 + 1 : 0} end={Math.min(currentPage * 6, filtered.length)} total={filtered.length} onChange={setPage} label="transactions" />
      </section>

      {selected && (
        <DetailModal title={selected.type} subtitle={selected.id} onClose={() => setSelected(null)}>
          <div className="project-detail-grid">
            <div><span>Project</span><strong>{selected.project}</strong></div>
            <div><span>Contract ID</span><strong>{selected.contract}</strong></div>
            <div><span>Date & Time</span><strong>{selected.date}, {selected.time}</strong></div>
            <div><span>Amount</span><strong>{money(selected.amount)}</strong></div>
            <div><span>Fee</span><strong>{money(selected.fee)}</strong></div>
            <div><span>Status</span><strong>{selected.status}</strong></div>
          </div>
        </DetailModal>
      )}
    </div>
  );
}

// ==========================================
// INVOICES & RECEIPTS
// ==========================================

function InvoicesView() {
  const [date, setDate] = useState("All Time");
  const [project, setProject] = useState("All Projects");
  const [contract, setContract] = useState("All Contracts");
  const [type, setType] = useState("All Types");
  const [status, setStatus] = useState("All Statuses");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState("newest");

  const filtered = useMemo(() => {
    return invoices.filter((item) => {
      const q = search.toLowerCase();
      return (
        (project === "All Projects" || item.project === project) &&
        (contract === "All Contracts" || item.contract === contract) &&
        (type === "All Types" || item.type === type) &&
        (status === "All Statuses" || item.status === status) &&
        (`${item.number} ${item.contract} ${item.project}`.toLowerCase().includes(q))
      );
    }).sort((a, b) => sort === "newest" ? b.number.localeCompare(a.number) : a.number.localeCompare(b.number));
  }, [project, contract, type, status, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / 6));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * 6, currentPage * 6);

  const downloadInvoice = (item) => {
    const content = [
      "LICEUM - INVOICE / RECEIPT",
      "",
      `Document: ${item.number}`,
      `Type: ${item.type}`,
      `Project: ${item.project}`,
      `Contract: ${item.contract}`,
      `Date: ${item.date}`,
      `Amount: ${money(item.amount)}`,
      `Status: ${item.status}`,
      "",
      "Demo document generated by Liceum prototype.",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${item.number}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="ledger-content">
      <div className="invoice-summary-grid">
        <SummaryCard icon="▤" label="Total Invoices" amount="24" />
        <SummaryCard icon="✓" label="Paid Invoices" amount="20" />
        <SummaryCard icon="◷" label="Pending Invoices" amount="2" />
        <SummaryCard icon="×" label="Cancelled Invoices" amount="1" />
        <SummaryCard icon="◈" label="Total Invoice Amount" amount={money(12450)} />
      </div>

      <section className="financial-panel ledger-panel">
        <div className="ledger-heading">
          <div>
            <h3>Invoices & Receipts</h3>
            <p>Download invoices and payment receipts for your projects and contracts.</p>
          </div>
        </div>

        <div className="ledger-filters invoice-filters">
          <FilterField label="Date range">
            <select value={date} onChange={(e) => { setDate(e.target.value); setPage(1); }}>
              <option>All Time</option><option>Last 30 Days</option><option>Last 3 Months</option><option>Last 12 Months</option>
            </select>
          </FilterField>

          <FilterField label="Project">
            <select value={project} onChange={(e) => { setProject(e.target.value); setPage(1); }}>
              <option>All Projects</option>
              {[...new Set(invoices.map((v) => v.project))].map((v) => <option key={v}>{v}</option>)}
            </select>
          </FilterField>

          <FilterField label="Contract ID">
            <select value={contract} onChange={(e) => { setContract(e.target.value); setPage(1); }}>
              <option>All Contracts</option>
              {[...new Set(invoices.map((v) => v.contract))].map((v) => <option key={v}>{v}</option>)}
            </select>
          </FilterField>

          <FilterField label="Invoice type">
            <select value={type} onChange={(e) => { setType(e.target.value); setPage(1); }}>
              <option>All Types</option><option>Invoice</option><option>Receipt</option>
            </select>
          </FilterField>

          <FilterField label="Status">
            <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              <option>All Statuses</option><option>Paid</option><option>Pending</option><option>Cancelled</option>
            </select>
          </FilterField>

          <FilterField label="Search">
            <input placeholder="Search by invoice number or contract ID" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </FilterField>
        </div>

        <div className="financial-table-wrapper">
          <table className="financial-table invoice-ledger-table">
            <thead>
              <tr>
                <th><button className="project-sort-button" onClick={() => setSort(sort === "newest" ? "oldest" : "newest")}>Invoice # ↕</button></th>
                <th>Type</th>
                <th>Project / Contract</th>
                <th>Invoice Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr key={item.number}>
                  <td><strong className="invoice-number">{item.number}</strong></td>
                  <td><span className={`invoice-type ${item.type.toLowerCase()}`}>{item.type}</span></td>
                  <td><strong>{item.project}</strong><small>{item.contract}</small></td>
                  <td>{item.date}</td>
                  <td><strong>{money(item.amount)}</strong></td>
                  <td><StatusBadge status={item.status} /></td>
                  <td>
                    <div className="invoice-actions">
                      <button onClick={() => downloadInvoice(item)}>↓ Download</button>
                      <button onClick={() => setSelected(item)}>◉ View</button>
                    </div>
                  </td>
                </tr>
              ))}
              {!visible.length && <tr><td colSpan="7"><div className="project-empty-state">No invoices found.</div></td></tr>}
            </tbody>
          </table>
        </div>

        <Pagination page={currentPage} totalPages={totalPages} start={filtered.length ? (currentPage - 1) * 6 + 1 : 0} end={Math.min(currentPage * 6, filtered.length)} total={filtered.length} onChange={setPage} label="invoices" />
      </section>

      {selected && (
        <DetailModal title={selected.number} subtitle={selected.type} onClose={() => setSelected(null)}>
          <div className="project-detail-grid">
            <div><span>Project</span><strong>{selected.project}</strong></div>
            <div><span>Contract ID</span><strong>{selected.contract}</strong></div>
            <div><span>Invoice Date</span><strong>{selected.date}</strong></div>
            <div><span>Amount</span><strong>{money(selected.amount)}</strong></div>
            <div><span>Status</span><strong>{selected.status}</strong></div>
          </div>
          <button className="financial-export" onClick={() => downloadInvoice(selected)}>↓ Download document</button>
        </DetailModal>
      )}
    </div>
  );
}

// ==========================================
// SHARED TRANSACTION TABLE
// ==========================================

function TransactionTable({ data }) {
  return (
    <div className="financial-table-wrapper">
      <table className="financial-table">
        <thead>
          <tr>
            <th>Date &amp; Time</th>
            <th>Transaction Type</th>
            <th>Project / Contract</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((t) => (
            <tr key={t.id}>
              <td>{t.date}, {t.time}</td>
              <td><strong>{t.type}</strong></td>
              <td>
                <strong>{t.project}</strong>
                <small>{t.contract}</small>
              </td>
              <td>{t.description}</td>
              <td>
                <strong className={t.amount > 0 ? "project-paid-amount" : ""}>
                  {t.amount > 0 ? "+" : ""}{money(t.amount)}
                </strong>
              </td>
              <td><StatusBadge status={t.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ==========================================
// SHARED FILTER FIELD
// ==========================================

function FilterField({ label, children }) {
  return (
    <label className="ledger-filter-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

// ==========================================
// STATUS BADGE
// ==========================================

function StatusBadge({ status }) {
  return (
    <span className={`ledger-status ${status.toLowerCase()}`}>
      {status === "Completed" || status === "Paid" ? "✓" : status === "Pending" ? "◷" : "×"}
      &nbsp;{status}
    </span>
  );
}

// ==========================================
// PAGINATION
// ==========================================

function Pagination({ page, totalPages, start, end, total, onChange, label }) {
  return (
    <div className="project-pagination">
      <span>Showing {start}–{end} of {total} {label}</span>
      <div className="project-pagination-buttons">
        <button disabled={page <= 1} onClick={() => onChange(page - 1)}>‹</button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button key={n} className={page === n ? "selected" : ""} onClick={() => onChange(n)}>{n}</button>
        ))}
        <button disabled={page >= totalPages} onClick={() => onChange(page + 1)}>›</button>
      </div>
    </div>
  );
}

// ==========================================
// DETAIL MODAL
// ==========================================

function DetailModal({ title, subtitle, onClose, children }) {
  return (
    <div className="project-detail-overlay" onClick={onClose}>
      <section className="project-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="project-detail-header">
          <div>
            <h3>{title}</h3>
            <p>{subtitle}</p>
          </div>
          <button onClick={onClose}>✕</button>
        </div>
        <div className="project-detail-body">{children}</div>
        <div className="project-detail-footer">
          <button onClick={onClose}>Close</button>
        </div>
      </section>
    </div>
  );
}

// ==========================================
// CSV DOWNLOAD HELPER
// ==========================================

function downloadCSV(filename, rows) {
  const csv = rows
    .map((row) =>
      row
        .map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
