import { experience } from "../../data/experience.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./Experience.css";

export default function Experience() {
  const ref = useReveal();

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <h2>Professional Experience</h2>
          <p>Internship exposure to real product work, and one field role before that.</p>
        </div>

        <ol className="exp-timeline">
          {experience.map((job) => (
            <li key={job.id} className="exp-item reveal">
              <div className="exp-item__dot" />
              <div className="exp-item__head">
                <h3>{job.company}</h3>
                <span className="exp-item__duration">{job.duration}</span>
              </div>
              <p className="exp-item__role">
                {job.role} · {job.location}
              </p>
              <ul className="exp-item__points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {job.note && <p className="exp-item__note">{job.note}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
