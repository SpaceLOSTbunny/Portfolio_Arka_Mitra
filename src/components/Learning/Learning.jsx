import { learning } from "../../data/education.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./Learning.css";

export default function Learning() {
  const ref = useReveal();

  return (
    <section id="learning" ref={ref}>
      <div className="container learning">
        <div className="section-head reveal">
          <h2>Currently Learning</h2>
        </div>

        <div className="learning__grid">
          <div className="learning__info reveal">
            <h3>{learning.course}</h3>
            <p className="learning__meta">
              {learning.institute} · {learning.duration} · {learning.location}
            </p>
            <ul className="learning__points">
              {learning.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="learning__path reveal">
            {learning.path.map((step, i) => (
              <div key={step} className="learning__step">
                <span
                  className={`learning__badge ${
                    i === learning.path.length - 1 ? "learning__badge--target" : ""
                  } ${i < 2 ? "learning__badge--done" : ""}`}
                >
                  {step}
                </span>
                {i < learning.path.length - 1 && <span className="learning__arrow" aria-hidden="true" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
