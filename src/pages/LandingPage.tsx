import { Link } from "react-router-dom";

const features = [
  {
    title: "Schede pesi complete",
    description:
      "Programmi strutturati per forza, potenza e ipertrofia con log giornaliero."
  },
  {
    title: "Drill MMA mirati",
    description:
      "Allenamenti tecnici per striking, grappling, conditioning e difesa."
  },
  {
    title: "Timer da round",
    description:
      "Preset professionali e feedback audio/visivo per simulare i match."
  }
];

const LandingPage = () => {
  return (
    <section className="landing">
      <div className="hero">
        <div>
          <p className="eyebrow">Fight Camp Ready</p>
          <h2>Allena mente e corpo con la tua MMA Training App.</h2>
          <p className="hero-text">
            Organizza schede pesi, drill tecnici e round timer in un'unica
            esperienza pensata per fighter moderni.
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/workouts">
              Schede Pesi
            </Link>
            <Link className="button secondary" to="/drills">
              Drill MMA
            </Link>
            <Link className="button ghost" to="/timer">
              Timer
            </Link>
          </div>
        </div>
        <div className="hero-card">
          <h3>Focus di oggi</h3>
          <ul>
            <li>Warm-up dinamico 10'</li>
            <li>Drill striking 20'</li>
            <li>Strength circuito 30'</li>
            <li>Cool down + mobilità</li>
          </ul>
        </div>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <div key={feature.title} className="feature-card">
            <h4>{feature.title}</h4>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LandingPage;
