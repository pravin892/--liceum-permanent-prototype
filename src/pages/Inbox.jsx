
import { useMemo, useRef, useState } from "react";
import Header from "../components/Header.jsx";


const initialConversations = [
  {
    id: 1,
    name: "arun shinde",
    role: "AI Engineer",
    initials: "AS",
    country: "India",
    online: false,
    unread: 1,
    favourite: false,
    archived: false,
    lastMessage: "Time Tracked | Hours: 2.83...",
    time: "77d",
    messages: [
      {
        id: 1,
        type: "link",
        text: "View Contract",
        date: "Sep 28",
        incoming: true,
      },
      {
        id: 2,
        type: "normal",
        text: "ok",
        date: "Sep 28",
        incoming: false,
      },
      {
        id: 3,
        type: "tracked",
        hours: "0.5",
        trackedDate: "Sep 27, 2026",
        description: "model",
        date: "Sep 28",
        incoming: true,
      },
      {
        id: 4,
        type: "tracked",
        hours: "2.8333333333333335",
        trackedDate: "Sep 29, 2026",
        description: "model",
        date: "Sep 29",
        incoming: true,
      },
    ],
  },
  {
    id: 2,
    name: "rahul patil",
    role: "Frontend Developer",
    initials: "RP",
    country: "India",
    online: true,
    unread: 0,
    favourite: true,
    archived: false,
    lastMessage: "I have shared the latest update.",
    time: "2h",
    messages: [
      {
        id: 1,
        type: "normal",
        text: "Hello, I have shared the latest update.",
        date: "Today",
        incoming: true,
      },
      {
        id: 2,
        type: "normal",
        text: "Thanks! I will review it.",
        date: "Today",
        incoming: false,
      },
    ],
  },
  {
    id: 3,
    name: "sneha kulkarni",
    role: "UI/UX Designer",
    initials: "SK",
    country: "India",
    online: true,
    unread: 0,
    favourite: false,
    archived: false,
    lastMessage: "The design looks good.",
    time: "1d",
    messages: [
      {
        id: 1,
        type: "normal",
        text: "The design looks good.",
        date: "Yesterday",
        incoming: true,
      },
    ],
  },
];

export default function Inbox({ user, onNavigate, onLogout }) {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(1);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [showFilter, setShowFilter] = useState(false);
  const fileInputRef = useRef(null);

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedId
  );

  const filteredConversations = useMemo(() => {
    return conversations.filter((conversation) => {
      const matchesSearch = `${conversation.name} ${conversation.role}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All" ||
        (activeFilter === "Unread" && conversation.unread > 0) ||
        (activeFilter === "Favourites" && conversation.favourite) ||
        (activeFilter === "Archived" && conversation.archived);

      return matchesSearch && matchesFilter;
    });
  }, [conversations, search, activeFilter]);

  const updateConversation = (id, changes) => {
    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === id
          ? { ...conversation, ...changes }
          : conversation
      )
    );
  };

  const selectConversation = (conversation) => {
    setSelectedId(conversation.id);
    updateConversation(conversation.id, { unread: 0 });
  };

  const toggleFavourite = () => {
    updateConversation(selectedId, {
      favourite: !selectedConversation.favourite,
    });
  };

  const toggleArchive = () => {
    updateConversation(selectedId, {
      archived: !selectedConversation.archived,
    });
  };

  const sendMessage = (event) => {
    event.preventDefault();

    if (!message.trim() && !attachment) return;

    const newMessage = {
      id: Date.now(),
      type: "normal",
      text: message.trim() || `Attachment: ${attachment.name}`,
      date: "Today",
      incoming: false,
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === selectedId
          ? {
              ...conversation,
              messages: [...conversation.messages, newMessage],
              lastMessage: newMessage.text,
              time: "Now",
            }
          : conversation
      )
    );

    setMessage("");
    setAttachment(null);
  };

  const handleAttachment = (event) => {
    const file = event.target.files?.[0];
    if (file) setAttachment(file);
    event.target.value = "";
  };

  const filters = ["All", "Unread", "Favourites", "Archived"];

  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <main className="inbox-page">
        {/* LEFT: CONVERSATIONS */}
        <aside className="inbox-sidebar">
          <div className="inbox-panel-heading">
            <h2>Inbox</h2>
            <button
              className="inbox-icon-button"
              title="New conversation"
              onClick={() => alert("New conversation demo")}
            >
              +
            </button>
          </div>

          <div className="inbox-sidebar-controls">
            <div className="inbox-search">
              <span>⌕</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, project..."
              />
            </div>

            <div className="inbox-filter-row">
              <select
                value={activeFilter}
                onChange={(event) => setActiveFilter(event.target.value)}
                aria-label="Filter conversations"
              >
                {filters.map((filter) => (
                  <option key={filter}>{filter}</option>
                ))}
              </select>

              <button
                className="inbox-filter-button"
                onClick={() => setShowFilter(!showFilter)}
                title="Filter options"
              >
                ⚲
              </button>
            </div>

            {showFilter && (
              <div className="inbox-filter-options">
                <strong>Conversation filters</strong>
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => {
                      setActiveFilter(filter);
                      setShowFilter(false);
                    }}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="inbox-filter-list">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                <span className="inbox-filter-symbol">
                  {filter === "All" && "▢"}
                  {filter === "Unread" && "✉"}
                  {filter === "Favourites" && "★"}
                  {filter === "Archived" && "▤"}
                </span>
                <span>{filter}</span>
                {filter === "All" && (
                  <small>{conversations.filter((c) => !c.archived).length}</small>
                )}
              </button>
            ))}
          </div>

          <div className="inbox-conversation-list">
            {filteredConversations.length ? (
              filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  className={`inbox-conversation ${
                    selectedId === conversation.id ? "selected" : ""
                  }`}
                  onClick={() => selectConversation(conversation)}
                >
                  <span className="inbox-avatar">
                    {conversation.initials}
                    <i className={conversation.online ? "online" : ""} />
                  </span>

                  <span className="inbox-conversation-info">
                    <span className="inbox-conversation-top">
                      <strong>{conversation.name}</strong>
                      <small>{conversation.time}</small>
                    </span>
                    <span className="inbox-role">{conversation.role}</span>
                    <span className="inbox-last-message">
                      {conversation.favourite ? "★ " : ""}
                      {conversation.lastMessage}
                    </span>
                  </span>
                  {conversation.unread > 0 && (
                    <span className="inbox-unread-count">
                      {conversation.unread}
                    </span>
                  )}
                </button>
              ))
            ) : (
              <div className="inbox-empty-list">
                No conversations found.
              </div>
            )}
          </div>

          <div className="inbox-sidebar-footer">
            {filteredConversations.length} conversations
          </div>
        </aside>

        {/* CENTER: CHAT */}
        <section className="inbox-chat">
          {selectedConversation ? (
            <>
              <div className="inbox-chat-header">
                <h2>
                  {selectedConversation.name} - {selectedConversation.role}
                </h2>
                <div className="inbox-chat-actions">
                  <button
                    onClick={toggleFavourite}
                    title="Favourite"
                    className={selectedConversation.favourite ? "active" : ""}
                  >
                    {selectedConversation.favourite ? "★" : "☆"}
                  </button>
                  <button onClick={toggleArchive} title="Archive conversation">
                    ▤
                  </button>
                </div>
              </div>

              <div className="inbox-messages">
                {selectedConversation.messages.map((item) => (
                  <div
                    key={item.id}
                    className={`inbox-message-row ${
                      item.incoming ? "incoming" : "outgoing"
                    }`}
                  >
                    {item.incoming && (
                      <span className="inbox-message-avatar">
                        {selectedConversation.initials}
                      </span>
                    )}

                    <div className="inbox-message-content">
                      {item.type === "tracked" ? (
                        <div className="inbox-message-bubble tracked">
                          <strong>⏱ **Time Tracked**</strong>
                          <p>Hours: {item.hours}</p>
                          <p>Date: {item.trackedDate}</p>
                          <p>Description: {item.description}</p>
                          <a
                            href="#contract"
                            onClick={(event) => {
                              event.preventDefault();
                              alert("View Contract demo");
                            }}
                          >
                            View Contract
                          </a>
                        </div>
                      ) : item.type === "link" ? (
                        <div className="inbox-message-bubble link-bubble">
                          <a
                            href="#contract"
                            onClick={(event) => {
                              event.preventDefault();
                              alert("View Contract demo");
                            }}
                          >
                            View Contract
                          </a>
                        </div>
                      ) : (
                        <div className="inbox-message-bubble">
                          {item.text}
                        </div>
                      )}

                      <div className="inbox-message-meta">
                        {item.date}
                        {!item.incoming && <span> ✓✓</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form className="inbox-composer" onSubmit={sendMessage}>
                <div className="inbox-composer-input">
                  {attachment && (
                    <div className="inbox-attachment-chip">
                      {attachment.name}
                      <button
                        type="button"
                        onClick={() => setAttachment(null)}
                      >
                        ×
                      </button>
                    </div>
                  )}
                  <input
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Type message here"
                  />
                  <button
                    type="button"
                    className="inbox-emoji-button"
                    onClick={() => setMessage((value) => value + " 😊")}
                    title="Add emoji"
                  >
                    ☺
                  </button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  hidden
                  onChange={handleAttachment}
                />

                <button
                  type="button"
                  className="inbox-attach-button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Attach file"
                >
                  ♧
                </button>

                <button
                  type="submit"
                  className="inbox-send-button"
                  title="Send message"
                  disabled={!message.trim() && !attachment}
                >
                  ➤
                </button>
              </form>
            </>
          ) : (
            <div className="inbox-no-chat">
              <h2>Select a conversation</h2>
              <p>Choose a conversation to start messaging.</p>
            </div>
          )}
        </section>

        {/* RIGHT: USER INFORMATION */}
        <aside className="inbox-user-panel">
          <div className="inbox-panel-heading">
            <h2>User Information</h2>
          </div>

          {selectedConversation && (
            <div className="inbox-user-details">
              <div className="inbox-profile-avatar">
                {selectedConversation.initials}
              </div>

              <div className="inbox-profile-name">
                <strong>{selectedConversation.name}</strong>
                <span
                  className={`inbox-online-status ${
                    selectedConversation.online ? "is-online" : ""
                  }`}
                >
                  <i />
                  {selectedConversation.online ? "Online" : "Offline"}
                </span>
              </div>

              <div className="inbox-user-meta">
                <p><span>♟</span> Worker</p>
                <p><span>●</span> {selectedConversation.country}</p>
              </div>

              <div className="inbox-user-actions">
                <button
                  className="inbox-hire-button"
                  onClick={() => alert(`Hire ${selectedConversation.name} demo`)}
                >
                  Hire
                </button>
                <button
                  className="inbox-profile-button"
                  onClick={() => alert(`View ${selectedConversation.name}'s profile demo`)}
                >
                  ↗ &nbsp; View Profile
                </button>
              </div>
            </div>
          )}
        </aside>
      </main>
    </div>
  );
}
