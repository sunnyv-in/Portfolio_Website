import { FormEvent, useRef, useState } from "react";
import "./contact-showcase.css";

const EMAIL = "vermasunny012005@gmail.com";

// Replace these with your actual profile links.
const GITHUB_URL = "https://github.com/";
const LINKEDIN_URL = "https://www.linkedin.com/";

const SUCCESS_DISPLAY_TIME = 1800;

export function ContactShowcase() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Prevent duplicate submissions even before React finishes updating state.
  const submissionLock = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Hard lock against double-click / repeated submissions.
    if (submissionLock.current) {
      return;
    }

    submissionLock.current = true;
    setIsSubmitting(true);
    setSubmitted(false);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      });

      let data: { success?: boolean; message?: string } = {};

      try {
        data = await response.json();
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send message.");
      }

      // Successfully sent.
      setSubmitted(true);
      form.reset();

      // Keep the success state short and then return to normal.
      window.setTimeout(() => {
        setSubmitted(false);
        setIsSubmitting(false);
        submissionLock.current = false;
      }, SUCCESS_DISPLAY_TIME);
    } catch (error) {
      console.error("Contact form error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Sorry, your message could not be sent. Please try again.",
      );

      // Allow another attempt after an actual failure.
      setIsSubmitting(false);
      submissionLock.current = false;
    }
  }

  return (
    <section id="contact" className="contact-showcase">
      <div className="contact-showcase__inner">
        {/* LEFT SIDE */}

        <div className="contact-showcase__content">
          <span className="contact-showcase__eyebrow">CONTACT</span>

          <h2 className="contact-showcase__title">
            Let's <span>talk.</span>
          </h2>

          <p className="contact-showcase__description">
            Have an idea, opportunity, collaboration, or just want to talk tech? Let's connect.
          </p>

          <div className="contact-showcase__links">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="contact-social">
              <span>GITHUB</span>
              <span className="contact-social__arrow">↗</span>
            </a>

            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="contact-social">
              <span>LINKEDIN</span>
              <span className="contact-social__arrow">↗</span>
            </a>

            <a href={`mailto:${EMAIL}`} className="contact-social">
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

              <span className="contact-form-card__index">01</span>
            </div>

            {/* FORM */}

            <form className="contact-form" onSubmit={handleSubmit}>
              {/* NAME */}

              <label className="contact-field">
                <span>Your name</span>

                <input
                  type="text"
                  name="name"
                  placeholder="How should I address you?"
                  autoComplete="name"
                  required
                  disabled={isSubmitting}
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
                  disabled={isSubmitting}
                />
              </label>

              {/* MESSAGE */}

              <label className="contact-field contact-field--message">
                <span>Your message</span>

                <textarea
                  name="message"
                  placeholder="Tell me about your idea, project, opportunity, or anything you'd like to discuss..."
                  required
                  disabled={isSubmitting}
                />
              </label>

              {/* SEND BUTTON */}

              <button
                type="submit"
                className="contact-submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                <span>
                  {isSubmitting ? (submitted ? "MESSAGE SENT" : "SENDING...") : "SEND MESSAGE"}
                </span>

                <span className="contact-submit__arrow">↗</span>
              </button>

              {/* SUCCESS MESSAGE */}

              {submitted && (
                <p className="contact-form__success" role="status" aria-live="polite">
                  Thanks — your message has been sent successfully.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
