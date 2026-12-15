
import { useMemo, useState } from "react";
import Header from "../components/Header.jsx";

const pastHiresData = [
  {
    id: "PH-001",
    title: "AI Engineer",
    startDate: "September 22, 2026",
    status: "Active",
    worker: "arun shinde",
    role: "AI Engineer",
    location: "India",
    jobSuccess: 0,
    totalBudget: "$0",
    totalPaid: "$5/hour",
    progress: 0,
    project: "AI Engineer",
    skills: ["Artificial Intelligence", "Product Development"],
  },
];

export default function PastHires({ user, onNavigate, onLogout }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Statuses");
  const [perPage, setPerPage] = useState("10");

  const filteredHires = useMemo(() => {
    return pastHiresData
      .filter((item) => {
        const matchesSearch =
          `${item.worker} ${item.title} ${item.project}`
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
          status === "All Statuses" || item.status === status;

        return matchesSearch && matchesStatus;
      })
      .slice(0, Number(perPage));
  }, [search, status, perPage]);

  const clearFilters = () => {
    setSearch("");
    setStatus("All Statuses");
    setPerPage("10");
  };

  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="past-hires-page">
        <div className="past-hires-heading">
          <h2>Past Hires</h2>
          <p>Track your hiring history and manage ongoing contracts</p>
        </div>

        <section className="past-hires-filters">
          <h3>Filters</h3>
          <p>
            Filter your transactions by date range, status, and payment method
          </p>

          <div className="past-hires-filter-row">
            <input
              type="text"
              placeholder="⌕  Search by worker name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>All Statuses</option>
              <option>Active</option>
              <option>Completed</option>
              <option>Terminated</option>
            </select>

            <select
              value={perPage}
              onChange={(e) => setPerPage(e.target.value)}
            >
              <option value="10">10 per page</option>
              <option value="25">25 per page</option>
              <option value="50">50 per page</option>
            </select>

            <button onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        </section>

        <h3 className="past-hires-count">
          Transactions ({filteredHires.length})
        </h3>

        {filteredHires.length > 0 ? (
          filteredHires.map((item) => (
            <article className="past-hire-card" key={item.id}>
              <div className="past-hire-top">
                <div>
                  <h3>{item.title}</h3>
                  <span>
                    Started on {item.startDate}
                  </span>
                  <span className="past-hire-status">
                    {item.status}
                  </span>
                </div>

                <div className="past-hire-actions">
                  <button
                    onClick={() =>
                      alert(`Details for ${item.title}`)
                    }
                  >
                    ◉ &nbsp;View Details
                  </button>

                  <button
                    onClick={() => onNavigate("inbox")}
                  >
                    ▢ &nbsp;Message
                  </button>
                </div>
              </div>

              <div className="past-hire-columns">
                <div>
                  <h4>Worker</h4>
                  <strong>{item.worker}</strong>
                  <p>{item.role}</p>
                  <p>{item.location}</p>
                  <span className="job-success">
                    ▥ &nbsp;{item.jobSuccess}% Job Success
                  </span>
                </div>

                <div>
                  <h4>Financial</h4>
                  <p>
                    Total Budget:
                    <span>{item.totalBudget}</span>
                  </p>
                  <p>
                    Total Paid:
                    <span>{item.totalPaid}</span>
                  </p>

                  <div className="progress-label">
                    <strong>Progress</strong>
                    <strong>{item.progress}%</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>

                <div>
                  <h4>Project</h4>
                  <strong>{item.project}</strong>
                  <p>{item.title}</p>

                  <div className="past-hire-skills">
                    {item.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="past-hires-empty">
            No transactions found.
          </div>
        )}
      </main>

      <button className="help">?</button>
    </div>
  );
}
