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

export default function HomePage() {
  return (
    <>
      <Navbar />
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
