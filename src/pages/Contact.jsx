import { useState } from 'react';
import './Contact.css';

const initialForm = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend is wired up — this simply confirms receipt for the demo.
    setSubmitted(true);
  };

  return (
    <div className="contact">
      <section className="contact-intro">
        <span className="eyebrow">Contact us</span>
        <h1>Report a reading, or say hello</h1>
        <p>
          Spotted an odd gauge, a missing station, or just want to say hi? Send a message below.
        </p>
      </section>

      <section className="panel contact-panel">
        {submitted ? (
          <div className="contact-confirm" role="status">
            <span className="eyebrow">Message received</span>
            <h2>Thanks, {form.name || 'traveler'}.</h2>
            <p>Your message is on its way to the station master.</p>
            <button
              className="btn"
              onClick={() => {
                setForm(initialForm);
                setSubmitted(false);
              }}
            >
              Send another
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={handleChange('name')}
                placeholder="Sabrin Manandhar"
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange('email')}
                placeholder="sabrin@example.com"
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                required
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Tell us what you noticed…"
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Send message
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
