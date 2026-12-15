import { useState } from "react";

export default function RecommendedNext() {
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null);

  return (
    <aside className="next">
      <div className="next-head">
        <p className="next-label">Recommended next</p>
        <span className="next-badge">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            <path d="M10 5l1.8 5.2L17 12l-5.2 1.8L10 19l-1.8-5.2L3 12l5.2-1.8zM18 3v6M15 6h6" />
          </svg>
        </span>
      </div>

      <h2>Relational Model</h2>
      <p className="next-text">
        This foundation concept is ready for review and supports several later
        topics.
      </p>

      <div className="next-stats">
        <div>
          <p className="next-label">Mastery</p>
          <strong>20%</strong>
        </div>
        <div>
          <p className="next-label">Priority score</p>
          <strong>89</strong>
        </div>
      </div>

      <button type="button" className="next-cta">
        <span>See why this is next</span>
        <span aria-hidden="true">→</span>
      </button>

      <div className="next-feedback">
        <span className="next-text">Is this useful?</span>
        <div>
          <button
            type="button"
            aria-pressed={feedback === "yes"}
            onClick={() => setFeedback("yes")}
          >
            YES
          </button>
          <button
            type="button"
            aria-pressed={feedback === "no"}
            onClick={() => setFeedback("no")}
          >
            NOT YET
          </button>
        </div>
      </div>
    </aside>
  );
}
