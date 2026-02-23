export type Drill = {
  id: string;
  name: string;
  category: string;
  steps: string[];
  tips: string[];
};

export const categories = [
  "Tutti",
  "Striking",
  "Grappling",
  "Conditioning",
  "Defense",
  "Combinazioni",
  "Extra"
];

export const drills: Drill[] = [
  {
    id: "jab-cross-angle",
    name: "Jab-Cross + Angolo",
    category: "Striking",
    steps: [
      "Jab veloce con step in avanti.",
      "Cross potente e immediato.",
      "Esci di 45° con guardia alta." 
    ],
    tips: ["Mantieni il mento basso.", "Carica l'anca sul cross."]
  },
  {
    id: "low-kick-return",
    name: "Low Kick + Rientro",
    category: "Striking",
    steps: [
      "Calcia la coscia con tibia.",
      "Rientra rapido in guardia.",
      "Chiudi con jab di controllo."
    ],
    tips: ["Ruota il piede d'appoggio.", "Non scoprire il fianco."]
  },
  {
    id: "hook-uppercut",
    name: "Hook-Uppercut Flow",
    category: "Striking",
    steps: [
      "Hook al corpo con peso avanti.",
      "Uppercut al mento in uscita.",
      "Riprendi centro ring."
    ],
    tips: ["Gomito vicino al corpo.", "Respira in ogni colpo."]
  },
  {
    id: "front-kick-teep",
    name: "Front Kick (Teep)",
    category: "Striking",
    steps: [
      "Sollevamento ginocchio alto.",
      "Spingi il teep al centro.",
      "Recupera piede e guardia." 
    ],
    tips: ["Attiva il core.", "Usa la pianta del piede."]
  },
  {
    id: "double-leg-entry",
    name: "Double Leg Entry",
    category: "Grappling",
    steps: [
      "Livella l'altezza con knee bend.",
      "Penetra con passo profondo.",
      "Blocca dietro le ginocchia.",
      "Chiudi con driving angle."
    ],
    tips: ["Testa sul fianco.", "Non guardare a terra."]
  },
  {
    id: "sprawl-reset",
    name: "Sprawl + Reset",
    category: "Grappling",
    steps: [
      "Sprawl aggressivo con anche basse.",
      "Spingi la testa dell'avversario.",
      "Rientra in stance."
    ],
    tips: ["Allunga le gambe.", "Mantieni presa alle spalle."]
  },
  {
    id: "hip-escape",
    name: "Hip Escape",
    category: "Grappling",
    steps: [
      "Carica sulle spalle.",
      "Spingi e scivola i fianchi.",
      "Ricrea la guardia."
    ],
    tips: ["Usa talloni attivi.", "Non restare piatto."]
  },
  {
    id: "clinch-control",
    name: "Clinch Control",
    category: "Grappling",
    steps: [
      "Inside position con braccia.",
      "Snap down leggero.",
      "Angola per ginocchiata."
    ],
    tips: ["Presa al collo solida.", "Testa contro testa."]
  },
  {
    id: "air-bike-sprints",
    name: "Air Bike Sprints",
    category: "Conditioning",
    steps: [
      "20s sprint massimale.",
      "40s recupero attivo.",
      "Ripeti 6-8 volte."
    ],
    tips: ["Usa gambe e braccia.", "Respirazione controllata."]
  },
  {
    id: "carry-circuit",
    name: "Carry Circuit",
    category: "Conditioning",
    steps: [
      "Farmer walk 30m.",
      "Suitcase carry 30m.",
      "Overhead carry 20m."
    ],
    tips: ["Schiena neutra.", "Passi corti e stabili."]
  },
  {
    id: "rope-intervals",
    name: "Rope Intervals",
    category: "Conditioning",
    steps: [
      "30s onde doppie.",
      "30s onde alternate.",
      "30s recupero."
    ],
    tips: ["Ginocchia morbide.", "Attiva spalle e core."]
  },
  {
    id: "high-guard-check",
    name: "High Guard Check",
    category: "Defense",
    steps: [
      "Mani alte, gomiti stretti.",
      "Blocca il jab con avambraccio.",
      "Rispondi con cross leggero."
    ],
    tips: ["Non aprire i gomiti.", "Guarda le spalle."]
  },
  {
    id: "leg-check",
    name: "Leg Kick Check",
    category: "Defense",
    steps: [
      "Rileva il calcio.",
      "Alza il ginocchio e gira la tibia.",
      "Rientra in stance."
    ],
    tips: ["Calcia la tibia, non il piede.", "Peso leggero sulla gamba dietro."]
  },
  {
    id: "boxing-combo-1",
    name: "Boxing Combo 1",
    category: "Combinazioni",
    steps: [
      "Jab-cross-hook.",
      "Low kick in uscita.",
      "Pivot e reset."
    ],
    tips: ["Mantieni ritmo costante.", "Ogni colpo ha la sua base."]
  },
  {
    id: "combo-2",
    name: "Combo 2",
    category: "Combinazioni",
    steps: [
      "Jab-jab-cross.",
      "Cambio livello per body shot.",
      "Back step e guardia."
    ],
    tips: ["Non forzare la velocità.", "Cambio livello profondo."]
  },
  {
    id: "footwork-ladder",
    name: "Footwork Ladder",
    category: "Extra",
    steps: [
      "Entrata-uscita su scala.",
      "Shuffle laterale.",
      "Pivot su comando."
    ],
    tips: ["Piedi leggeri.", "Usa il metronomo mentale."]
  }
];
