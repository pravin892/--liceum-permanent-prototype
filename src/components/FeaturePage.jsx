
import { useMemo, useState } from "react";
import Header from "./Header.jsx";

export default function FeaturePage({
  user,
  onNavigate,
  onLogout,
  title,
  description,
  items = [],
  actionLabel,
  onAction,
  tabs = ["All"],
}) {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const searchable = [
        item.title,
        item.description,
        item.category,
        item.amount,
        item.subtitle,
        ...(item.tags || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchable.includes(
        search.toLowerCase()
      );

      const matchesTab =
        activeTab === "All" ||
        item.status?.toLowerCase() === activeTab.toLowerCase();

      return matchesSearch && matchesTab;
    });
  }, [items, search, activeTab]);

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
            <h1>{title}</h1>
            <p>{description}</p>
          </div>

          {actionLabel && (
            <button className="post" onClick={onAction}>
              + &nbsp;{actionLabel}
            </button>
          )}
        </div>

        <div className="search">
          <span>⌕</span>

          <input
            placeholder={`Search ${title.toLowerCase()}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={
                activeTab === tab ? "selected" : ""
              }
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="feature-list">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <article
                className="project"
                key={item.id}
              >
                <div className="feature-card-top">
                  <small>
                    {item.date || "Recently updated"}
                  </small>

                  {item.status && (
                    <span className="status">
                      {item.status}
                    </span>
                  )}
                </div>

                <h2>{item.title}</h2>

                {item.description && (
                  <p className="desc full">
                    {item.description}
                  </p>
                )}

                <div className="meta">
                  {item.subtitle && (
                    <span>{item.subtitle}</span>
                  )}

                  {item.amount && (
                    <strong>{item.amount}</strong>
                  )}

                  {item.category && (
                    <span>{item.category}</span>
                  )}
                </div>

                {item.tags?.length > 0 && (
                  <div className="tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}

                <button
                  className="feature-action"
                  onClick={() =>
                    alert(`Viewing ${item.title}`)
                  }
                >
                  View Details →
                </button>
              </article>
            ))
          ) : (
            <div className="empty">
              <h3>No results found</h3>
              <p>
                No records available for your search.
              </p>
            </div>
          )}
        </div>
      </main>

      <button className="help">?</button>
    </div>
  );
}
