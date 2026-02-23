import { useEffect, useMemo, useRef, useState } from "react";

type Status = "idle" | "running" | "paused";

type Preset = {
  id: string;
  label: string;
  rounds: number;
  roundTime: number;
  restTime: number;
};

const presets: Preset[] = [
  { id: "ufc-3x5", label: "UFC 3x5", rounds: 3, roundTime: 300, restTime: 60 },
  { id: "ufc-5x5", label: "UFC Titolo 5x5", rounds: 5, roundTime: 300, restTime: 60 },
  { id: "sparring-5x3", label: "Sparring 5x3", rounds: 5, roundTime: 180, restTime: 60 },
  { id: "conditioning-8x2", label: "Conditioning 8x2", rounds: 8, roundTime: 120, restTime: 45 },
  { id: "hiit-10x30", label: "HIIT 10x30s", rounds: 10, roundTime: 30, restTime: 10 }
];

const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

const TimerPage = () => {
  const [rounds, setRounds] = useState(3);
  const [roundTime, setRoundTime] = useState(300);
  const [restTime, setRestTime] = useState(60);
  const [status, setStatus] = useState<Status>("idle");
  const [phase, setPhase] = useState<"round" | "rest">("round");
  const [currentRound, setCurrentRound] = useState(1);
  const [remaining, setRemaining] = useState(roundTime);
  const intervalRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const phaseLabel = phase === "round" ? "ROUND" : "REST";

  const timeStyle = useMemo(() => {
    if (phase === "round") {
      return "timer-display round";
    }
    return "timer-display rest";
  }, [phase]);

  const beep = (frequency: number, duration = 0.2) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }
    const context = audioContextRef.current;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.value = 0.2;
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + duration);
  };

  const startTimer = () => {
    setStatus("running");
    setPhase("round");
    setCurrentRound(1);
    setRemaining(roundTime);
    beep(880, 0.15);
  };

  const pauseTimer = () => {
    setStatus("paused");
  };

  const resumeTimer = () => {
    setStatus("running");
  };

  const resetTimer = () => {
    setStatus("idle");
    setPhase("round");
    setCurrentRound(1);
    setRemaining(roundTime);
  };

  useEffect(() => {
    if (status !== "running") {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setRemaining((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [status]);

  useEffect(() => {
    if (status !== "running") {
      return;
    }

    if (phase === "round" && remaining === 10) {
      beep(660, 0.12);
    }

    if (remaining > 0) {
      return;
    }

    if (phase === "round") {
      beep(440, 0.25);
      if (currentRound < rounds) {
        setPhase("rest");
        setRemaining(restTime);
      } else {
        setStatus("idle");
      }
    } else {
      beep(520, 0.2);
      if (currentRound < rounds) {
        setCurrentRound((prev) => prev + 1);
        setPhase("round");
        setRemaining(roundTime);
        beep(880, 0.15);
      } else {
        setStatus("idle");
      }
    }
  }, [currentRound, phase, remaining, restTime, rounds, roundTime, status]);

  useEffect(() => {
    if (status === "idle") {
      setRemaining(roundTime);
    }
  }, [roundTime, status]);

  const handlePreset = (preset: Preset) => {
    if (status === "running") {
      return;
    }
    setRounds(preset.rounds);
    setRoundTime(preset.roundTime);
    setRestTime(preset.restTime);
    setRemaining(preset.roundTime);
  };

  return (
    <section className="page">
      <div className="page-header">
        <h2>Training Timer</h2>
        <p>Round timer con preset MMA, feedback audio e controllo mobile.</p>
      </div>

      <div className="timer-layout">
        <div className="timer-card">
          <div className={timeStyle}>
            <div className="phase-label">{phaseLabel}</div>
            <div className="time-value">{formatTime(remaining)}</div>
            <div className="round-meta">
              Round {currentRound} / {rounds}
            </div>
          </div>

          <div className="timer-controls">
            {status === "idle" && (
              <button className="button primary" onClick={startTimer}>
                Start
              </button>
            )}
            {status === "running" && (
              <button className="button secondary" onClick={pauseTimer}>
                Pause
              </button>
            )}
            {status === "paused" && (
              <button className="button primary" onClick={resumeTimer}>
                Resume
              </button>
            )}
            <button className="button ghost" onClick={resetTimer}>
              Reset
            </button>
          </div>
        </div>

        <div className="timer-settings">
          <h3>Impostazioni</h3>
          <div className="settings-grid">
            <label>
              Rounds
              <input
                type="number"
                min={1}
                max={20}
                value={rounds}
                disabled={status === "running"}
                onChange={(event) => setRounds(Number(event.target.value))}
              />
            </label>
            <label>
              Round Time (sec)
              <input
                type="number"
                min={10}
                value={roundTime}
                disabled={status === "running"}
                onChange={(event) => setRoundTime(Number(event.target.value))}
              />
            </label>
            <label>
              Rest Time (sec)
              <input
                type="number"
                min={0}
                value={restTime}
                disabled={status === "running"}
                onChange={(event) => setRestTime(Number(event.target.value))}
              />
            </label>
          </div>

          <div className="preset-list">
            {presets.map((preset) => (
              <button
                key={preset.id}
                className="preset-button"
                onClick={() => handlePreset(preset)}
              >
                {preset.label}
              </button>
            ))}
          </div>
          <p className="muted">
            Beep: start round, warning 10s, round end, rest end.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TimerPage;
