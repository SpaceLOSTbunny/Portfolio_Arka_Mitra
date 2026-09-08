import { education } from "../../data/education.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./Education.css";

export default function Education() {
  const ref = useReveal();

  return (
    <section id="education" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <h2>Education</h2>
        </div>

        <div className="edu-grid">
          {education.map((item) => (
            <div key={item.id} className="edu-card reveal">
              <span className="edu-card__duration">{item.duration}</span>
              <h3>{item.degree}</h3>
              <p className="edu-card__school">{item.school}</p>
              <p className="edu-card__location">{item.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
