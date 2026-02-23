import { useMemo, useState } from "react";
import { programs } from "../data/workouts";
import { getWorkoutsLog, saveWorkoutsLog, WorkoutsLog } from "../utils/storage";

const WorkoutsPage = () => {
  const [logs, setLogs] = useState<WorkoutsLog>(() => getWorkoutsLog());
  const [formValues, setFormValues] = useState<Record<string, {
    sets: string;
    reps: string;
    weight: string;
    note: string;
  }>>({});

  const handleChange = (
    key: string,
    field: "sets" | "reps" | "weight" | "note",
    value: string
  ) => {
    setFormValues((prev) => ({
      ...prev,
      [key]: {
        sets: prev[key]?.sets ?? "",
        reps: prev[key]?.reps ?? "",
        weight: prev[key]?.weight ?? "",
        note: prev[key]?.note ?? "",
        [field]: value
      }
    }));
  };

  const handleSave = (programId: string, exerciseId: string) => {
    const key = `${programId}-${exerciseId}`;
    const entry = formValues[key];
    if (!entry) {
      return;
    }

    const date = new Date().toLocaleDateString("it-IT");
    const previous = logs[programId]?.[exerciseId] ?? [];
    const updatedLogs: WorkoutsLog = {
      ...logs,
      [programId]: {
        ...(logs[programId] ?? {}),
        [exerciseId]: [
          ...previous,
          {
            date,
            sets: entry.sets,
            reps: entry.reps,
            weight: entry.weight,
            note: entry.note
          }
        ]
      }
    };

    setLogs(updatedLogs);
    saveWorkoutsLog(updatedLogs);
  };

  const progress = useMemo(() => logs, [logs]);

  return (
    <section className="page">
      <div className="page-header">
        <h2>Schede Pesi</h2>
        <p>Programmi fissi con log giornaliero e progressi sugli esercizi.</p>
      </div>

      {programs.map((program) => (
        <div key={program.id} className="program-card">
          <div className="program-header">
            <div>
              <h3>{program.title}</h3>
              <p>{program.description}</p>
            </div>
            <span className={`badge ${program.level}`}>{program.level}</span>
          </div>

          <div className="exercise-grid">
            {program.exercises.map((exercise) => {
              const key = `${program.id}-${exercise.id}`;
              const history = progress[program.id]?.[exercise.id] ?? [];
              const lastEntry = history[history.length - 1];

              return (
                <div key={exercise.id} className="exercise-card">
                  <div className="exercise-header">
                    <div>
                      <h4>{exercise.name}</h4>
                      <p>{exercise.focus}</p>
                    </div>
                    <div className="progress-pill">
                      Ultimo peso: {lastEntry?.weight || "-"}
                    </div>
                  </div>

                  <div className="exercise-form">
                    <label>
                      Sets
                      <input
                        type="text"
                        value={formValues[key]?.sets ?? ""}
                        onChange={(event) =>
                          handleChange(key, "sets", event.target.value)
                        }
                        placeholder="4"
                      />
                    </label>
                    <label>
                      Reps
                      <input
                        type="text"
                        value={formValues[key]?.reps ?? ""}
                        onChange={(event) =>
                          handleChange(key, "reps", event.target.value)
                        }
                        placeholder="6-8"
                      />
                    </label>
                    <label>
                      Weight (kg)
                      <input
                        type="text"
                        value={formValues[key]?.weight ?? ""}
                        onChange={(event) =>
                          handleChange(key, "weight", event.target.value)
                        }
                        placeholder="60"
                      />
                    </label>
                    <label className="full">
                      Note
                      <input
                        type="text"
                        value={formValues[key]?.note ?? ""}
                        onChange={(event) =>
                          handleChange(key, "note", event.target.value)
                        }
                        placeholder="Tecnica, RPE, note..."
                      />
                    </label>
                    <button
                      className="button primary"
                      onClick={() => handleSave(program.id, exercise.id)}
                    >
                      Salva log
                    </button>
                  </div>

                  <div className="exercise-history">
                    <p className="section-label">Storico recente</p>
                    {history.length === 0 ? (
                      <p className="muted">Nessun log salvato.</p>
                    ) : (
                      <ul>
                        {history.slice(-3).map((entry, index) => (
                          <li key={`${entry.date}-${index}`}>
                            <span>{entry.date}</span>
                            <span>
                              {entry.sets}x{entry.reps} @ {entry.weight}kg
                            </span>
                            <span className="muted">{entry.note}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
};

export default WorkoutsPage;
