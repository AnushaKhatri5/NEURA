const concepts = [
  { name: "Relational Model", score: 20, group: "Foundations", evidence: 3 },
  { name: "Keys & Constraints", score: 93, group: "Foundations", evidence: 2 },
  // Evidence count is cut off in the screenshot, so 0 is a placeholder
  {
    name: "Functional Dependencies",
    score: 35,
    group: "Design theory",
    evidence: 0,
  },
];

export default function MasteryByConcept() {
  return (
    <section className="db-panel">
      <div className="db-row">
        <div>
          <p className="db-label">Mastery by concept</p>
          <h2 className="db-title">Where your evidence points</h2>
        </div>
        <button type="button" className="db-link">
          View analytics
        </button>
      </div>

      <ul className="db-list">
        {concepts.map((c) => (
          <li key={c.name} className="db-item">
            <div>
              <div className="db-row">
                <span>{c.name}</span>
                <span>{c.score}%</span>
              </div>
              <div className="db-track">
                <div
                  className={c.score >= 70 ? "db-fill good" : "db-fill"}
                  style={{ width: `${c.score}%` }}
                />
              </div>
            </div>
            <div className="db-meta">
              <p>{c.group}</p>
              <p>{c.evidence} evidence</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
