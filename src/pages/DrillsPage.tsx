import { useMemo, useState } from "react";
import { categories, drills } from "../data/drills";
import { getDrillsLog, saveDrillsLog, DrillsLog } from "../utils/storage";

const ratingLabels: Record<string, string> = {
  excellent: "Excellent",
  good: "Good",
  "needs-work": "Needs work"
};

const DrillsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("Tutti");
  const [logs, setLogs] = useState<DrillsLog>(() => getDrillsLog());
  const [ratings, setRatings] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    if (selectedCategory === "Tutti") {
      return drills;
    }
    return drills.filter((drill) => drill.category === selectedCategory);
  }, [selectedCategory]);

  const handleSave = (drillId: string) => {
    const rating = ratings[drillId];
    if (!rating) {
      return;
    }

    const date = new Date().toLocaleDateString("it-IT");
    const updatedLogs: DrillsLog = {
      ...logs,
      [drillId]: [
        ...(logs[drillId] ?? []),
        { date, rating: rating as "excellent" | "good" | "needs-work" }
      ]
    };

    setLogs(updatedLogs);
    saveDrillsLog(updatedLogs);
  };

  return (
    <section className="page">
      <div className="page-header">
        <h2>Drill MMA</h2>
        <p>Allenamenti tecnici con step-by-step, tips e valutazione performance.</p>
      </div>

      <div className="filter-bar">
        <label>
          Categoria
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="drill-grid">
        {filtered.map((drill) => {
          const history = logs[drill.id] ?? [];
          const last = history[history.length - 1];

          return (
            <article key={drill.id} className="drill-card">
              <div className="drill-header">
                <div>
                  <h3>{drill.name}</h3>
                  <span className="category-tag">{drill.category}</span>
                </div>
                <div className="progress-pill">
                  Ultimo: {last ? ratingLabels[last.rating] : "-"}
                </div>
              </div>

              <div className="drill-content">
                <div>
                  <p className="section-label">Step-by-step</p>
                  <ol>
                    {drill.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
                <div>
                  <p className="section-label">Tips</p>
                  <ul>
                    {drill.tips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="drill-log">
                <label>
                  Performance
                  <select
                    value={ratings[drill.id] ?? ""}
                    onChange={(event) =>
                      setRatings((prev) => ({
                        ...prev,
                        [drill.id]: event.target.value
                      }))
                    }
                  >
                    <option value="">Seleziona</option>
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="needs-work">Needs work</option>
                  </select>
                </label>
                <button
                  className="button secondary"
                  onClick={() => handleSave(drill.id)}
                >
                  Salva performance
                </button>
                {history.length > 0 && (
                  <div className="history-mini">
                    <p className="section-label">Storico</p>
                    <ul>
                      {history.slice(-3).map((entry, index) => (
                        <li key={`${entry.date}-${index}`}>
                          {entry.date} • {ratingLabels[entry.rating]}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default DrillsPage;
