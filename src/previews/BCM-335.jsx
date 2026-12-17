
import { useMemo, useRef, useState } from "react";
import Header from "../components/Header.jsx";
import "./BCM-335.css";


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
  const [attachments, setAttachments] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [attachmentError, setAttachmentError] = useState("");
  const [uploadFailed, setUploadFailed] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const failedOnceRef = useRef(new Set());
  const [showFilter, setShowFilter] = useState(false);
  const fileInputRef = useRef(null);
  const dragCounterRef = useRef(0);

  const MAX_FILE_SIZE = 25 * 1024 * 1024;
  const ALLOWED_EXTENSIONS = new Set([
    "jpg", "jpeg", "png", "gif", "webp", "svg",
    "mp4", "mov", "avi", "mkv", "webm",
    "pdf", "doc", "docx", "txt", "rtf",
    "xls", "xlsx", "csv", "ppt", "pptx"
  ]);

  const getFileType = (file) => {
    const extension = file.name.split(".").pop()?.toLowerCase();
    if (file.type.startsWith("image/") || ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(extension)) return "image";
    if (file.type.startsWith("video/") || ["mp4", "mov", "avi", "mkv", "webm"].includes(extension)) return "video";
    return "document";
  };

  const addFiles = (fileList) => {
    const incomingFiles = Array.from(fileList || []);
    if (!incomingFiles.length) return;

    const accepted = [];
    const errors = [];

    incomingFiles.forEach((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();
      if (!extension || !ALLOWED_EXTENSIONS.has(extension)) {
        errors.push(`${file.name}: unsupported file format`);
      } else if (file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name}: file exceeds 25 MB`);
      } else {
        accepted.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          name: file.name,
          size: file.size,
          type: getFileType(file),
          previewUrl: file.type.startsWith("image/") || file.type.startsWith("video/")
            ? URL.createObjectURL(file)
            : null
        });
      }
    });

    if (accepted.length) {
      setAttachments((previous) => [...previous, ...accepted]);
    }
    setAttachmentError(errors.join(" • "));
  };

  const removeAttachment = (id) => {
    setAttachments((previous) => {
      const item = previous.find((attachmentItem) => attachmentItem.id === id);
      if (item?.previewUrl) URL.revokeObjectURL(item.previewUrl);
      return previous.filter((attachmentItem) => attachmentItem.id !== id);
    });
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleDragEnter = (event) => {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current += 1;
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current -= 1;
    if (dragCounterRef.current <= 0) {
      dragCounterRef.current = 0;
      setIsDragging(false);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current = 0;
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  };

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

  const uploadSelectedAttachments = async () => {
    if (!attachments.length) return [];

    setUploading(true);
    setUploadFailed(false);
    setUploadError("");
    setAttachmentError("");
    setUploadProgress(0);

    try {
      // Prototype upload simulation. Replace this block with the Liceum/S3 upload API.
      for (let progress = 10; progress <= 100; progress += 10) {
        await new Promise((resolve) => setTimeout(resolve, 120));
        setUploadProgress(progress);
      }

      // Demo-only failure path: a file named "upload-fail" fails once, so Retry can be tested.
      const demoFailure = attachments.find((item) =>
        item.name.toLowerCase().includes("upload-fail") && !failedOnceRef.current.has(item.id)
      );
      if (demoFailure) {
        failedOnceRef.current.add(demoFailure.id);
        throw new Error(`Could not upload ${demoFailure.name}. Please retry.`);
      }

      return attachments.map((item) => ({
        id: item.id,
        name: item.name,
        size: item.size,
        type: item.type,
        previewUrl: item.previewUrl,
      }));
    } catch (error) {
      setUploadFailed(true);
      setUploadError(error.message || "Attachment upload failed. Please try again.");
      return null;
    } finally {
      setUploading(false);
    }
  };

  const sendMessage = async (event) => {
    event.preventDefault();
    if ((!message.trim() && !attachments.length) || uploading) return;

    let uploadedAttachments = [];
    if (attachments.length) {
      const result = await uploadSelectedAttachments();
      if (result === null) return;
      uploadedAttachments = result;
    }

    const newMessage = {
      id: Date.now(),
      type: "normal",
      text: message.trim(),
      attachments: uploadedAttachments,
      date: "Today",
      incoming: false,
    };
    const summary = message.trim() || uploadedAttachments.map((item) => item.name).join(", ");

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === selectedId
          ? { ...conversation, messages: [...conversation.messages, newMessage], lastMessage: summary, time: "Now" }
          : conversation
      )
    );
    setMessage("");
    setAttachments([]);
    setUploadProgress(0);
    setUploadFailed(false);
    setUploadError("");
  };

  const retryUpload = async () => {
    const result = await uploadSelectedAttachments();
    if (result === null) return;

    const newMessage = {
      id: Date.now(),
      type: "normal",
      text: message.trim(),
      attachments: result,
      date: "Today",
      incoming: false,
    };
    const summary = message.trim() || result.map((item) => item.name).join(", ");
    setConversations((previous) => previous.map((conversation) =>
      conversation.id === selectedId
        ? { ...conversation, messages: [...conversation.messages, newMessage], lastMessage: summary, time: "Now" }
        : conversation
    ));
    setMessage("");
    setAttachments([]);
    setUploadProgress(0);
    setUploadFailed(false);
    setUploadError("");
  };

  const handleAttachment = (event) => {
    addFiles(event.target.files);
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
        <section
          className={`inbox-chat ${isDragging ? "inbox-chat-dragging" : ""}`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          {isDragging && (
            <div className="inbox-drop-overlay">
              <div className="inbox-drop-message">
                <span>＋</span>
                <strong>Drop files here to attach</strong>
                <small>Images, videos and documents · Up to 25 MB each</small>
              </div>
            </div>
          )}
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
                          <strong>⏱ Time Tracked</strong>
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

                      {item.attachments?.length > 0 && (
                        <div className="inbox-message-attachments">
                          {item.attachments.map((file) => (
                            <div className="inbox-sent-attachment" key={file.id}>
                              {file.type === "image" && file.previewUrl ? (
                                <img src={file.previewUrl} alt={file.name} />
                              ) : file.type === "video" && file.previewUrl ? (
                                <video src={file.previewUrl} controls />
                              ) : (
                                <span className="inbox-file-icon">📄</span>
                              )}
                              <span className="inbox-sent-file-info">
                                <strong>{file.name}</strong>
                                <small>{formatFileSize(file.size)}</small>
                              </span>
                            </div>
                          ))}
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
                <div className="inbox-composer-main">
                  {attachments.length > 0 && (
                    <div className="inbox-attachment-previews">
                      {attachments.map((item) => (
                        <div className="inbox-attachment-preview" key={item.id}>
                          {item.type === "image" && item.previewUrl ? (
                            <img src={item.previewUrl} alt={item.name} />
                          ) : item.type === "video" && item.previewUrl ? (
                            <video src={item.previewUrl} />
                          ) : (
                            <span className="inbox-file-icon">📄</span>
                          )}
                          <span className="inbox-attachment-file-info">
                            <strong title={item.name}>{item.name}</strong>
                            <small>{formatFileSize(item.size)}</small>
                          </span>
                          <button type="button" className="inbox-remove-attachment"
                            onClick={() => removeAttachment(item.id)} disabled={uploading}
                            aria-label={`Remove ${item.name}`}>×</button>
                        </div>
                      ))}
                    </div>
                  )}

                  {uploading && (
                    <div className="inbox-upload-progress" role="status" aria-live="polite">
                      <div><span>Uploading attachments...</span><strong>{uploadProgress}%</strong></div>
                      <div className="inbox-progress-track"><span style={{ width: `${uploadProgress}%` }} /></div>
                    </div>
                  )}
                  {uploadFailed && (
                    <div className="inbox-upload-failure" role="alert">
                      <span>{uploadError || "Attachment upload failed. Please try again."}</span>
                      <button type="button" onClick={retryUpload} disabled={uploading}>Retry upload</button>
                    </div>
                  )}
                  {attachmentError && <div className="inbox-attachment-error" role="alert">{attachmentError}</div>}

                  <div className="inbox-composer-input">
                    <input value={message} onChange={(event) => setMessage(event.target.value)}
                      placeholder="Type message here or drop files into this chat" />
                    <button type="button" className="inbox-emoji-button"
                      onClick={() => setMessage((value) => value + " 😊")} title="Add emoji">☺</button>
                  </div>
                </div>

                <input ref={fileInputRef} type="file" hidden multiple
                  accept="image/*,video/*,.pdf,.doc,.docx,.txt,.rtf,.xls,.xlsx,.csv,.ppt,.pptx"
                  onChange={handleAttachment} />
                <button type="button" className="inbox-attach-button"
                  onClick={() => fileInputRef.current?.click()} title="Attach files">♧</button>
                <button type="submit" className="inbox-send-button" title="Send message"
                  disabled={(!message.trim() && !attachments.length) || uploading || uploadFailed}>➤</button>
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
