
import { useMemo, useState } from "react";
import Header from "../components/Header.jsx";
import { navigationPages } from "../data/navigationPages.js";

export default function AdminProjects({
  user,
  onNavigate,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const projects = navigationPages.adminProjects || [];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesTab =
        activeTab === "All" ||
        project.status?.toLowerCase() === activeTab.toLowerCase();

      const searchable = [
        project.title,
        project.description,
        project.category,
        project.amount,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesTab && searchable.includes(search.toLowerCase());
    });
  }, [projects, activeTab, search]);

  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="projects feature-page">
        <div className="feature-heading">
          <div>
            <h1>Admin Projects</h1>
            <p>
              Projects where you have been invited as an Admin
              to manage timesheets and collaborate.
            </p>
          </div>
        </div>

        <div className="search">
          <span>⌕</span>
          <input
            placeholder="Search admin projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="tabs">
          {["All", "Active", "Completed"].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "selected" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <h3 className="admin-project-count">
          Admin Projects ({filteredProjects.length})
        </h3>

        <div className="feature-list">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <article className="project admin-project-card" key={project.id}>
                <div className="feature-card-top">
                  <small>Recently updated</small>
                  <span className="status">
                    {project.status}
                  </span>
                </div>

                <h2>{project.title}</h2>

                <p className="desc full">
                  {project.description}
                </p>

                <div className="meta">
                  <strong>Budget: {project.amount}</strong>
                  <span>{project.category}</span>
                </div>

                <button
                  className="feature-action"
                  onClick={() =>
                    alert(`Viewing ${project.title}`)
                  }
                >
                  View Details →
                </button>
              </article>
            ))
          ) : (
            <div className="empty">
              <h3>No Admin Projects</h3>
              <p>
                No projects available in this category.
              </p>
            </div>
          )}
        </div>
      </main>

      <button className="help">?</button>
    </div>
  );
}
