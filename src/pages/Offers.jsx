
import { useState } from "react";
import Header from "../components/Header.jsx";

const demoOffers = [
  {
    id: "OFFER-001",
    status: "Accepted",
    project: "AI Engineer",
    freelancer: "arun shinde",
    initials: "AS",
    role: "AI Engineer",
    country: "India",
    sentDate: "Sep 22, 2026",
    paymentType: "Hourly",
    rate: "$5.00/hr",
    hours: "40hrs/week",
    email: "arun.shinde@example.com",
    description: "Offer accepted for the AI Engineer project."
  }
];

const tabs = [
  { key: "Awaiting", label: "Awaiting" },
  { key: "Accepted", label: "Accepted" },
  { key: "Rejected", label: "Rejected" },
  { key: "Expired", label: "Expired" }
];

const emptyMessages = {
  Awaiting: {
    icon: "▤",
    message: "No offers awaiting acceptance"
  },
  Rejected: {
    icon: "ⓧ",
    message: "No rejected offers"
  },
  Expired: {
    icon: "ⓘ",
    message: "No expired offers"
  }
};

export default function Offers({ user, onNavigate, onLogout }) {
  const [activeTab, setActiveTab] = useState("Awaiting");
  const [selectedOffer, setSelectedOffer] = useState(null);

  const filteredOffers = demoOffers.filter(
    (offer) => offer.status === activeTab
  );

  const countFor = (status) =>
    demoOffers.filter((offer) => offer.status === status).length;

  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="offers-page">
        <h1>Offers</h1>

        <div className="offers-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={activeTab === tab.key ? "active" : ""}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
              <span className="offers-count">
                {countFor(tab.key)}
              </span>
            </button>
          ))}
        </div>

        <h2 className="offers-section-title">
          {activeTab} Offers ({filteredOffers.length})
        </h2>

        {filteredOffers.length === 0 ? (
          <div className="offers-empty">
            <div className="offers-empty-icon">
              {emptyMessages[activeTab].icon}
            </div>
            <p>{emptyMessages[activeTab].message}</p>
          </div>
        ) : (
          <div className="offers-list">
            {filteredOffers.map((offer) => (
              <article className="offer-card" key={offer.id}>
                <div className="offer-card-title">
                  <span className="offer-document-icon">▤</span>
                  <h3>{offer.project}</h3>
                </div>

                <div className="offer-card-content">
                  <div className="offer-freelancer">
                    <div className="offer-avatar">
                      {offer.initials}
                    </div>

                    <div>
                      <strong>{offer.freelancer}</strong>
                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                      >
                        {offer.role}
                      </a>
                      <small>⌖ {offer.country}</small>
                    </div>
                  </div>

                  <div className="offer-payment">
                    <p>Sent on {offer.sentDate}</p>

                    <div className="offer-payment-boxes">
                      <div className="offer-payment-box">
                        <small>◆ HOURLY RATE</small>
                        <strong>{offer.rate}</strong>
                      </div>

                      <div className="offer-payment-box">
                        <small>◷ HOURS</small>
                        <strong>{offer.hours}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="offer-status-area">
                    <div className="offer-status-top">
                      <span className="offer-type">
                        {offer.paymentType}
                      </span>
                      <span className="offer-accepted">
                        Accepted
                      </span>
                    </div>

                    <button
                      className="offer-view-button"
                      onClick={() => setSelectedOffer(offer)}
                    >
                      ◉ &nbsp;View Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {selectedOffer && (
        <div
          className="offer-modal-overlay"
          onClick={() => setSelectedOffer(null)}
        >
          <div
            className="offer-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="offer-modal-close"
              onClick={() => setSelectedOffer(null)}
            >
              ×
            </button>

            <h2>Offer Details</h2>
            <p className="offer-modal-project">
              {selectedOffer.project}
            </p>

            <div className="offer-modal-profile">
              <div className="offer-avatar">
                {selectedOffer.initials}
              </div>
              <div>
                <strong>{selectedOffer.freelancer}</strong>
                <p>{selectedOffer.role}</p>
                <small>{selectedOffer.country}</small>
              </div>
            </div>

            <div className="offer-modal-row">
              <span>Status</span>
              <strong className="offer-accepted">Accepted</strong>
            </div>
            <div className="offer-modal-row">
              <span>Sent date</span>
              <strong>{selectedOffer.sentDate}</strong>
            </div>
            <div className="offer-modal-row">
              <span>Payment type</span>
              <strong>{selectedOffer.paymentType}</strong>
            </div>
            <div className="offer-modal-row">
              <span>Hourly rate</span>
              <strong>{selectedOffer.rate}</strong>
            </div>
            <div className="offer-modal-row">
              <span>Working hours</span>
              <strong>{selectedOffer.hours}</strong>
            </div>

            <p className="offer-modal-description">
              {selectedOffer.description}
            </p>

            <button
              className="offer-modal-done"
              onClick={() => setSelectedOffer(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <button className="help">?</button>
    </div>
  );
}
