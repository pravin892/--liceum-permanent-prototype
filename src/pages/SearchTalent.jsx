
import { useMemo, useState } from "react";
import Header from "../components/Header.jsx";
import { freelancers } from "../data/freelancers.js";
import { projects } from "../data/projects.js";
import { getWorkerAvailability } from "../features/availability/storage.js";

export default function SearchTalent({ user, onNavigate, onLogout }) {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const [minRate, setMinRate] = useState("");
  const [maxRate, setMaxRate] = useState("");
  const [country, setCountry] = useState("");
  const [badge, setBadge] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const [selectedFreelancer, setSelectedFreelancer] = useState(null);
  const [selectedProject, setSelectedProject] = useState("");
  const [inviteMessage, setInviteMessage] = useState("");
  const [invitesLeft, setInvitesLeft] = useState(29);

  // Read worker availability using the worker's email.
  const getAvailability = (freelancer) => {
    return getWorkerAvailability(freelancer.email);
  };

  const countries = [
    ...new Set(
      freelancers.map((f) => f.location.split(",").pop().trim())
    ),
  ];

  const shownFreelancers = useMemo(() => {
    return freelancers.filter((f) => {
      const searchText =
        `${f.name} ${f.role} ${f.location} ${f.skills.join(" ")} ${f.description}`
          .toLowerCase();

      const matchesSearch = searchText.includes(query.toLowerCase());

      const matchesMin =
        minRate === "" || f.hourlyRate >= Number(minRate);

      const matchesMax =
        maxRate === "" || f.hourlyRate <= Number(maxRate);

      const matchesCountry =
        !country || f.location.endsWith(country);

      const matchesBadge =
        !badge ||
        (badge === "Top Rated" && f.jobSuccess >= 90) ||
        (badge === "Rising Talent" &&
          f.jobSuccess > 0 &&
          f.jobSuccess < 90);

      const isAvailable =
        getAvailability(f) === "available";

      const matchesAvailability =
        !availableOnly || isAvailable;

      return (
        matchesSearch &&
        matchesMin &&
        matchesMax &&
        matchesCountry &&
        matchesBadge &&
        matchesAvailability
      );
    });
  }, [
    query,
    minRate,
    maxRate,
    country,
    badge,
    availableOnly,
  ]);

  const defaultMessage = (name) =>
    `Hello ${name.split(" ")[0]},

I'd like to invite you to take a look at the job I've posted.

Please submit a proposal if you're available and interested.`;

  const openInvite = (freelancer) => {
    setSelectedFreelancer(freelancer);
    setSelectedProject("");
    setInviteMessage(defaultMessage(freelancer.name));
  };

  const closeInvite = () => {
    setSelectedFreelancer(null);
    setSelectedProject("");
    setInviteMessage("");
  };

  const sendInvitation = () => {
    if (!selectedProject) {
      alert("Please select a job or project.");
      return;
    }

    if (invitesLeft <= 0) {
      alert("You have no invites left.");
      return;
    }

    const project = projects.find(
      (p) => p.id === selectedProject
    );

    alert(
      `Invitation sent to ${selectedFreelancer.name} for ${
        project?.title || "the selected project"
      }!`
    );

    setInvitesLeft((count) => count - 1);
    closeInvite();
  };

  const clearFilters = () => {
    setMinRate("");
    setMaxRate("");
    setCountry("");
    setBadge("");
    setAvailableOnly(false);
  };

  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="talent-page">
        <h2>Search Talent</h2>

        <div className="talent-search-row">
          <div className="talent-search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search for talent by name, skills, or expertise"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <button
            className={`filter-toggle ${
              showFilters ? "filter-active" : ""
            }`}
            onClick={() => setShowFilters(!showFilters)}
          >
            ⚲ &nbsp; Filters
          </button>
        </div>

        {showFilters && (
          <section className="advanced-filters">
            <h3>⚲ &nbsp;Advanced Filters</h3>

            <div className="filter-grid">
              <div className="filter-field">
                <label>＄ &nbsp;Hourly Rate Range</label>
                <div className="rate-inputs">
                  <input
                    type="number"
                    min="0"
                    placeholder="Min"
                    value={minRate}
                    onChange={(e) => setMinRate(e.target.value)}
                  />

                  <input
                    type="number"
                    min="0"
                    placeholder="Max"
                    value={maxRate}
                    onChange={(e) => setMaxRate(e.target.value)}
                  />
                </div>
              </div>

              <div className="filter-field">
                <label>♙ &nbsp;Country</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                >
                  <option value="">Select country</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-field">
                <label>♙ &nbsp;Talent Badge</label>
                <select
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                >
                  <option value="">Select badge</option>
                  <option value="Top Rated">Top Rated</option>
                  <option value="Rising Talent">Rising Talent</option>
                </select>
              </div>
            </div>

            {/* AVAILABLE NOW FILTER */}
            <label className="availability-filter">
              <input
                type="checkbox"
                checked={availableOnly}
                onChange={(e) =>
                  setAvailableOnly(e.target.checked)
                }
              />
              <span>Available Now</span>
            </label>

            <button
              className="clear-filters"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </section>
        )}

        <h3 className="freelancer-count">
          {shownFreelancers.length} freelancers found
        </h3>

        <div className="freelancer-list">
          {shownFreelancers.length > 0 ? (
            shownFreelancers.map((f) => {
              const isAvailable =
                getAvailability(f) === "available";

              return (
                <article className="freelancer-card" key={f.id}>
                  <div className="freelancer-main">
                    <div className="freelancer-avatar">
                      {f.name.charAt(0)}
                    </div>

                    <div className="freelancer-info">
                      <div className="freelancer-name-row">
                        <h3>{f.name}</h3>

                        <span
                          className={`availability-badge ${
                            isAvailable
                              ? "available"
                              : "unavailable"
                          }`}
                        >
                          <span className="availability-dot" />
                          {isAvailable
                            ? "Available Now"
                            : "Not Available"}
                        </span>
                      </div>

                      <p className="freelancer-role">{f.role}</p>

                      <div className="freelancer-meta">
                        <span>📍 {f.location}</span>
                        <strong>◆ ${f.hourlyRate}/hr</strong>
                        <span className="job-success">
                          ▥ &nbsp;{f.jobSuccess}% Job Success
                        </span>
                      </div>

                      <div className="freelancer-skills">
                        {f.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>

                      <p className="freelancer-description">
                        {f.description}
                      </p>
                    </div>
                  </div>

                  <div className="freelancer-actions">
                    <button
                      className="message-btn"
                      onClick={() => onNavigate("inbox")}
                    >
                      ▢ &nbsp;Message
                    </button>

                    <button
                      className="invite-btn"
                      onClick={() => openInvite(f)}
                    >
                      ♙ &nbsp;Invite
                    </button>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="no-freelancers">
              No freelancers found. Try changing your search or filters.
            </div>
          )}
        </div>
      </main>

      {/* INVITE FREELANCER MODAL */}
      {selectedFreelancer && (
        <div
          className="invite-overlay"
          onClick={closeInvite}
        >
          <section
            className="invite-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="invite-modal-header">
              <h2>Invite Freelancer</h2>

              <button
                className="modal-close"
                onClick={closeInvite}
              >
                ×
              </button>
            </div>

            <div className="invite-freelancer-info">
              <div className="invite-avatar">
                {selectedFreelancer.name.charAt(0)}
              </div>

              <div>
                <h3>{selectedFreelancer.name}</h3>
                <p>{selectedFreelancer.role}</p>
                <div className="invite-meta">
                  <span>📍 {selectedFreelancer.location}</span>
                  <strong>
                    ◆ ${selectedFreelancer.hourlyRate}/hr
                  </strong>
                </div>
              </div>
            </div>

            <div className="invite-form-field">
              <label>
                Select Job / Project <span>*</span>
              </label>

              <select
                value={selectedProject}
                onChange={(e) =>
                  setSelectedProject(e.target.value)
                }
              >
                <option value="">
                  Select a job post or project
                </option>

                {projects
                  .filter((p) => p.status === "active")
                  .map((project) => (
                    <option
                      key={project.id}
                      value={project.id}
                    >
                      {project.title}
                    </option>
                  ))}
              </select>
            </div>

            <div className="invite-form-field">
              <label>Optional Message</label>

              <textarea
                maxLength={500}
                value={inviteMessage}
                onChange={(e) =>
                  setInviteMessage(e.target.value)
                }
              />

              <button
                className="default-message"
                onClick={() =>
                  setInviteMessage(
                    defaultMessage(selectedFreelancer.name)
                  )
                }
              >
                Revert to a default message
              </button>

              <span className="character-count">
                {inviteMessage.length} / 500
              </span>
            </div>

            <div className="invite-modal-footer">
              <p>
                You have <strong>{invitesLeft}</strong> invites left
              </p>

              <div>
                <button
                  className="cancel-btn"
                  onClick={closeInvite}
                >
                  Cancel
                </button>

                <button
                  className="send-invitation-btn"
                  disabled={!selectedProject || invitesLeft <= 0}
                  onClick={sendInvitation}
                >
                  Send Invitation
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      <style>{`
        .talent-page {
          max-width: 1280px;
          width: calc(100% - 48px);
          margin: 65px auto;
          padding-bottom: 50px;
        }

        .talent-page > h2 {
          font-size: 22px;
          margin-bottom: 16px;
          color: #252525;
        }

        .talent-search-row {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .talent-search-box {
          display: flex;
          align-items: center;
          gap: 12px;
          background: white;
          border: 1px solid #e1e3df;
          border-radius: 9px;
          padding: 0 15px;
          height: 45px;
          flex: 1;
        }

        .talent-search-box span {
          color: #8b9290;
          font-size: 22px;
        }

        .talent-search-box input {
          width: 100%;
          border: none;
          outline: none;
          font-size: 15px;
          background: transparent;
        }

        .filter-toggle {
          height: 43px;
          padding: 0 18px;
          border: 1px solid #d6d9d0;
          border-radius: 9px;
          background: #eeeee6;
          cursor: pointer;
          font-size: 14px;
          white-space: nowrap;
        }

        .filter-active {
          border: 2px solid #3784d6;
        }

        .advanced-filters {
          margin-top: 24px;
          background: white;
          border: 1px solid #e5e7e3;
          border-radius: 13px;
          padding: 22px 25px;
        }

        .advanced-filters h3 {
          font-size: 16px;
          margin: 0 0 25px;
        }

        .filter-grid {
          display: grid;
          grid-template-columns: 1fr 1.25fr 1.25fr;
          gap: 20px;
        }

        .filter-field label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .rate-inputs {
          display: flex;
          gap: 10px;
        }

        .filter-field input,
        .filter-field select {
          height: 42px;
          width: 100%;
          min-width: 0;
          border: 1px solid #dedede;
          border-radius: 7px;
          padding: 0 12px;
          background: white;
          font-size: 14px;
        }

        .availability-filter {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 22px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
        }

        .availability-filter input {
          width: 17px;
          height: 17px;
          accent-color: #08a34b;
          cursor: pointer;
        }

        .clear-filters {
          margin-top: 16px;
          background: transparent;
          border: none;
          color: #168b5b;
          cursor: pointer;
          font-weight: 600;
        }

        .freelancer-count {
          margin: 24px 0 20px;
          font-size: 20px;
        }

        .freelancer-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .freelancer-card {
          background: white;
          border: 1px solid #e5e7e3;
          border-radius: 13px;
          padding: 20px 22px;
          position: relative;
        }

        .freelancer-main {
          display: flex;
          gap: 16px;
        }

        .freelancer-avatar,
        .invite-avatar {
          width: 58px;
          height: 58px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f1f2f3;
          border-radius: 7px;
          font-size: 20px;
          color: #222;
        }

        .freelancer-info {
          flex: 1;
          min-width: 0;
        }

        .freelancer-name-row {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .freelancer-info h3 {
          font-size: 17px;
          margin: 0 0 6px;
        }

        .availability-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .availability-badge.available {
          color: #138653;
          background: #eaf8f0;
          border: 1px solid #c7ead7;
        }

        .availability-badge.unavailable {
          color: #777;
          background: #f2f2f2;
          border: 1px solid #dedede;
        }

        .availability-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: currentColor;
        }

        .freelancer-role {
          font-size: 14px;
          margin: 0 0 8px;
        }

        .freelancer-meta {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          font-size: 13px;
          color: #777;
        }

        .freelancer-meta strong,
        .invite-meta strong {
          color: #15965e;
        }

        .job-success {
          background: #eaf8f0;
          border: 1px solid #c7ead7;
          border-radius: 20px;
          padding: 4px 12px;
          color: #15965e;
        }

        .freelancer-skills {
          display: flex;
          gap: 7px;
          flex-wrap: wrap;
          margin-top: 14px;
        }

        .freelancer-skills span {
          background: #30302b;
          color: white;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 12px;
        }

        .freelancer-description {
          color: #777;
          font-size: 14px;
          line-height: 1.5;
          margin: 12px 0 5px;
        }

        .freelancer-actions {
          display: flex;
          justify-content: flex-end;
          gap: 9px;
          margin-top: 15px;
        }

        .message-btn,
        .invite-btn {
          padding: 9px 15px;
          border-radius: 7px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .message-btn {
          background: #eeeee8;
          border: 1px solid #d5d7ce;
          color: #292929;
        }

        .invite-btn {
          background: #f7fbf7;
          border: 1px solid #19a66c;
          color: #15965e;
        }

        .no-freelancers {
          text-align: center;
          padding: 55px 15px;
          color: #777;
          background: white;
          border-radius: 12px;
        }

        .invite-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.78);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .invite-modal {
          width: 100%;
          max-width: 525px;
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 10px;
          padding: 24px;
          box-shadow: 0 10px 40px rgba(0,0,0,.2);
        }

        .invite-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .invite-modal-header h2 {
          font-size: 20px;
          margin: 0;
        }

        .modal-close {
          border: none;
          background: transparent;
          font-size: 26px;
          cursor: pointer;
          color: #555;
        }

        .invite-freelancer-info {
          display: flex;
          align-items: center;
          gap: 14px;
          background: #f8f8ef;
          border: 1px solid #e8e8dc;
          border-radius: 10px;
          padding: 14px;
          margin-bottom: 20px;
        }

        .invite-avatar {
          background: #30302b;
          color: white;
        }

        .invite-freelancer-info h3 {
          font-size: 16px;
          margin: 0 0 5px;
        }

        .invite-freelancer-info p {
          font-size: 13px;
          margin: 0 0 5px;
        }

        .invite-meta {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          font-size: 12px;
          color: #777;
        }

        .invite-form-field {
          margin-bottom: 20px;
          position: relative;
        }

        .invite-form-field label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 9px;
        }

        .invite-form-field label span {
          color: #dc4545;
        }

        .invite-form-field select,
        .invite-form-field textarea {
          width: 100%;
          border: 1px solid #dedede;
          border-radius: 7px;
          padding: 12px;
          font-size: 13px;
          background: white;
          box-sizing: border-box;
        }

        .invite-form-field select {
          height: 45px;
        }

        .invite-form-field textarea {
          height: 112px;
          resize: vertical;
          line-height: 1.5;
        }

        .default-message {
          margin-top: 8px;
          border: none;
          padding: 0;
          background: transparent;
          color: #15965e;
          text-decoration: underline;
          font-size: 12px;
          cursor: pointer;
        }

        .character-count {
          position: absolute;
          right: 0;
          bottom: -20px;
          font-size: 11px;
          color: #888;
        }

        .invite-modal-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 28px;
          flex-wrap: wrap;
        }

        .invite-modal-footer p {
          font-size: 12px;
          color: #777;
          margin: 0;
        }

        .invite-modal-footer p strong {
          color: #15965e;
        }

        .invite-modal-footer > div {
          display: flex;
          gap: 9px;
        }

        .cancel-btn,
        .send-invitation-btn {
          padding: 10px 16px;
          border-radius: 7px;
          border: 1px solid #dedede;
          cursor: pointer;
          font-size: 12px;
        }

        .cancel-btn {
          background: #f4f4ef;
          color: #333;
        }

        .send-invitation-btn {
          background: #15965e;
          border-color: #15965e;
          color: white;
        }

        .send-invitation-btn:disabled {
          background: #e9e9e9;
          border-color: #e9e9e9;
          color: #aaa;
          cursor: not-allowed;
        }

        @media (max-width: 750px) {
          .talent-page {
            margin: 35px auto;
            width: calc(100% - 28px);
          }

          .filter-grid {
            grid-template-columns: 1fr;
          }

          .freelancer-card {
            padding: 16px;
          }

          .freelancer-main {
            gap: 10px;
          }

          .freelancer-actions {
            flex-wrap: wrap;
          }

          .invite-modal {
            padding: 18px;
          }
        }
      `}</style>
    </div>
  );
}
