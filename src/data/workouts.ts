export type Exercise = {
  id: string;
  name: string;
  focus: string;
};

export type Program = {
  id: string;
  title: string;
  level: "beginner" | "intermediate" | "advanced";
  description: string;
  exercises: Exercise[];
};

export const programs: Program[] = [
  {
    id: "explosive-strength",
    title: "Forza Esplosiva",
    level: "intermediate",
    description: "Potenza rapida per colpi e takedown aggressivi.",
    exercises: [
      { id: "hang-clean", name: "Hang Clean", focus: "Power" },
      { id: "jump-squat", name: "Jump Squat", focus: "Lower body" },
      { id: "med-ball-slam", name: "Med Ball Slam", focus: "Core" },
      { id: "push-press", name: "Push Press", focus: "Shoulders" },
      { id: "box-jump", name: "Box Jump", focus: "Explosiveness" },
      { id: "kettlebell-swing", name: "Kettlebell Swing", focus: "Hips" },
      { id: "plyo-pushup", name: "Plyo Push-Up", focus: "Upper body" }
    ]
  },
  {
    id: "fight-conditioning",
    title: "Condizionamento da Combattimento",
    level: "advanced",
    description: "Resistenza ad alta intensità e capacità di recupero.",
    exercises: [
      { id: "barbell-complex", name: "Barbell Complex", focus: "Full body" },
      { id: "sled-push", name: "Sled Push", focus: "Leg drive" },
      { id: "battle-ropes", name: "Battle Ropes", focus: "Upper endurance" },
      { id: "sandbag-carry", name: "Sandbag Carry", focus: "Grip" },
      { id: "burpee-pullup", name: "Burpee Pull-Up", focus: "Conditioning" },
      { id: "farmer-walk", name: "Farmer Walk", focus: "Core stability" },
      { id: "assault-bike", name: "Assault Bike", focus: "Cardio" }
    ]
  },
  {
    id: "fighter-hypertrophy",
    title: "Ipertrofia per Fighter",
    level: "intermediate",
    description: "Costruisci massa utile senza perdere agilità.",
    exercises: [
      { id: "bench-press", name: "Bench Press", focus: "Chest" },
      { id: "weighted-chin", name: "Weighted Chin-Up", focus: "Back" },
      { id: "bulgarian-split", name: "Bulgarian Split Squat", focus: "Legs" },
      { id: "seated-row", name: "Seated Row", focus: "Back" },
      { id: "rdl", name: "Romanian Deadlift", focus: "Posterior chain" },
      { id: "landmine-press", name: "Landmine Press", focus: "Shoulders" },
      { id: "core-rotation", name: "Cable Rotation", focus: "Core" }
    ]
  },
  {
    id: "base-strength",
    title: "Forza Base",
    level: "beginner",
    description: "Fondamentali di forza e controllo del corpo.",
    exercises: [
      { id: "goblet-squat", name: "Goblet Squat", focus: "Legs" },
      { id: "deadlift", name: "Deadlift", focus: "Posterior chain" },
      { id: "incline-press", name: "Incline Press", focus: "Chest" },
      { id: "ring-row", name: "Ring Row", focus: "Back" },
      { id: "plank", name: "Plank Holds", focus: "Core" },
      { id: "walking-lunge", name: "Walking Lunge", focus: "Legs" },
      { id: "pushup", name: "Push-Up", focus: "Upper body" }
    ]
  }
];
