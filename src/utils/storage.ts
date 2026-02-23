type WorkoutEntry = {
  date: string;
  sets: string;
  reps: string;
  weight: string;
  note: string;
};

type DrillEntry = {
  date: string;
  rating: "excellent" | "good" | "needs-work";
};

export type WorkoutsLog = Record<string, Record<string, WorkoutEntry[]>>;
export type DrillsLog = Record<string, DrillEntry[]>;

type StoredData = {
  version: number;
  workouts: WorkoutsLog;
  drills: DrillsLog;
};

const STORAGE_KEY = "mma-training-app";
const SCHEMA_VERSION = 1;

const defaultData: StoredData = {
  version: SCHEMA_VERSION,
  workouts: {},
  drills: {}
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const loadStorage = (): StoredData => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { ...defaultData };
  }

  try {
    const parsed = JSON.parse(raw) as Partial<StoredData> & Record<string, unknown>;
    const workouts = isRecord(parsed.workouts) ? (parsed.workouts as WorkoutsLog) : {};
    const drills = isRecord(parsed.drills) ? (parsed.drills as DrillsLog) : {};

    return {
      version: SCHEMA_VERSION,
      workouts,
      drills
    };
  } catch {
    return { ...defaultData };
  }
};

const saveStorage = (data: StoredData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const getWorkoutsLog = (): WorkoutsLog => loadStorage().workouts;

export const saveWorkoutsLog = (workouts: WorkoutsLog) => {
  const data = loadStorage();
  data.workouts = workouts;
  saveStorage(data);
};

export const getDrillsLog = (): DrillsLog => loadStorage().drills;

export const saveDrillsLog = (drills: DrillsLog) => {
  const data = loadStorage();
  data.drills = drills;
  saveStorage(data);
};
