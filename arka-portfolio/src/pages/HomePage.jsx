import { useState } from "react";
import Navbar from "../components/Navbar/Navbar.jsx";
import Hero from "../components/Hero/Hero.jsx";
import About from "../components/About/About.jsx";
import Skills from "../components/Skills/Skills.jsx";
import Projects from "../components/Projects/Projects.jsx";
import Experience from "../components/Experience/Experience.jsx";
import Education from "../components/Education/Education.jsx";
import Learning from "../components/Learning/Learning.jsx";
import Languages from "../components/Languages/Languages.jsx";
import ResumePreview from "../components/Resume/ResumePreview.jsx";
import Contact from "../components/Contact/Contact.jsx";
import Footer from "../components/Footer/Footer.jsx";
import Intro from "../components/Intro/Intro.jsx";

export default function HomePage({ theme, toggleTheme }) {
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.sessionStorage.getItem("introShown");
  });

  const finishIntro = () => {
    window.sessionStorage.setItem("introShown", "true");
    setShowIntro(false);
  };

  return (
    <>
      {showIntro && <Intro onFinish={finishIntro} />}
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Learning />
        <Languages />
        <ResumePreview />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
