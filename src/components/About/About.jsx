import { timeline } from "../../data/education.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./About.css";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" ref={ref}>
      <div className="container about">
        <div className="section-head reveal">
          <h2>About Me</h2>
          <p>
            I'm a Computer Science Engineering student specializing in Data
            Science, with practical experience in frontend web development.
            I enjoy building responsive, interactive, and user-focused web
            experiences using modern frontend technologies.
          </p>
        </div>

        <div className="about__grid">
          <p className="about__lede reveal">
            My primary focus is frontend development with HTML, CSS,
            JavaScript, and React.js. I'm currently expanding into
            full-stack development through MERN Stack learning — building on
            real project work and a frontend internship rather than
            starting from scratch.
          </p>

          <ol className="timeline reveal">
            {timeline.map((item) => (
              <li key={item.year} className="timeline__item">
                <span className="timeline__year">{item.year}</span>
                <span className="timeline__dot" />
                <span className="timeline__label">{item.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
