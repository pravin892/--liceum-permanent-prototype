
import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header.jsx";

const STORAGE_KEY = "liceum_saved_freelancers";

export default function SavedFreelancers({
  user,
  onNavigate,
  onLogout,
}) {
  const [savedFreelancers, setSavedFreelancers] = useState([]);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );
    setSavedFreelancers(saved);
  }, []);

  const filteredFreelancers = useMemo(() => {
    return savedFreelancers.filter((freelancer) =>
      `${freelancer.name} ${freelancer.role} ${freelancer.skills?.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [savedFreelancers, search]);

  const removeSaved = (id) => {
    const updated = savedFreelancers.filter(
      (freelancer) => freelancer.id !== id
    );

    setSavedFreelancers(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="saved-freelancers-page">
        <div className="saved-heading">
          <h2>Saved Freelancers</h2>
          <p>Your saved freelancers and favorite talent</p>
        </div>

        <div className="saved-search-row">
          <div className="saved-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search for talent by name, skills, or expertise"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            className="saved-filter-button"
            onClick={() => setShowFilters(!showFilters)}
          >
            ☰ &nbsp; Filters
          </button>
        </div>

        {showFilters && (
          <div className="saved-filter-panel">
            <strong>Filters</strong>
            <p>Search saved freelancers by name, role, or skills.</p>
            <button onClick={() => setSearch("")}>
              Clear filters
            </button>
          </div>
        )}

        <h3 className="saved-count">
          Saved Freelancers ({filteredFreelancers.length})
        </h3>

        {filteredFreelancers.length === 0 ? (
          <section className="saved-empty">
            <div className="saved-empty-heart">♡</div>

            <h3>
              {savedFreelancers.length === 0
                ? "No Saved Freelancers Yet"
                : "No matching freelancers found"}
            </h3>

            <p>
              {savedFreelancers.length === 0
                ? "Start saving your favorite freelancers by clicking the heart icon on their profiles."
                : "Try searching with a different name or skill."}
            </p>

            <button onClick={() => onNavigate("search-talent")}>
              Search Talent
            </button>
          </section>
        ) : (
          <div className="saved-freelancer-list">
            {filteredFreelancers.map((freelancer) => (
              <article
                className="saved-freelancer-card"
                key={freelancer.id}
              >
                <button
                  className="saved-remove"
                  title="Remove from saved"
                  onClick={() => removeSaved(freelancer.id)}
                >
                  ♥
                </button>

                <div className="saved-freelancer-info">
                  <div className="saved-avatar">
                    {freelancer.name?.charAt(0)}
                  </div>

                  <div>
                    <h3>{freelancer.name}</h3>
                    <p>{freelancer.role}</p>
                    <span>
                      📍 {freelancer.location}
                    </span>
                    <strong>
                      ${freelancer.hourlyRate}/hr
                    </strong>
                  </div>
                </div>

                <p className="saved-description">
                  {freelancer.description}
                </p>

                <div className="saved-skills">
                  {freelancer.skills?.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="saved-card-actions">
                  <button onClick={() => onNavigate("inbox")}>
                    Message
                  </button>
                  <button
                    onClick={() =>
                      alert(`Invite ${freelancer.name} to a project`)
                    }
                  >
                    Invite
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <button className="help">?</button>
    </div>
  );
}
