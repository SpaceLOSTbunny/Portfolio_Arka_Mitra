import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile.js";
import "./ResumePage.css";

export default function ResumePage() {
  const [viewerFailed, setViewerFailed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="resume-page">
      <div className="container resume-page__header">
        <Link to="/" className="resume-page__back">
          ← Back to Portfolio
        </Link>

        <div className="resume-page__heading">
          <h1>My Resume</h1>
          <p>The complete, unedited resume — viewable here or downloaded as a PDF.</p>
        </div>

        <div className="resume-page__actions">
          <a href={profile.resumePdf} download={profile.resumeFileName} className="btn btn-primary">
            Download CV
          </a>
          <a href={profile.resumePdf} target="_blank" rel="noreferrer noopener" className="btn btn-ghost">
            Open in New Tab
          </a>
        </div>
      </div>

      <div className="container">
        {!viewerFailed ? (
          <object
            data={profile.resumePdf}
            type="application/pdf"
            className="resume-page__viewer"
            onError={() => setViewerFailed(true)}
          >
            <div className="resume-page__fallback">
              <p>Your browser can't display the embedded PDF.</p>
              <a href={profile.resumePdf} target="_blank" rel="noreferrer noopener" className="btn btn-primary">
                Open Resume in New Tab
              </a>
            </div>
          </object>
        ) : (
          <div className="resume-page__fallback">
            <p>Your browser can't display the embedded PDF.</p>
            <a href={profile.resumePdf} target="_blank" rel="noreferrer noopener" className="btn btn-primary">
              Open Resume in New Tab
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
