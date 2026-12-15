
import { useMemo, useState } from "react";
import { projects } from "../data/projects.js";
import Header from "../components/Header.jsx";

export default function Projects({ user, onNavigate, onLogout }) {
  const [tab, setTab] = useState("active");
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState("");

  // Load newly published jobs from localStorage
  const [allProjects] = useState(() => {
    const saved = JSON.parse(
      localStorage.getItem("liceumProjects") || "[]"
    );

    return [...saved, ...projects];
  });

  const shown = useMemo(
    () =>
      allProjects.filter(
        (p) =>
          p.status === tab &&
          `${p.title} ${p.description} ${p.skills.join(" ")}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [tab, query, allProjects]
  );

  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="projects">
        <div className="actions">
          <button
            className="post"
            onClick={() => onNavigate("post-job")}
          >
            ＋ &nbsp;Post a job
          </button>
        </div>

        <div className="search">
          ⌕
          <input
            placeholder="Search for a project"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="tabs">
          <button
            className={tab === "active" ? "selected" : ""}
            onClick={() => setTab("active")}
          >
            Active
          </button>

          <button
            className={tab === "archived" ? "selected" : ""}
            onClick={() => setTab("archived")}
          >
            Archived
          </button>
        </div>

        {shown.length ? (
          shown.map((p) => (
            <article className="project" key={p.id}>
              <button
                className="dots"
                onClick={() =>
                  setMenu(menu === p.id ? "" : p.id)
                }
              >
                ⋮
              </button>

              {menu === p.id && (
                <div className="menu">
                  View project<br />
                  Edit project<br />
                  Archive
                </div>
              )}

              <small>{p.posted}</small>

              <h2>{p.title}</h2>

              <label className="status">
                {p.status === "active" ? "OPEN" : "ARCHIVED"}
              </label>

              <div className="meta">
                <span>{p.type}</span>
                <span>◢ &nbsp;{p.level}</span>
                <strong>
                  ◆ &nbsp;Est. Budget: {p.budget}
                </strong>
              </div>

              <p className="desc">
                • &nbsp;{p.description}
              </p>

              <a
                className="more"
                onClick={(e) =>
                  e.currentTarget.previousSibling.classList.toggle("full")
                }
              >
                more
              </a>

              <div className="tags">
                {p.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))
        ) : (
          <p className="empty">No projects found.</p>
        )}
      </main>

      <button className="help">?</button>
    </div>
  );
}
