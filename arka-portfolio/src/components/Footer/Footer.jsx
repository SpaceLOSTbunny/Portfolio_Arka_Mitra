import { profile } from "../../data/profile.js";
import "./Footer.css";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">Arka Mitra</span>
          <p className="footer__title">Full Stack Web Developer (MERN)</p>
          <p className="footer__desc">
            Frontend-focused developer currently expanding into MERN Stack
            development.
          </p>
          <p className="footer__location">{profile.location}</p>
        </div>

        <nav className="footer__links" aria-label="Footer">
          {LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={scrollTo(link.id)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__socials">
          <a href={profile.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© 2026 Arka Mitra. All rights reserved.</span>
      </div>
    </footer>
  );
}
