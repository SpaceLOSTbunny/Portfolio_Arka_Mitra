import { languages } from "../../data/profile.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./Languages.css";

export default function Languages() {
  const ref = useReveal();

  return (
    <section id="languages" ref={ref} className="languages-section">
      <div className="container">
        <div className="section-head reveal">
          <h2>Languages</h2>
        </div>
        <div className="languages reveal">
          {languages.map((lang) => (
            <span key={lang.name} className="language-badge">
              {lang.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
