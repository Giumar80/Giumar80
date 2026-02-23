import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/workouts", label: "Schede Pesi" },
  { to: "/drills", label: "Drill MMA" },
  { to: "/timer", label: "Timer" }
];

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-icon">MMA</span>
          <div>
            <h1>MMA Training App</h1>
            <p>Allenati con intensità, traccia i progressi.</p>
          </div>
        </div>
        <nav className="app-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="app-main">{children}</main>
      <footer className="app-footer">
        <p>Performance MMA • Salvataggio automatico in locale</p>
      </footer>
    </div>
  );
};

export default Layout;
