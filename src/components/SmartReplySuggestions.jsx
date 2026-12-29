import { useMemo } from "react";

const RULES = [
  {
    test: /(hello|hi|hey|how are you|how r u)/i,
    replies: ["I'm good, how are you?", "I'm doing well, thanks!", "I'm good. How can I help you?"],
  },
  {
    test: /(meeting|schedule|call|available time|time slot)/i,
    replies: ["Sure, when would you like to meet?", "I'm available. Please share a suitable time.", "Let's schedule a quick call."],
  },
  {
    test: /(project update|progress|status|latest update)/i,
    replies: ["I'll share the latest update shortly.", "The work is currently in progress.", "The task has been completed."],
  },
  {
    test: /(requirement|details|brief|scope)/i,
    replies: ["Sure, I'll share the details.", "Could you please clarify which part you need?", "I'll review the requirements and get back to you."],
  },
  {
    test: /(thank you|thanks|appreciate)/i,
    replies: ["You're welcome!", "Happy to help!", "My pleasure. Let me know if you need anything else."],
  },
  {
    test: /(completed|finished|done|delivered)/i,
    replies: ["Great, thank you for the update!", "I'll review it and share my feedback.", "Thanks for completing this."],
  },
  {
    test: /(more time|extension|delay|deadline)/i,
    replies: ["Sure, please share the revised timeline.", "No problem. How much additional time do you need?", "Thanks for letting me know."],
  },
];

const DEFAULT_REPLIES = [
  "Thanks for letting me know.",
  "Sure, I'll check and get back to you.",
  "Could you please share more details?",
];

export default function SmartReplySuggestions({ message, onSelect }) {
  const replies = useMemo(() => {
    const text = typeof message === "string" ? message : message?.text || "";
    const matchedRule = RULES.find((rule) => rule.test.test(text));
    return matchedRule?.replies || DEFAULT_REPLIES;
  }, [message]);

  if (!message || (typeof message === "object" && message.type !== "normal")) return null;

  return (
    <div className="smart-reply-suggestions" aria-label="Suggested replies">
      <span className="smart-reply-label">Suggested replies</span>
      <div className="smart-reply-options">
        {replies.map((reply) => (
          <button
            type="button"
            className="smart-reply-chip"
            key={reply}
            onClick={() => onSelect?.(reply)}
            title="Use this suggested reply"
          >
            {reply}
          </button>
        ))}
      </div>
      <style>{`
        .smart-reply-suggestions {
          margin-top: 9px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 6px;
          max-width: 100%;
        }
        .smart-reply-label {
          color: #85877f;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: .02em;
        }
        .smart-reply-options {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .smart-reply-chip {
          border: 1px solid #dfe5dc;
          border-radius: 7px;
          background: #fff;
          color: #4d6255;
          padding: 6px 10px;
          font-size: 11px;
          line-height: 1.35;
          text-align: left;
          cursor: pointer;
          transition: background .15s ease, border-color .15s ease;
        }
        .smart-reply-chip:hover {
          background: #f1f7f2;
          border-color: #9bb9a7;
          color: #087f5b;
        }
      `}</style>
    </div>
  );
}
