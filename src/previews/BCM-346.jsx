import { useState } from "react";
import SmartReplySuggestions from "../components/SmartReplySuggestions.jsx";

export default function BCM346Preview() {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello, How are you?", incoming: true, time: "10:32" },
    { id: 2, text: "Can we schedule a quick meeting?", incoming: true, time: "10:34" },
    { id: 3, text: "Thank you for the update.", incoming: true, time: "10:36" },
  ]);

  const send = (event) => {
    event.preventDefault();
    if (!draft.trim()) return;
    setMessages((current) => [...current, {
      id: Date.now(), text: draft.trim(), incoming: false, time: "Now",
    }]);
    setDraft("");
  };

  return (
    <main className="bcm346-smart">
      <style>{`
        .bcm346-smart{min-height:100vh;background:#f4f6f1;padding:24px;font-family:Arial,sans-serif;color:#20211e}
        .bcm346-frame{max-width:1050px;height:min(780px,calc(100vh - 48px));min-height:600px;margin:auto;background:#fff;border:1px solid #e5e8df;border-radius:13px;display:flex;flex-direction:column;overflow:hidden}
        .bcm346-top{height:62px;flex:0 0 62px;padding:0 22px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e9e9e4;font-weight:650}
        .bcm346-top small{font-size:12px;color:#85877f;font-weight:400}
        .bcm346-thread{flex:1;overflow:auto;padding:24px;display:flex;flex-direction:column;gap:20px}
        .bcm346-day{text-align:center;color:#85877f;font-size:12px}
        .bcm346-msg{display:flex;gap:10px;align-items:flex-start;max-width:82%}
        .bcm346-msg.mine{align-self:flex-end;justify-content:flex-end}
        .bcm346-avatar{width:32px;height:32px;flex:0 0 32px;border-radius:50%;background:#e7e4fb;color:#7164c5;display:grid;place-items:center;font-size:11px}
        .bcm346-content{min-width:0}
        .bcm346-meta{font-size:11px;color:#85877f;margin:0 0 5px}
        .bcm346-bubble{background:#f0f0f0;padding:11px 14px;border-radius:4px 12px 12px 12px;font-size:14px;line-height:1.5;overflow-wrap:anywhere}
        .bcm346-msg.mine .bcm346-bubble{background:#4385ed;color:#fff;border-radius:12px 4px 12px 12px}
        .bcm346-msg.mine .bcm346-meta{text-align:right}
        .bcm346-composer{border-top:1px solid #eee;padding:14px 18px;display:flex;gap:10px;align-items:center}
        .bcm346-input{height:48px;flex:1;min-width:0;border:1px solid #e5e5e5;border-radius:9px;padding:0 14px;font-size:14px;outline:none}
        .bcm346-input:focus{border-color:#8ba995}
        .bcm346-send{height:48px;padding:0 20px;border:0;border-radius:8px;background:#07875d;color:white;font-weight:600;cursor:pointer}
        .bcm346-note{padding:9px 18px;background:#f8faf7;border-top:1px solid #edf0e9;color:#7a8076;font-size:11px}
        @media(max-width:600px){.bcm346-smart{padding:8px}.bcm346-frame{height:calc(100vh - 16px)}.bcm346-msg{max-width:96%}}
      `}</style>
      <section className="bcm346-frame">
        <header className="bcm346-top">
          <span>Inbox · Arun Shinde</span>
          <small>Worker view · Smart reply demo</small>
        </header>
        <div className="bcm346-thread">
          <div className="bcm346-day">Today</div>
          {messages.map((item) => (
            <div className={`bcm346-msg ${item.incoming ? "" : "mine"}`} key={item.id}>
              {item.incoming && <div className="bcm346-avatar">AP</div>}
              <div className="bcm346-content">
                <div className="bcm346-meta">{item.incoming ? `Requester · ${item.time}` : `You · ${item.time}`}</div>
                <div className="bcm346-bubble">{item.text}</div>
                {item.incoming && (
                  <SmartReplySuggestions
                    message={item.text}
                    onSelect={(reply) => setDraft(reply)}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="bcm346-note">Suggestions appear only below incoming messages and change according to the message context.</div>
        <form className="bcm346-composer" onSubmit={send}>
          <input className="bcm346-input" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Type your reply..." />
          <button className="bcm346-send" type="submit">Send</button>
        </form>
      </section>
    </main>
  );
}
