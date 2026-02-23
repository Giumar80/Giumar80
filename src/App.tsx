import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import LandingPage from "./pages/LandingPage";
import WorkoutsPage from "./pages/WorkoutsPage";
import DrillsPage from "./pages/DrillsPage";
import TimerPage from "./pages/TimerPage";

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/workouts" element={<WorkoutsPage />} />
        <Route path="/drills" element={<DrillsPage />} />
        <Route path="/timer" element={<TimerPage />} />
      </Routes>
    </Layout>
  );
};

export default App;
