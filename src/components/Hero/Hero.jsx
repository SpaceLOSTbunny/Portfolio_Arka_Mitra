import { useRef } from "react";
import { profile } from "../../data/profile.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./Hero.css";

export default function Hero() {
  const heroRef = useRef(null);
  const revealRef = useReveal();

  const handleMouseMove = (e) => {
    const el = heroRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="hero"
      ref={(node) => {
        heroRef.current = node;
        revealRef.current = node;
      }}
      onMouseMove={handleMouseMove}
    >
      <div className="hero__spotlight" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="hero__status reveal">
            <span className="hero__status-dot" />
            Currently learning MERN Stack
          </div>

          <h1 className="hero__heading reveal">
            Hi, I'm <span className="hero__name">Arka Mitra.</span>
          </h1>

          <p className="hero__title reveal">Full Stack Web Developer (MERN)</p>

          <p className="hero__lede reveal">
            Frontend-focused developer building responsive, interactive, and
            modern web experiences — while expanding into full-stack
            development through MERN Stack learning.
          </p>

          <div className="hero__ctas reveal">
            <a href="#projects" className="btn btn-primary" onClick={scrollTo("projects")}>
              View My Work
            </a>
            <a href="#resume" className="btn btn-ghost" onClick={scrollTo("resume")}>
              View Resume
            </a>
          </div>

          <div className="hero__socials reveal">
            <a href={profile.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub profile">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn profile">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Send an email">
              Email
            </a>
          </div>
        </div>

        <div className="hero__visual reveal" aria-hidden="true">
          <div className="editor">
            <div className="editor__bar">
              <div className="editor__dots">
                <span /> <span /> <span />
              </div>
              <div className="editor__tabs">
                <span className="is-active">developer.js</span>
                <span>stack.json</span>
              </div>
            </div>
            <pre className="editor__code">
{`const developer = {
  name: "Arka Mitra",
  focus: "Frontend",
  core: [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "React.js",
  ],
  learning: [
    "Node.js",
    "Express.js",
    "MongoDB",
  ],
  status: "growing → full-stack",
};

export default developer;`}
            </pre>
          </div>

          <div className="floaty floaty--one">
            <span className="floaty__label">Frontend</span>
          </div>
          <div className="floaty floaty--two">
            <span className="floaty__label">React.js</span>
          </div>
          <div className="floaty floaty--three">
            <span className="floaty__label">MERN learner</span>
          </div>
        </div>
      </div>
    </section>
  );
}
