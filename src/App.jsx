import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import ResumePage from "./pages/ResumePage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/resume" element={<ResumePage />} />
    </Routes>
  );
}
