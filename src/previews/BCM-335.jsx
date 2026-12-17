import { useRef, useState } from "react";
import "./BCM-335.css";

const ACCEPTED = ["image/", "video/", "application/pdf", "text/plain", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/zip"];
const MAX_SIZE = 25 * 1024 * 1024;
const formatSize = (bytes) => bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
const fileKind = (file) => file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "document";

export default function BCM335Preview() {
  const [files, setFiles] = useState([]);
  const [messages, setMessages] = useState([{ id: 1, from: "them", text: "Please share the latest design files here." }, { id: 2, from: "me", text: "Sure, I’ll attach them in this conversation." }]);
  const [text, setText] = useState("");
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState("");
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  const addFiles = (incoming) => {
    const accepted = [];
    const errors = [];
    Array.from(incoming || []).forEach((file) => {
      const validType = ACCEPTED.some((type) => type.endsWith("/") ? file.type.startsWith(type) : file.type === type);
      if (!validType) errors.push(`${file.name}: unsupported file type`);
      else if (file.size > MAX_SIZE) errors.push(`${file.name}: exceeds 25 MB`);
      else accepted.push({ id: `${file.name}-${file.lastModified}-${Math.random()}`, file, preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : null });
    });
    if (accepted.length) setFiles((old) => [...old, ...accepted]);
    setNotice(errors.join(" • "));
  };

  const removeFile = (id) => setFiles((old) => {
    const item = old.find((entry) => entry.id === id);
    if (item?.preview) URL.revokeObjectURL(item.preview);
    return old.filter((entry) => entry.id !== id);
  });

  const send = () => {
    if ((!text.trim() && !files.length) || uploading) return;
    setUploading(true);
    // Demo-only progress: replace this with the production upload API/S3 integration.
    window.setTimeout(() => {
      const attachmentNames = files.map((entry) => entry.file.name);
      setMessages((old) => [...old, { id: Date.now(), from: "me", text: text.trim(), attachments: attachmentNames }]);
      files.forEach((entry) => entry.preview && URL.revokeObjectURL(entry.preview));
      setFiles([]); setText(""); setUploading(false); setNotice("Attachments sent successfully (prototype demo).");
    }, 1100);
  };

  return <main className="b335-shell">
    <header className="b335-top"><div><span className="b335-eyebrow">LICEUM · CHAT FEATURE PREVIEW</span><h1>Drag-and-Drop File Attachments</h1><p>BCM-335 · Share files directly in a conversation</p></div><span className="b335-status">Interactive prototype</span></header>
    <section className={`b335-chat ${dragging ? "is-dragging" : ""}`} onDragEnter={(e) => { e.preventDefault(); setDragging(true); }} onDragOver={(e) => e.preventDefault()} onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false); }} onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}>
      {dragging && <div className="b335-drop-overlay"><div className="b335-drop-icon">↓</div><strong>Drop files here to attach</strong><span>Images, videos and documents · Up to 25 MB each</span></div>}
      <div className="b335-chat-head"><div className="b335-avatar">AS</div><div><strong>Arun Shinde</strong><span>AI Engineer · India</span></div><span className="b335-online">● Online</span></div>
      <div className="b335-messages">
        <div className="b335-day">TODAY</div>
        {messages.map((item) => <div key={item.id} className={`b335-message ${item.from === "me" ? "mine" : "theirs"}`}>
          {item.text && <div className="b335-bubble">{item.text}</div>}
          {item.attachments?.map((name) => <div className="b335-sent-file" key={name}><span>▤</span><div><strong>{name}</strong><small>Attachment · Sent</small></div><b>✓</b></div>)}
          <small className="b335-time">{item.from === "me" ? "You" : "Arun"} · Just now</small>
        </div>)}
      </div>
      <div className="b335-compose-wrap">
        {files.length > 0 && <div className="b335-preview-area"><div className="b335-preview-title"><strong>Attachments ({files.length})</strong><span>Ready to send</span></div><div className="b335-file-grid">{files.map(({ id, file, preview }) => <div className="b335-file-card" key={id}>
          {preview ? <img src={preview} alt={file.name} /> : <div className="b335-file-type">{fileKind(file) === "video" ? "▶" : "▤"}</div>}
          <div className="b335-file-info"><strong title={file.name}>{file.name}</strong><small>{formatSize(file.size)} · {fileKind(file)}</small></div>
          <button type="button" aria-label={`Remove ${file.name}`} onClick={() => removeFile(id)}>×</button>
        </div>)}</div>{uploading && <div className="b335-progress"><span /></div>}</div>}
        {notice && <div className="b335-notice" role="status">{notice}</div>}
        <div className="b335-composer"><button type="button" className="b335-attach" onClick={() => inputRef.current?.click()} title="Attach files">＋</button><input ref={inputRef} type="file" hidden multiple accept="image/*,video/*,.pdf,.txt,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} /><input className="b335-message-input" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} placeholder="Type a message or drop files here..." /><button className="b335-send" type="button" disabled={(!text.trim() && !files.length) || uploading} onClick={send}>{uploading ? "Uploading…" : "Send ➤"}</button></div>
        <div className="b335-hint">Drag files anywhere in this chat, or use ＋ to browse · Max 25 MB per file</div>
      </div>
    </section>
    <footer className="b335-footer"><span>BCM-335 · Drag-and-Drop File Attachments in Chat</span><span>Demo upload progress only · Backend integration pending</span></footer>
  </main>;
}
