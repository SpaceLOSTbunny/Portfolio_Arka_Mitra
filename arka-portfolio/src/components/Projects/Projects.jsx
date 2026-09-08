import { useEffect, useRef, useState } from "react";
import { projects } from "../../data/projects.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./Projects.css";

function useTilt() {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${y * -6}deg`);
    el.style.setProperty("--ry", `${x * 8}deg`);
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return { ref, onMove, onLeave };
}

function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <div className="project-preview project-preview--image" aria-hidden="true">
        <img src={project.image} alt="" loading="lazy" />
      </div>
    );
  }

  return (
    <div className="project-preview" aria-hidden="true">
      <div className="project-preview__bar">
        <span /> <span /> <span />
      </div>
      <div className="project-preview__body">
        <div className="project-preview__title">{project.name}</div>
        <div className="project-preview__lines">
          {project.tech.map((t) => (
            <span key={t} className="project-preview__tag">
              {t}
            </span>
          ))}
        </div>
        <div className="project-preview__blocks">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen, reverse }) {
  const { ref, onMove, onLeave } = useTilt();

  return (
    <article
      className={`project-card ${project.featured ? "project-card--featured" : ""} ${
        reverse ? "project-card--reverse" : ""
      }`}
    >
      <div
        className="project-card__visual"
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <ProjectPreview project={project} />
      </div>

      <div className="project-card__copy">
        <span className="project-card__number">{project.number}</span>
        <h3>{project.name}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__desc">{project.description}</p>

        <ul className="project-card__tech">
          {project.tech.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        <div className="project-card__actions">
          <button className="btn btn-ghost btn-small" onClick={() => onOpen(project)}>
            View Details
          </button>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer noopener" className="project-card__link">
              GitHub
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer noopener" className="project-card__link">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={`${project.name} details`}>
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel">
        <button className="modal__close" onClick={onClose} aria-label="Close project details">
          ×
        </button>

        <ProjectPreview project={project} />

        <span className="project-card__number">{project.number}</span>
        <h3>{project.name}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="modal__desc">{project.description}</p>

        <h4 className="modal__subhead">Key features</h4>
        <ul className="modal__features">
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <h4 className="modal__subhead">Technologies</h4>
        <ul className="project-card__tech">
          {project.tech.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        <div className="project-card__actions" style={{ marginTop: 24 }}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer noopener" className="btn btn-ghost btn-small">
              GitHub
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer noopener" className="btn btn-primary btn-small">
              Live Demo
            </a>
          )}
          {!project.github && !project.live && (
            <span className="modal__hint">Source not published yet.</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useReveal();
  const [active, setActive] = useState(null);

  return (
    <section id="projects" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <h2>Selected Projects</h2>
          <p>Real, shipped work — from a coffee-shop UI to a learning platform.</p>
        </div>

        <div className="projects-list">
          {projects.map((project, i) => (
            <div key={project.id} className="reveal">
              <ProjectCard project={project} onOpen={setActive} reverse={i % 2 === 1} />
            </div>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
