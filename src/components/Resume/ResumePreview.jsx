import { Link } from "react-router-dom";
import { profile } from "../../data/profile.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./Resume.css";

export default function ResumePreview() {
  const ref = useReveal();

  return (
    <section id="resume" ref={ref}>
      <div className="container resume-section">
        <div className="section-head reveal">
          <h2>My Resume</h2>
          <p>Explore my experience, education, skills, projects, and professional background.</p>
        </div>

        <div className="resume-preview reveal">
          <Link to="/resume" className="resume-preview__card" aria-label="Open full resume">
            <object
              data={`${profile.resumePdf}#page=1&view=FitH`}
              type="application/pdf"
              className="resume-preview__pdf"
              aria-hidden="true"
            >
              <div className="resume-preview__fallback">Resume preview</div>
            </object>
            <div className="resume-preview__overlay">
              <span>View Full Resume →</span>
            </div>
          </Link>

          <div className="resume-preview__actions">
            <Link to="/resume" className="btn btn-primary">
              View Resume
            </Link>
            <a href={profile.resumePdf} download={profile.resumeFileName} className="btn btn-ghost">
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
