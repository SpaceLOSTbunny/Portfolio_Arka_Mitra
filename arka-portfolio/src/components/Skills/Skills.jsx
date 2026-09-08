import { skillGroups } from "../../data/skills.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./Skills.css";

export default function Skills() {
  const ref = useReveal();

  return (
    <section id="skills" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <h2>Skills &amp; Technologies</h2>
          <p>
            Established frontend skills, the tools I use daily, and the
            parts of the MERN stack I'm actively picking up.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className={`skill-card reveal ${group.learning ? "skill-card--learning" : ""}`}
            >
              <div className="skill-card__head">
                <h3>{group.label}</h3>
                <span className="skill-card__note">{group.note}</span>
              </div>
              <ul className="skill-card__list">
                {group.items.map((item) => (
                  <li key={item} className="skill-badge">
                    {item}
                    {group.learning && <span className="skill-badge__pill">learning</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
