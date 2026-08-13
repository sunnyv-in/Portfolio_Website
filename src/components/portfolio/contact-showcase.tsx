import { FormEvent, useState } from "react";
import "./contact-showcase.css";

const EMAIL = "vermasunny012005@gmail.com";

// Replace these with your actual profile links.
const GITHUB_URL = "https://github.com/";
const LINKEDIN_URL = "https://www.linkedin.com/";

export function ContactShowcase() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Temporary UI confirmation.
    // We will connect the form to an email service later.
    setSubmitted(true);

    event.currentTarget.reset();

    window.setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  }

  return (
    <section id="contact" className="contact-showcase">
      <div className="contact-showcase__inner">

        {/* LEFT SIDE */}

        <div className="contact-showcase__content">
          <span className="contact-showcase__eyebrow">
            CONTACT
          </span>

          <h2 className="contact-showcase__title">
            Let's <span>talk.</span>
          </h2>

          <p className="contact-showcase__description">
            Have an idea, opportunity, collaboration, or just
            want to talk tech? Let's connect.
          </p>

          <div className="contact-showcase__links">

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="contact-social"
            >
              <span>GITHUB</span>
              <span className="contact-social__arrow">↗</span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="contact-social"
            >
              <span>LINKEDIN</span>
              <span className="contact-social__arrow">↗</span>
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="contact-social"
            >
              <span>EMAIL</span>
              <span className="contact-social__arrow">↗</span>
            </a>

          </div>
        </div>

        {/* FLOATING FORM CARD */}

        <div className="contact-showcase__form-wrap">
          <div className="contact-form-card">

            {/* CARD HEADER */}

            <div className="contact-form-card__top">
              <span>CONTACT ME</span>

              <span className="contact-form-card__index">
                01
              </span>
            </div>

            {/* FORM */}

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              {/* NAME */}

              <label className="contact-field">
                <span>Your name</span>

                <input
                  type="text"
                  name="name"
                  placeholder="How should I address you?"
                  autoComplete="name"
                  required
                />
              </label>

              {/* EMAIL */}

              <label className="contact-field">
                <span>Your email</span>

                <input
                  type="email"
                  name="email"
                  placeholder="Where can I reach you?"
                  autoComplete="email"
                  required
                />
              </label>

              {/* MESSAGE */}

              <label className="contact-field contact-field--message">
                <span>Your message</span>

                <textarea
                  name="message"
                  placeholder="Tell me about your idea, project, opportunity, or anything you'd like to discuss..."
                  required
                />
              </label>

              {/* SEND BUTTON */}

              <button
                type="submit"
                className="contact-submit"
              >
                <span>
                  {submitted
                    ? "MESSAGE READY"
                    : "SEND MESSAGE"}
                </span>

                <span className="contact-submit__arrow">
                  ↗
                </span>
              </button>

              {/* SUCCESS MESSAGE */}

              {submitted && (
                <p className="contact-form__success">
                  Thanks — your message is ready to be connected.
                </p>
              )}

            </form>
          </div>
        </div>

      </div>
    </section>
  );
}