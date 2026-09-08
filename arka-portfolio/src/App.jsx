import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import ResumePage from "./pages/ResumePage.jsx";
import BackgroundTexture from "./components/BackgroundTexture/BackgroundTexture.jsx";
import { useTheme } from "./hooks/useTheme.js";

export default function App() {
  const [theme, toggleTheme] = useTheme();

  return (
    <>
      <BackgroundTexture theme={theme} />
      <Routes>
        <Route path="/" element={<HomePage theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/resume" element={<ResumePage />} />
      </Routes>
    </>
  );
}
