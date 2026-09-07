import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "../../data/profile.js";
import { useActiveSection, useScrollProgress } from "../../hooks/useActiveSection.js";
import "./Navbar.css";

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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(LINKS.map((l) => l.id));
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--solid" : ""}`}>
      <div className="navbar__progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          aria-label="Arka Mitra — home"
        >
          AM
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? "is-active" : ""}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={profile.resumePdf}
          download={profile.resumeFileName}
          className="btn btn-primary btn-small navbar__cta"
        >
          Download CV
        </a>

        <button
          className={`navbar__burger ${menuOpen ? "is-open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`navbar__mobile ${menuOpen ? "is-open" : ""}`}>
        {LINKS.map((link, i) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            style={{ transitionDelay: `${i * 35}ms` }}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(link.id);
            }}
          >
            {link.label}
          </a>
        ))}
        <Link to="/resume" className="btn btn-ghost btn-small" onClick={() => setMenuOpen(false)}>
          View Resume
        </Link>
      </div>
    </header>
  );
}
