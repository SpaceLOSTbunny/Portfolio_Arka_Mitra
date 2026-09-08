import { useState } from "react";
import { profile } from "../../data/profile.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./Contact.css";

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("opened");
  };

  return (
    <section id="contact" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <h2>Let's Connect</h2>
          <p>Have an opportunity, project idea, or simply want to connect? Feel free to reach out.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <a href={`mailto:${profile.email}`} className="contact-info__row">
              <span className="contact-info__label">Email</span>
              <span>{profile.email}</span>
            </a>
            <a href={`tel:+91${profile.phone}`} className="contact-info__row">
              <span className="contact-info__label">Phone</span>
              <span>{profile.phone}</span>
            </a>
            <div className="contact-info__row">
              <span className="contact-info__label">Location</span>
              <span>{profile.location}</span>
            </div>
            <div className="contact-info__socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer noopener">
                GitHub
              </a>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <label className="contact-form__field">
              <span>Name</span>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
              />
            </label>
            <label className="contact-form__field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
              />
            </label>
            <label className="contact-form__field">
              <span>Message</span>
              <textarea
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
              />
            </label>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>

            <p className="contact-form__note" role="status">
              {status === "opened"
                ? "Opening your email client with this message pre-filled — send it from there to reach me."
                : "This form opens your email client — there's no backend on this site, so nothing is sent automatically."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
